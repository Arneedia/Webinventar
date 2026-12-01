import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prismaClient';
import { requireApiUser, userHasAnyPermission } from '@/lib/auth';
import { AvailablePermissions, type Permission } from '@/lib/permissionGroups';

async function requireRoomsPermission(req: NextRequest, permissions: Permission[]) {
  const auth = await requireApiUser(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }
  if (!userHasAnyPermission(auth.user, [...permissions, AvailablePermissions.ROOMS_MANAGE, AvailablePermissions.MASTER_DATA_EDIT])) {
    return NextResponse.json({ error: 'Keine Berechtigung für diese Aktion' }, { status: 403 });
  }
  return null;
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, context: RouteContext) {
  const denied = await requireRoomsPermission(req, [AvailablePermissions.ROOMS_EDIT]);
  if (denied) return denied;

  const { id } = await context.params;
  const roomId = Number(id);

  if (!Number.isFinite(roomId)) {
    return NextResponse.json({ error: 'Ungültige ID' }, { status: 400 });
  }

  try {
    const { RaumName, Standort, Notiz, GSID, gefahrenstellen } = await req.json();

    // Delete existing Gefahrenstellen associations
    await prisma.raumGefahrenstelle.deleteMany({
      where: { RaumID: roomId },
    });

    // Update room with new data
    const room = await prisma.rAUM.update({
      where: { RaumID: roomId },
      data: {
        RaumName,
        Standort,
        Notiz,
        GSID,
        RaumGefahrenstellen: {
          create: (gefahrenstellen || []).map((ghId: number) => ({
            GefahrenstelleID: ghId,
          })),
        },
      },
      include: {
        GS: true,
        RaumGefahrenstellen: {
          include: {
            Gefahrenstelle: true,
          },
        },
      },
    });

    return NextResponse.json({ room });
  } catch (error) {
    console.error('Error in PUT /api/rooms/[id]:', error);
    return NextResponse.json({ error: 'Raum konnte nicht aktualisiert werden' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  const denied = await requireRoomsPermission(req, [AvailablePermissions.ROOMS_DELETE]);
  if (denied) return denied;

  const { id } = await context.params;
  const roomId = Number(id);

  if (!Number.isFinite(roomId)) {
    return NextResponse.json({ error: 'Ungültige ID' }, { status: 400 });
  }

  try {
    await prisma.rAUM.delete({
      where: { RaumID: roomId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error in DELETE /api/rooms/[id]:', error);
    return NextResponse.json({ error: 'Raum konnte nicht gelöscht werden' }, { status: 500 });
  }
}
