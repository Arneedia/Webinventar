import { redirect } from 'next/navigation';
import { getCurrentUser, userHasAnyPermission } from '@/lib/auth';
import RoomsManager from './RoomsManager';
import { AvailablePermissions } from '@/lib/permissionGroups';

export const dynamic = 'force-dynamic';

export default async function RoomsPage() {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect('/login?redirectTo=/admin/rooms');
  }

  const canView = userHasAnyPermission(currentUser, [
    AvailablePermissions.ROOMS_VIEW,
    AvailablePermissions.ROOMS_EDIT,
    AvailablePermissions.ROOMS_DELETE,
    AvailablePermissions.ROOMS_MANAGE,
    AvailablePermissions.MASTER_DATA_EDIT,
  ]);
  if (!canView) {
    redirect('/');
  }

  const canEdit = userHasAnyPermission(currentUser, [
    AvailablePermissions.ROOMS_EDIT,
    AvailablePermissions.ROOMS_MANAGE,
    AvailablePermissions.MASTER_DATA_EDIT,
  ]);
  const canDelete = userHasAnyPermission(currentUser, [
    AvailablePermissions.ROOMS_DELETE,
    AvailablePermissions.ROOMS_MANAGE,
    AvailablePermissions.MASTER_DATA_EDIT,
  ]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <RoomsManager canEdit={canEdit} canDelete={canDelete} />
    </main>
  );
}
