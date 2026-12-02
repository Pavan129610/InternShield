import type { UserRole } from '../types/domain';
import { firebaseAuthService } from './firebaseAuthService';

export const ROLE_METADATA: Record<
  UserRole,
  {
    label: string;
    shortLabel: string;
    description: string;
    defaultRoute: string;
  }
> = {
  student: {
    label: 'Student',
    shortLabel: 'Student',
    description: 'Verify offers, job postings, recruiter messages, and lending apps.',
    defaultRoute: '/app',
  },
  recruiter: {
    label: 'Recruiter',
    shortLabel: 'Recruiter',
    description: 'Apply for organization verification and publish verified openings.',
    defaultRoute: '/app',
  },
  placement_officer: {
    label: 'Placement Cell Officer',
    shortLabel: 'Placement Cell',
    description: 'Monitor anonymized campus trends, vet recruiters, and issue advisories.',
    defaultRoute: '/app',
  },
  administrator: {
    label: 'Administrator',
    shortLabel: 'Administrator',
    description: 'Govern AI models, moderate reports, manage watchlists, and inspect audit logs.',
    defaultRoute: '/app',
  },
};

export const authService = firebaseAuthService;
