export const PERMISSIONS = {
  PRODUCTS: {
    READ: 'products:read',
    CREATE: 'products:create',
    UPDATE: 'products:update',
    DELETE: 'products:delete',
  },
  CATEGORIES: {
    READ: 'categories:read',
    CREATE: 'categories:create',
    UPDATE: 'categories:update',
    DELETE: 'categories:delete',
  },
  ORDERS: {
    READ_OWN: 'orders:read:own',
    READ_ANY: 'orders:read:any',
    UPDATE_STATUS_OWN: 'orders:update_status:own',
    UPDATE_STATUS_ANY: 'orders:update_status:any',
  },
  CARTS: {
    READ_OWN: 'carts:read:own',
    UPDATE_OWN: 'carts:update:own',
  },
  COMMENTS: {
    READ: 'comments:read',
    CREATE: 'comments:create',
    UPDATE_OWN: 'comments:update:own',
    DELETE_OWN: 'comments:delete:own',
    DELETE_ANY: 'comments:delete:any',
  },
  USERS: {
    READ: 'users:read',
    ASSIGN_ROLE: 'users:assign_role',
  },
  ROLES: {
    READ: 'roles:read',
    CREATE: 'roles:create',
    UPDATE: 'roles:update',
    DELETE: 'roles:delete',
    ASSIGN_PERMISSIONS: 'roles:assign_permissions',
  },
} as const;

type PermissionValues = (typeof PERMISSIONS)[keyof typeof PERMISSIONS][keyof (typeof PERMISSIONS)[keyof typeof PERMISSIONS]];

function flattenPermissions(obj: object): string[] {
  const values: string[] = [];
  Object.values(obj).forEach((value) => {
    if (typeof value === 'object' && value !== null) {
      values.push(...flattenPermissions(value));
    } else if (typeof value === 'string') {
      values.push(value);
    }
  });
  return values;
}

export const ALL_PERMISSIONS_LIST = flattenPermissions(PERMISSIONS);