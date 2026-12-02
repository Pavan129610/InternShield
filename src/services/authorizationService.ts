import { ROLE_SIDEBAR_ITEMS } from '../config/navigation';
import type { Permission, User, UserRole } from '../types/domain';

const ROLE_PERMISSIONS: Record<UserRole, ReadonlySet<Permission>> = {
  student: new Set<Permission>([
    'submit_verification',
    'view_own_reports',
    'submit_community_report',
    'view_campus_alerts',
    'view_verified_recruiters',
  ]),
  recruiter: new Set<Permission>([
    'manage_company_profile',
    'submit_recruiter_verification',
    'publish_verified_openings',
    'submit_watchlist_appeal',
  ]),
  placement_officer: new Set<Permission>([
    'view_campus_anonymized_insights',
    'view_shared_student_cases',
    'vet_recruiters',
    'view_campus_alerts',
    'broadcast_campus_advisory',
  ]),
  administrator: new Set<Permission>([
    'manage_users',
    'approve_recruiters',
    'moderate_community_reports',
    'manage_watchlist',
    'govern_ai_models',
    'view_audit_logs',
    'manage_data_retention',
  ]),
};

export class AuthorizationError extends Error {
  readonly requiredPermission?: Permission;
  readonly actorRole?: UserRole;

  constructor(message: string, requiredPermission?: Permission, actorRole?: UserRole) {
    super(message);
    this.name = 'AuthorizationError';
    this.requiredPermission = requiredPermission;
    this.actorRole = actorRole;
  }
}

export function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  return pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
}

export function hasPermission(user: User | null, permission: Permission): boolean {
  if (!user || user.status === 'deactivated') return false;
  return ROLE_PERMISSIONS[user.role].has(permission);
}

export function assertPermission(user: User | null, permission: Permission): void {
  if (!user) {
    throw new AuthorizationError('Authentication is required to access this resource.', permission);
  }
  if (!hasPermission(user, permission)) {
    throw new AuthorizationError(
      `Role "${user.role}" is not authorized to perform "${permission}".`,
      permission,
      user.role
    );
  }
}

export function getAllowedRolesForAppRoute(pathname: string): UserRole[] {
  const path = normalizePath(pathname);
  if (path === '/app' || path === '/app/settings' || path === '/app/components') {
    return ['student', 'recruiter', 'placement_officer', 'administrator'];
  }
  if (path === '/app/report' || path.startsWith('/app/report/')) {
    return ['student'];
  }
  if (path === '/app/company' || path.startsWith('/app/company/')) {
    return ['student', 'recruiter', 'placement_officer', 'administrator'];
  }
  if (path.startsWith('/app/community-reports/')) {
    return ['student', 'administrator'];
  }

  const roles: UserRole[] = [];
  (['student', 'recruiter', 'placement_officer', 'administrator'] as UserRole[]).forEach((role) => {
    if (ROLE_SIDEBAR_ITEMS[role].some((item) => item.path === path)) {
      roles.push(role);
    }
  });
  return roles;
}

export function isKnownProtectedAppRoute(pathname: string): boolean {
  return getAllowedRolesForAppRoute(pathname).length > 0;
}

export function canAccessAppRoute(user: User | null, pathname: string): boolean {
  if (!user || user.status === 'deactivated') return false;
  const allowedRoles = getAllowedRolesForAppRoute(pathname);
  return allowedRoles.includes(user.role);
}
