export type UserRole = 'student' | 'recruiter' | 'placement_officer' | 'administrator';

export type Language = 'en' | 'hi';

export type VerificationType = 'offer_letter' | 'job_posting' | 'recruiter_message' | 'loan_app';

export type RequestStatus = 'received' | 'analyzing' | 'completed' | 'failed';

export type RiskCategory = 'low' | 'medium' | 'high' | 'critical' | 'unable_to_determine';

export type CompanyVerificationStatus = 'verified' | 'unverified' | 'flagged' | 'pending';

export type IndicatorSeverity = 'low' | 'medium' | 'high' | 'critical';

export type Permission =
  | 'submit_verification'
  | 'view_own_reports'
  | 'submit_community_report'
  | 'view_campus_alerts'
  | 'view_verified_recruiters'
  | 'manage_company_profile'
  | 'submit_recruiter_verification'
  | 'publish_verified_openings'
  | 'submit_watchlist_appeal'
  | 'view_campus_anonymized_insights'
  | 'view_shared_student_cases'
  | 'vet_recruiters'
  | 'broadcast_campus_advisory'
  | 'manage_users'
  | 'approve_recruiters'
  | 'moderate_community_reports'
  | 'manage_watchlist'
  | 'govern_ai_models'
  | 'view_audit_logs'
  | 'manage_data_retention';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'pending_verification' | 'deactivated';
  institution?: string;
  organization?: string;
  department?: string;
  language: Language;
  initials: string;
  isDemoAccount?: boolean;
  createdAt?: string;
  emailVerified?: boolean;
  authProvider?: 'password' | 'google';
}

export interface ScamIndicator {
  id: string;
  label: string;
  category:
    | 'fee_request'
    | 'domain_mismatch'
    | 'document_anomaly'
    | 'app_permission'
    | 'urgency'
    | 'registry_status';
  severity: IndicatorSeverity;
  evidence: string;
  explanation: string;
}

export interface VerificationCheckResult {
  check: string;
  outcome: 'pass' | 'warning' | 'fail' | 'unavailable';
  detail: string;
}

export interface RiskReport {
  id: string;
  requestId: string;
  ownerUserId?: string;
  title: string;
  entityName: string;
  submissionType: VerificationType;
  submittedAt: string;
  riskScore: number | null;
  riskCategory: RiskCategory;
  confidence: number;
  modelVersion: string;
  summary: string;
  indicators: ScamIndicator[];
  verificationChecks: VerificationCheckResult[];
  recommendedActions: string[];
  unavailableChecks?: string[];
}

export interface VerificationRequest {
  id: string;
  ownerUserId?: string;
  title: string;
  entityName: string;
  type: VerificationType;
  status: RequestStatus;
  submittedAt: string;
  riskScore: number | null;
  riskCategory?: RiskCategory;
  feeRequested: boolean;
  sharedWithPlacementCell?: boolean;
  consentTimestamp?: string;
}

export interface CompanyRecord {
  id: string;
  name: string;
  cin: string;
  domain: string;
  verificationStatus: CompanyVerificationStatus;
  verifiedUntil?: string;
  openingsCount: number;
  lastCheckedAt: string;
}

export interface CampusAlert {
  id: string;
  title: string;
  category: 'Fake Internship' | 'Fee Scam' | 'Predatory Loan App' | 'Impersonation';
  scope: 'Campus' | 'National';
  publishedAt: string;
  summary: string;
  severity: RiskCategory;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  actor: string;
  actorRole: UserRole;
  target: string;
  timestamp: string;
}

export interface CampusAggregatedInsights {
  institution: string;
  totalChecks30d: number;
  highOrCriticalCount: number;
  topCategory: string;
  explicitlySharedCasesCount: number;
  anonymizedNote: string;
}

export interface SharedCampusCase {
  caseId: string;
  reportId: string;
  title: string;
  entityName: string;
  riskCategory: RiskCategory;
  riskScore: number | null;
  sharedAt: string;
  followUpStatus: 'Pending Review' | 'Advisory Issued' | 'Resolved';
  studentConsentRecorded: true;
}
