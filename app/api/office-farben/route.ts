import { NextRequest, NextResponse } from 'next/server';
import { apiErrorResponse } from '@/lib/apiError';
import { prisma } from '@/lib/prismaClient';
import { requireApiUser, userHasAnyPermission } from '@/lib/auth';
import { AvailablePermissions } from '@/lib/permissionGroups';

// Liste aller Farben für Büroinventar
export async function GET(req: NextRequest) {
  const auth = await requireApiUser(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }
  if (!userHasAnyPermission(auth.user, [
    AvailablePermissions.OFFICE_INVENTORY_VIEW,
    AvailablePermissions.MASTER_DATA_VIEW,
    AvailablePermissions.RELATIONS_VIEW,
    AvailablePermissions.RELATIONS_OFFICE_VIEW,
  ])) {
    return NextResponse.json({ error: 'Keine Berechtigung für diese Aktion' }, { status: 403 });
  }

  try {
    const farben = await prisma.bueroFarbe.findMany({
      include: {
        _count: {
          select: { Inventar: true },
        },
      },
      orderBy: { Name: 'asc' },
    });

    return NextResponse.json(farben);
  } catch (error) {
    console.error('Database error (GET /api/office-farben):', error);
    return apiErrorResponse(error);
  }
}

// Neue Farbe erstellen
export async function POST(req: NextRequest) {
  const auth = await requireApiUser(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }
  if (!userHasAnyPermission(auth.user, [
    AvailablePermissions.MASTER_DATA_EDIT,
    AvailablePermissions.RELATIONS_EDIT,
    AvailablePermissions.RELATIONS_OFFICE_EDIT,
    AvailablePermissions.OFFICE_INVENTORY_EDIT,
    AvailablePermissions.OFFICE_INVENTORY_CREATE,
  ])) {
    return NextResponse.json({ error: 'Keine Berechtigung' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';

    if (!name) {
      return NextResponse.json({ error: 'Name ist erforderlich' }, { status: 400 });
    }

    const duplicate = await prisma.bueroFarbe.findFirst({
      where: { Name: { equals: name, mode: 'insensitive' } },
    });
    if (duplicate) {
      return NextResponse.json({ error: `Farbe „${name}“ existiert bereits` }, { status: 409 });
    }

    const farbe = await prisma.bueroFarbe.create({
      data: { Name: name },
    });

    return NextResponse.json(farbe, { status: 201 });
  } catch (error) {
    console.error('Database error (POST /api/office-farben):', error);
    return apiErrorResponse(error, 'Fehler beim Erstellen');
  }
}
