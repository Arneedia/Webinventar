import Link from 'next/link';
import { Database, QrCode, ClipboardList, ArrowUpRight, ArrowDownLeft, ClipboardCheck } from 'lucide-react';
import { getCurrentUser, Roles, userHasPermission, userHasAnyPermission } from '@/lib/auth';
import { AvailablePermissions } from '@/lib/permissionGroups';
import MobileMenu from './MobileMenu';
import NavDropdown from './NavDropdown';

export default async function Navbar() {
  const user = await getCurrentUser();
  
  // Links die für alle eingeloggten Benutzer sichtbar sind (mit entsprechenden Berechtigungen)
  const mainLinks: { href: string; label: string; show: boolean }[] = [
    { 
      href: '/geraete', 
      label: 'Geräteverwaltung',
      show: !user || user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.DEVICES_VIEW),
    },
    {
      href: '/bueroinventar',
      label: 'Büroinventar',
      show: !user || user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.OFFICE_INVENTORY_VIEW),
    },
    {
      href: '/scan',
      label: 'Scannen',
      show: true,
    },
    {
      href: '/admin/accessories',
      label: 'Zubehörverwaltung',
      show: !!user && (user.role === Roles.ADMIN || userHasAnyPermission(user, [
        AvailablePermissions.ACCESSORIES_VIEW,
        AvailablePermissions.ACCESSORIES_CREATE,
        AvailablePermissions.ACCESSORIES_EDIT,
      ])),
    },
    {
      href: '/protokolle',
      label: 'Protokolle',
      show: !!user && (user.role === Roles.ADMIN || userHasAnyPermission(user, [
        AvailablePermissions.PROTOCOLS_VIEW,
        AvailablePermissions.PROTOCOLS_CREATE,
      ])),
    },
    {
      href: '/onboarding',
      label: 'Onboarding',
      show: !!user && (user.role === Roles.ADMIN || userHasAnyPermission(user, [
        AvailablePermissions.PROTOCOLS_VIEW,
        AvailablePermissions.PROTOCOLS_CREATE,
      ])),
    },
    {
      href: '/offboarding',
      label: 'Offboarding',
      show: !!user && (user.role === Roles.ADMIN || userHasAnyPermission(user, [
        AvailablePermissions.PROTOCOLS_VIEW,
        AvailablePermissions.PROTOCOLS_CREATE,
      ])),
    },
    {
      href: '/auswertungen',
      label: 'Auswertungen',
      show: !!user && (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.REPORTS_VIEW)),
    },
    {
      href: '/mitarbeiter-geraete',
      label: 'Mitarbeiter-Geräte',
      show: !!user && (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.DEVICES_VIEW)),
    },
    {
      href: '/inventur',
      label: 'Inventur',
      show: !!user && (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.INVENTUR_MANAGE)),
    },
  ];

  const adminLinks: { href: string; label: string; show: boolean }[] = [
    {
      href: '/admin/users',
      label: 'Web-Benutzer',
      show: !!user && (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.ADMIN_USERS_MANAGE)),
    },
    {
      href: '/admin/inventory-users',
      label: 'Inventar-Benutzer',
      show: !!user && (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.INVENTORY_USERS_VIEW)),
    },
    {
      href: '/admin/permission-groups',
      label: 'Rechtegruppen',
      show:
        !!user &&
        (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.ADMIN_PERMISSION_GROUPS_MANAGE)),
    },
    {
      href: '/admin/relations',
      label: 'Zuordnungen',
      show:
        !!user &&
        (user.role === Roles.ADMIN ||
          userHasAnyPermission(user, [AvailablePermissions.MASTER_DATA_EDIT, AvailablePermissions.RELATIONS_EDIT, AvailablePermissions.RELATIONS_DEVICES_EDIT, AvailablePermissions.RELATIONS_OFFICE_EDIT])),
    },
    {
      href: '/admin/rooms',
      label: 'Raumverwaltung',
      show: !!user && (user.role === Roles.ADMIN || userHasAnyPermission(user, [
        AvailablePermissions.ROOMS_VIEW,
        AvailablePermissions.ROOMS_EDIT,
        AvailablePermissions.ROOMS_DELETE,
        AvailablePermissions.ROOMS_MANAGE,
        AvailablePermissions.MASTER_DATA_EDIT,
      ])),
    },
    {
      href: '/admin/gefahrenstellen',
      label: 'Gefahrenstellen',
      show: !!user && (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.MASTER_DATA_EDIT)),
    },
    {
      href: '/admin/sticker-templates',
      label: 'Sticker-Vorlagen',
      show: !!user && (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.MASTER_DATA_EDIT)),
    },
  ];

  const showAdminMenu = adminLinks.some((l) => l.show);
  const homeLink = mainLinks.find((l) => l.href === '/');
  const inventoryLinks = mainLinks.filter(
    (l) => l.href !== '/' && l.href !== '/scan' && l.href !== '/protokolle' && l.href !== '/onboarding' && l.href !== '/offboarding'
  );
  const processLinks = mainLinks.filter((l) => l.href === '/protokolle' || l.href === '/onboarding' || l.href === '/offboarding');
  const scanLink = mainLinks.find((l) => l.href === '/scan');
  
  // Benutzer-spezifische Links basierend auf Berechtigungen
  const userLinks: { href: string; label: string; show: boolean }[] = [];
  return (
    <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg shadow-sm">
            <Database className="w-5 h-5 text-secondary" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-900">Inventar-Verwaltung</span>
            <span className="text-xs text-gray-500">IT-Abteilung</span>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Inventur-Modus Button - Prominent auf allen Geräten */}
          {!!user && (user.role === Roles.ADMIN || userHasPermission(user, AvailablePermissions.DEVICES_VIEW)) && (
            <Link
              href="/inventur"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary text-white text-xs sm:text-sm font-semibold hover:bg-primary-dark shadow-sm transition-colors"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span className="hidden xs:inline">Inventur</span>
            </Link>
          )}
          
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-gray-50 text-xs text-gray-600">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            <span>Lokal</span>
            <span className="text-gray-400">·</span>
            <span>Prisma</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden sm:flex items-center gap-2 text-xs sm:text-sm">
            {homeLink?.show && (
              <Link href={homeLink.href} className="px-3 py-1 rounded-full text-gray-700 hover:bg-gray-100">
                {homeLink.label}
              </Link>
            )}

            {inventoryLinks.some((l) => l.show) && (
              <NavDropdown
                label="Inventar"
                links={inventoryLinks.filter((l) => l.show)}
              />
            )}

            {scanLink?.show && (
              <Link
                href={scanLink.href}
                className="px-3 py-1 rounded-full text-gray-700 hover:bg-gray-100"
              >
                <span className="inline-flex items-center gap-1">
                  <QrCode className="w-4 h-4" /> {scanLink.label}
                </span>
              </Link>
            )}

            {processLinks.some((l) => l.show) && (
              <NavDropdown
                label="Prozesse"
                links={processLinks
                  .filter((l) => l.show)
                  .map((link) => ({
                    ...link,
                    icon:
                      link.href === '/protokolle' ? (
                        <ClipboardList className="w-4 h-4" />
                      ) : link.href === '/onboarding' ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : link.href === '/offboarding' ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : undefined,
                  }))}
              />
            )}
            {/* Benutzer-spezifische Links basierend auf Berechtigungen */}
            {userLinks.filter(link => link.show).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1 rounded-full text-gray-700 hover:bg-gray-100"
              >
                {link.label}
              </Link>
            ))}
            {/* Admin-Links */}
            {showAdminMenu && (
              <NavDropdown
                label="Administration"
                links={adminLinks.filter((l) => l.show)}
                align="right"
              />
            )}
            {user ? (
              <>
                <span className="mx-1 h-4 w-px bg-gray-200" />
                <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                  {user.name || user.email}
                </span>
                <form method="POST" action="/api/auth/logout">
                  <button
                    type="submit"
                    className="px-3 py-1 rounded-full text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/login"
                className="px-3 py-1 rounded-full text-primary-dark border border-primary/30 hover:bg-primary/10"
              >
                Login
              </Link>
            )}
          </nav>

          {/* Mobile Menu */}
          <MobileMenu
            mainLinks={mainLinks}
            userLinks={userLinks}
            adminLinks={adminLinks}
            isAdmin={showAdminMenu}
            user={user ? { name: user.name, email: user.email } : null}
          />
        </div>
      </div>
    </header>
  );
}
