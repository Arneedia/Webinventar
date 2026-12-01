import type { PermissionGroup, WebUserPermissionGroup } from '@prisma/client';

// Verfügbare Berechtigungen im System
export const AvailablePermissions = {
  // Geräte
  DEVICES_VIEW: 'devices:view',
  DEVICES_CREATE: 'devices:create',
  DEVICES_EDIT: 'devices:edit',
  DEVICES_DELETE: 'devices:delete',
  
  // Büroinventar
  OFFICE_INVENTORY_VIEW: 'office_inventory:view',
  OFFICE_INVENTORY_CREATE: 'office_inventory:create',
  OFFICE_INVENTORY_EDIT: 'office_inventory:edit',
  OFFICE_INVENTORY_DELETE: 'office_inventory:delete',

  // Benutzer (Inventar-Benutzer)
  INVENTORY_USERS_VIEW: 'inventory_users:view',
  INVENTORY_USERS_CREATE: 'inventory_users:create',
  INVENTORY_USERS_EDIT: 'inventory_users:edit',
  INVENTORY_USERS_DELETE: 'inventory_users:delete',
  
  // Zubehör
  ACCESSORIES_VIEW: 'accessories:view',
  ACCESSORIES_CREATE: 'accessories:create',
  ACCESSORIES_EDIT: 'accessories:edit',
  ACCESSORIES_DELETE: 'accessories:delete',
  
  // Zuordnungen (Admin → Zuordnungen)
  RELATIONS_VIEW: 'relations:view',
  RELATIONS_EDIT: 'relations:edit',
  // Zuordnungen getrennt nach Bereich
  RELATIONS_DEVICES_VIEW: 'relations_devices:view',
  RELATIONS_DEVICES_EDIT: 'relations_devices:edit',
  RELATIONS_OFFICE_VIEW: 'relations_office:view',
  RELATIONS_OFFICE_EDIT: 'relations_office:edit',

  // Inventur-Modus
  INVENTUR_MANAGE: 'inventur:manage',

  // Raumverwaltung
  ROOMS_VIEW: 'rooms:view',
  ROOMS_EDIT: 'rooms:edit',
  ROOMS_DELETE: 'rooms:delete',
  ROOMS_MANAGE: 'rooms:manage',

  // Stammdaten
  MASTER_DATA_VIEW: 'master_data:view',
  MASTER_DATA_EDIT: 'master_data:edit',
  
  // Berichte
  REPORTS_VIEW: 'reports:view',
  REPORTS_EXPORT: 'reports:export',
  
  // Übergabeprotokolle
  PROTOCOLS_VIEW: 'protocols:view',
  PROTOCOLS_CREATE: 'protocols:create',
  PROTOCOLS_EDIT: 'protocols:edit',
  PROTOCOLS_SIGN: 'protocols:sign',

  // Administration
  ADMIN_USERS_MANAGE: 'admin_users:manage',
  ADMIN_PERMISSION_GROUPS_MANAGE: 'admin_permission_groups:manage',
} as const;

export type Permission = (typeof AvailablePermissions)[keyof typeof AvailablePermissions];

// Gruppierte Berechtigungen für die UI
export const PermissionCategories = [
  {
    name: 'Geräte',
    permissions: [
      { key: AvailablePermissions.DEVICES_VIEW, label: 'Geräte anzeigen' },
      { key: AvailablePermissions.DEVICES_CREATE, label: 'Geräte erstellen' },
      { key: AvailablePermissions.DEVICES_EDIT, label: 'Geräte bearbeiten' },
      { key: AvailablePermissions.DEVICES_DELETE, label: 'Geräte löschen' },
    ],
  },
  {
    name: 'Büroinventar',
    permissions: [
      { key: AvailablePermissions.OFFICE_INVENTORY_VIEW, label: 'Büroinventar anzeigen' },
      { key: AvailablePermissions.OFFICE_INVENTORY_CREATE, label: 'Büroinventar erstellen' },
      { key: AvailablePermissions.OFFICE_INVENTORY_EDIT, label: 'Büroinventar bearbeiten' },
      { key: AvailablePermissions.OFFICE_INVENTORY_DELETE, label: 'Büroinventar löschen/Abgang' },
    ],
  },
  {
    name: 'Inventar-Benutzer',
    permissions: [
      { key: AvailablePermissions.INVENTORY_USERS_VIEW, label: 'Benutzer anzeigen' },
      { key: AvailablePermissions.INVENTORY_USERS_CREATE, label: 'Benutzer erstellen' },
      { key: AvailablePermissions.INVENTORY_USERS_EDIT, label: 'Benutzer bearbeiten' },
      { key: AvailablePermissions.INVENTORY_USERS_DELETE, label: 'Benutzer löschen' },
    ],
  },
  {
    name: 'Zubehör',
    permissions: [
      { key: AvailablePermissions.ACCESSORIES_VIEW, label: 'Zubehör anzeigen' },
      { key: AvailablePermissions.ACCESSORIES_CREATE, label: 'Zubehör erstellen' },
      { key: AvailablePermissions.ACCESSORIES_EDIT, label: 'Zubehör bearbeiten' },
      { key: AvailablePermissions.ACCESSORIES_DELETE, label: 'Zubehör löschen' },
    ],
  },
  {
    name: 'Zuordnungen (alle)',
    permissions: [
      { key: AvailablePermissions.RELATIONS_VIEW, label: 'Zuordnungen anzeigen (alle Bereiche)' },
      { key: AvailablePermissions.RELATIONS_EDIT, label: 'Zuordnungen bearbeiten (alle Bereiche)' },
    ],
  },
  {
    name: 'Zuordnungen (Geräte)',
    permissions: [
      { key: AvailablePermissions.RELATIONS_DEVICES_VIEW, label: 'Geräte-Zuordnungen anzeigen' },
      { key: AvailablePermissions.RELATIONS_DEVICES_EDIT, label: 'Geräte-Zuordnungen bearbeiten' },
    ],
  },
  {
    name: 'Zuordnungen (Büroinventar)',
    permissions: [
      { key: AvailablePermissions.RELATIONS_OFFICE_VIEW, label: 'Büro-Zuordnungen anzeigen' },
      { key: AvailablePermissions.RELATIONS_OFFICE_EDIT, label: 'Büro-Zuordnungen bearbeiten' },
    ],
  },
  {
    name: 'Inventur',
    permissions: [
      { key: AvailablePermissions.INVENTUR_MANAGE, label: 'Inventur-Modus verwenden' },
    ],
  },
  {
    name: 'Raumverwaltung',
    permissions: [
      { key: AvailablePermissions.ROOMS_VIEW, label: 'Räume anzeigen' },
      { key: AvailablePermissions.ROOMS_EDIT, label: 'Räume anlegen/bearbeiten' },
      { key: AvailablePermissions.ROOMS_DELETE, label: 'Räume löschen' },
      { key: AvailablePermissions.ROOMS_MANAGE, label: 'Räume verwalten (alle Rechte)' },
    ],
  },
  {
    name: 'Stammdaten',
    permissions: [
      { key: AvailablePermissions.MASTER_DATA_VIEW, label: 'Stammdaten anzeigen' },
      { key: AvailablePermissions.MASTER_DATA_EDIT, label: 'Stammdaten bearbeiten' },
    ],
  },
  {
    name: 'Berichte',
    permissions: [
      { key: AvailablePermissions.REPORTS_VIEW, label: 'Berichte anzeigen' },
      { key: AvailablePermissions.REPORTS_EXPORT, label: 'Berichte exportieren' },
    ],
  },
  {
    name: 'Übergabeprotokolle',
    permissions: [
      { key: AvailablePermissions.PROTOCOLS_VIEW, label: 'Protokolle anzeigen' },
      { key: AvailablePermissions.PROTOCOLS_CREATE, label: 'Protokolle erstellen' },
      { key: AvailablePermissions.PROTOCOLS_EDIT, label: 'Protokolle bearbeiten' },
      { key: AvailablePermissions.PROTOCOLS_SIGN, label: 'Protokolle unterschreiben' },
    ],
  },

  {
    name: 'Administration',
    permissions: [
      { key: AvailablePermissions.ADMIN_USERS_MANAGE, label: 'Web-User verwalten' },
      { key: AvailablePermissions.ADMIN_PERMISSION_GROUPS_MANAGE, label: 'Rechtegruppen verwalten' },
    ],
  },
] as const;

export type SerializablePermissionGroup = {
  id: number;
  name: string;
  description: string | null;
  permissions: string[];
  userCount: number;
  createdAt: string;
  updatedAt: string;
};

export type PermissionGroupWithUsers = PermissionGroup & {
  users: WebUserPermissionGroup[];
};

export function serializePermissionGroup(
  group: PermissionGroupWithUsers
): SerializablePermissionGroup {
  return {
    id: group.id,
    name: group.name,
    description: group.description,
    permissions: parsePermissions(group.permissions),
    userCount: group.users.length,
    createdAt: group.createdAt.toISOString(),
    updatedAt: group.updatedAt.toISOString(),
  };
}

export function serializePermissionGroups(
  groups: PermissionGroupWithUsers[]
): SerializablePermissionGroup[] {
  return groups.map(serializePermissionGroup);
}

export function parsePermissions(permissionsJson: string): string[] {
  try {
    const parsed = JSON.parse(permissionsJson);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Berechtigungs-Hierarchie: "bearbeiten" schließt "erstellen", "löschen" und "anzeigen" ein
const PermissionImplications: Record<string, string[]> = {
  // Geräte bearbeiten → kann auch erstellen, löschen und anzeigen
  [AvailablePermissions.DEVICES_EDIT]: [
    AvailablePermissions.DEVICES_CREATE,
    AvailablePermissions.DEVICES_DELETE,
    AvailablePermissions.DEVICES_VIEW,
  ],
  [AvailablePermissions.DEVICES_CREATE]: [AvailablePermissions.DEVICES_VIEW],
  [AvailablePermissions.DEVICES_DELETE]: [AvailablePermissions.DEVICES_VIEW],
  
  // Zubehör bearbeiten → kann auch erstellen, löschen und anzeigen
  [AvailablePermissions.ACCESSORIES_EDIT]: [
    AvailablePermissions.ACCESSORIES_CREATE,
    AvailablePermissions.ACCESSORIES_DELETE,
    AvailablePermissions.ACCESSORIES_VIEW,
  ],
  [AvailablePermissions.ACCESSORIES_CREATE]: [AvailablePermissions.ACCESSORIES_VIEW],
  [AvailablePermissions.ACCESSORIES_DELETE]: [AvailablePermissions.ACCESSORIES_VIEW],
  
  // Büroinventar bearbeiten → kann auch erstellen, löschen und anzeigen
  [AvailablePermissions.OFFICE_INVENTORY_EDIT]: [
    AvailablePermissions.OFFICE_INVENTORY_CREATE,
    AvailablePermissions.OFFICE_INVENTORY_DELETE,
    AvailablePermissions.OFFICE_INVENTORY_VIEW,
  ],
  [AvailablePermissions.OFFICE_INVENTORY_CREATE]: [AvailablePermissions.OFFICE_INVENTORY_VIEW],
  [AvailablePermissions.OFFICE_INVENTORY_DELETE]: [AvailablePermissions.OFFICE_INVENTORY_VIEW],

  // Inventar-Benutzer bearbeiten → kann auch erstellen, löschen und anzeigen
  [AvailablePermissions.INVENTORY_USERS_EDIT]: [
    AvailablePermissions.INVENTORY_USERS_CREATE,
    AvailablePermissions.INVENTORY_USERS_DELETE,
    AvailablePermissions.INVENTORY_USERS_VIEW,
  ],
  [AvailablePermissions.INVENTORY_USERS_CREATE]: [AvailablePermissions.INVENTORY_USERS_VIEW],
  [AvailablePermissions.INVENTORY_USERS_DELETE]: [AvailablePermissions.INVENTORY_USERS_VIEW],
  
  // Zuordnungen bearbeiten → kann auch anzeigen
  // Zuordnungen (Umbrella schließt beide Bereiche ein, Bereichs-Edit schließt eigenes View ein)
  [AvailablePermissions.RELATIONS_EDIT]: [
    AvailablePermissions.RELATIONS_VIEW,
    AvailablePermissions.RELATIONS_DEVICES_EDIT,
    AvailablePermissions.RELATIONS_DEVICES_VIEW,
    AvailablePermissions.RELATIONS_OFFICE_EDIT,
    AvailablePermissions.RELATIONS_OFFICE_VIEW,
  ],
  [AvailablePermissions.RELATIONS_VIEW]: [
    AvailablePermissions.RELATIONS_DEVICES_VIEW,
    AvailablePermissions.RELATIONS_OFFICE_VIEW,
  ],
  [AvailablePermissions.RELATIONS_DEVICES_EDIT]: [AvailablePermissions.RELATIONS_DEVICES_VIEW],
  [AvailablePermissions.RELATIONS_OFFICE_EDIT]: [AvailablePermissions.RELATIONS_OFFICE_VIEW],

  // Räume verwalten → kann alles; bearbeiten/löschen → kann auch anzeigen
  [AvailablePermissions.ROOMS_MANAGE]: [
    AvailablePermissions.ROOMS_EDIT,
    AvailablePermissions.ROOMS_DELETE,
    AvailablePermissions.ROOMS_VIEW,
  ],
  [AvailablePermissions.ROOMS_EDIT]: [AvailablePermissions.ROOMS_VIEW],
  [AvailablePermissions.ROOMS_DELETE]: [AvailablePermissions.ROOMS_VIEW],

  // Stammdaten bearbeiten → kann auch anzeigen
  [AvailablePermissions.MASTER_DATA_EDIT]: [AvailablePermissions.MASTER_DATA_VIEW],
  
  // Berichte exportieren → kann auch anzeigen
  [AvailablePermissions.REPORTS_EXPORT]: [AvailablePermissions.REPORTS_VIEW],
  
  // Protokolle bearbeiten → kann auch erstellen, unterschreiben und anzeigen
  [AvailablePermissions.PROTOCOLS_EDIT]: [
    AvailablePermissions.PROTOCOLS_CREATE,
    AvailablePermissions.PROTOCOLS_SIGN,
    AvailablePermissions.PROTOCOLS_VIEW,
  ],
  [AvailablePermissions.PROTOCOLS_CREATE]: [AvailablePermissions.PROTOCOLS_VIEW],
  [AvailablePermissions.PROTOCOLS_SIGN]: [AvailablePermissions.PROTOCOLS_VIEW],
};

// Erweitert Berechtigungen um implizierte Berechtigungen
export function expandPermissions(permissions: string[]): string[] {
  const expanded = new Set<string>(permissions);
  
  for (const perm of permissions) {
    const implied = PermissionImplications[perm];
    if (implied) {
      for (const impliedPerm of implied) {
        expanded.add(impliedPerm);
      }
    }
  }
  
  return Array.from(expanded);
}

export function stringifyPermissions(permissions: string[]): string {
  return JSON.stringify(permissions);
}

// Prüft ob ein Benutzer eine bestimmte Berechtigung hat
export function userHasPermission(
  userPermissions: string[],
  requiredPermission: Permission
): boolean {
  return userPermissions.includes(requiredPermission);
}

// Sammelt alle Berechtigungen eines Benutzers aus seinen Gruppen
export function collectUserPermissions(
  groups: { permissionGroup: { permissions: string } }[]
): string[] {
  const allPermissions = new Set<string>();
  
  for (const { permissionGroup } of groups) {
    const permissions = parsePermissions(permissionGroup.permissions);
    for (const perm of permissions) {
      allPermissions.add(perm);
    }
  }
  
  return Array.from(allPermissions);
}
