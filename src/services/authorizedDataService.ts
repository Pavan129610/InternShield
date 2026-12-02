import { assertPermission } from './authorizationService';
import {
  CAMPUS_ALERTS,
  RECENT_AUDIT_LOGS,
  RECENT_VERIFICATION_REQUESTS,
  VERIFIED_COMPANIES,
} from './verificationService';
import type {
  AuditLogEntry,
  CampusAggregatedInsights,
  CampusAlert,
  CompanyRecord,
  SharedCampusCase,
  User,
  VerificationRequest,
} from '../types/domain';

const STUDENT_OWNED_REQUESTS: VerificationRequest[] = RECENT_VERIFICATION_REQUESTS.map((req, idx) => ({
  ...req,
  ownerUserId: 'usr-stu-001',
  sharedWithPlacementCell: idx === 0 || idx === 1,
  consentTimestamp: idx === 0 ? '2026-11-26 10:21 IST' : idx === 1 ? '2026-11-26 09:50 IST' : undefined,
}));

const SHARED_CAMPUS_CASES: SharedCampusCase[] = [
  {
    caseId: 'CASE-204',
    reportId: 'RPT-2026-8419',
    title: 'Software Engineering Intern Offer Letter',
    entityName: 'ApexGlobal Cloud Solutions',
    riskCategory: 'high',
    riskScore: 84,
    sharedAt: 'Today, 10:21 AM',
    followUpStatus: 'Advisory Issued',
    studentConsentRecorded: true,
  },
  {
    caseId: 'CASE-203',
    reportId: 'RPT-2026-8424',
    title: 'QuickRupee Instant Student Cash',
    entityName: 'com.quickrupee.fastcash.in',
    riskCategory: 'critical',
    riskScore: 91,
    sharedAt: 'Today, 09:50 AM',
    followUpStatus: 'Pending Review',
    studentConsentRecorded: true,
  },
];

/**
 * Role-authorized data access service enforcing SRS Section 2.3 & NFR-SEC-02:
 * - Students only read their own reports (never recruiter/placement/admin data).
 * - Recruiters cannot access student reports or campus analytics.
 * - Placement Cell Officers see strictly anonymized campus aggregates + explicitly shared cases.
 * - Administrator data & actions are strictly restricted to the Administrator role.
 */
export const authorizedDataService = {
  getOwnStudentRequests(actor: User | null): VerificationRequest[] {
    assertPermission(actor, 'view_own_reports');
    return STUDENT_OWNED_REQUESTS.filter((req) => req.ownerUserId === actor!.id);
  },

  getVerifiedRecruitersPublicList(actor: User | null): CompanyRecord[] {
    assertPermission(actor, 'view_verified_recruiters');
    return VERIFIED_COMPANIES.filter((c) => c.verificationStatus === 'verified');
  },

  getCampusAlerts(actor: User | null): CampusAlert[] {
    assertPermission(actor, 'view_campus_alerts');
    return CAMPUS_ALERTS;
  },

  getRecruiterCompanyRecord(actor: User | null): CompanyRecord | null {
    assertPermission(actor, 'manage_company_profile');
    const orgName = actor!.organization?.toLowerCase() ?? '';
    return (
      VERIFIED_COMPANIES.find((c) => c.name.toLowerCase() === orgName) ?? {
        id: `CMP-PENDING-${actor!.id.slice(-4)}`,
        name: actor!.organization ?? 'Pending Organization',
        cin: 'Pending Submission',
        domain: actor!.email.split('@')[1] ?? 'pending',
        verificationStatus: 'pending',
        openingsCount: 0,
        lastCheckedAt: 'Pending review',
      }
    );
  },

  getPlacementCampusInsights(actor: User | null): CampusAggregatedInsights {
    assertPermission(actor, 'view_campus_anonymized_insights');
    return {
      institution: actor!.institution ?? 'Campus Institution',
      totalChecks30d: 148,
      highOrCriticalCount: 19,
      topCategory: 'Upfront Registration Fee Offers',
      explicitlySharedCasesCount: SHARED_CAMPUS_CASES.length,
      anonymizedNote:
        'Aggregated across institutional checks. Individual student identities and unshared reports are never exposed.',
    };
  },

  getPlacementSharedCases(actor: User | null): SharedCampusCase[] {
    assertPermission(actor, 'view_shared_student_cases');
    return SHARED_CAMPUS_CASES;
  },

  getAdminAuditLogs(actor: User | null): AuditLogEntry[] {
    assertPermission(actor, 'view_audit_logs');
    return RECENT_AUDIT_LOGS;
  },

  getAdminOrganizationRegistry(actor: User | null): CompanyRecord[] {
    assertPermission(actor, 'approve_recruiters');
    return VERIFIED_COMPANIES;
  },
};
