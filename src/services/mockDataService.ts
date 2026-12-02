import { HERO_REPORT_PREVIEWS } from './verificationService';
import type {
  AuditLogEntry,
  CompanyVerificationStatus,
  RequestStatus,
  RiskCategory,
  RiskReport,
  SharedCampusCase,
  User,
  UserRole,
  VerificationType,
} from '../types/domain';
import type { UploadedFileMetadata } from '../utils/verificationValidation';
import type {
  AnalysisExecutionResult,
  VerificationSubmissionInput,
} from './aiService';

/**
 * Centralized Mock Data Service for InternShield (Local Prototype Mode).
 *
 * SECURITY & PRIVACY BOUNDARY:
 * - No real database or backend server is connected in this prototype.
 * - Non-sensitive prototype records are persisted in browser localStorage under a single key.
 * - Passwords, API keys, tokens, and raw uploaded files/data URLs are NEVER persisted
 *   in browser storage.
 */

export const CENTRAL_STORE_KEY = 'internshield_central_mock_db_v1';
const LEGACY_KEYS_TO_CLEAN = [
  'internshield_demo_accounts_v1', // Legacy key that previously stored demoPassword — always purged
];

export interface ReportFeedbackEntry {
  verdict: 'accurate' | 'partially_accurate' | 'inaccurate';
  comment?: string;
  submittedAt: string;
}

export interface StudentVerificationItem {
  id: string;
  ownerUserId: string;
  title: string;
  entityName: string;
  type: VerificationType;
  submittedDate: string;
  submittedIso: string;
  status: RequestStatus;
  riskScore: number | null;
  riskCategory: RiskCategory | null;
  feeRequested: boolean;
  requestedItems?: string[];
  postingUrl?: string;
  senderDetails?: string;
  appStoreUrlOrPackage?: string;
  textExcerpt?: string;
  /** Non-sensitive file metadata only (name + size). Raw file contents are NEVER stored in browser storage. */
  uploadedFileName?: string;
  uploadedFileSizeBytes?: number;
  failureReason?: string;
  isSimulated?: boolean;
  sharedWithPlacementCell?: boolean;
  feedback?: ReportFeedbackEntry;
  report: RiskReport;
}

export interface CompanyEvidenceItem {
  label: string;
  status: 'verified' | 'pending' | 'warning' | 'missing';
  detail: string;
}

export interface CompanyOpening {
  id: string;
  title: string;
  location: string;
  stipend: string;
  type: 'Internship' | 'Entry-Level Full-Time';
}

export interface DirectoryCompany {
  id: string;
  ownerUserId?: string;
  name: string;
  monogram: string;
  industry: string;
  headquarters: string;
  website: string;
  domain: string;
  cin: string;
  verificationStatus: CompanyVerificationStatus;
  verifiedUntil?: string;
  lastCheckedAt: string;
  summary: string;
  verificationEvidence: CompanyEvidenceItem[];
  openings: CompanyOpening[];
  isDemoData: true;
}

export type ApplicationStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Approved'
  | 'Additional Proof Requested'
  | 'Rejected';

export interface RecruiterVerificationApplication {
  id: string;
  companyName: string;
  industry: string;
  cinOrRegistration: string;
  headquarters: string;
  officialWebsite: string;
  workEmail: string;
  /** Non-sensitive metadata only; document bytes are never saved to browser storage. */
  supportingDocumentName: string;
  supportingDocumentSizeBytes?: number;
  notes?: string;
  submittedDate: string;
  status: ApplicationStatus;
  reviewerNote?: string;
  submittedByUserId: string;
  isDemoData?: boolean;
}

export interface RecruiterVerificationInquiry {
  id: string;
  companyName: string;
  checkType: 'Offer Letter Domain Check' | 'Campus Drive Pre-Vetting' | 'Job Posting Verification';
  requesterScope: string;
  date: string;
  outcome: 'Matched Verified Record' | 'Pending Recruiter Proof' | 'Advisory Only';
}

export type AppealStatus = 'Submitted' | 'Under Admin Review' | 'Resolved — Reinstated' | 'Upheld';

export interface WatchlistAppeal {
  id: string;
  companyId?: string;
  organizationName: string;
  officialDomain: string;
  contactEmail: string;
  reason: string;
  correctiveDetails: string;
  supportingDocumentName?: string;
  supportingDocumentSizeBytes?: number;
  submittedDate: string;
  status: AppealStatus;
  submittedByUserId: string;
  isDemoData?: boolean;
}

export type CommunityScamCategory =
  | 'Fake internships'
  | 'Fraudulent job offers'
  | 'Suspicious recruiters'
  | 'Predatory loan apps'
  | 'Other employment-related scams';

export type ModerationStatus =
  | 'Confirmed'
  | 'Pending Moderation'
  | 'Under Review'
  | 'Rejected';

export interface CommunityScamReport {
  id: string;
  ownerUserId: string;
  title: string;
  targetEntity: string;
  category: CommunityScamCategory;
  description: string;
  evidenceSummary?: string;
  evidenceFileName?: string;
  evidenceFileSizeBytes?: number;
  anonymous: boolean;
  /** Never stores real student name when anonymous=true */
  reporterDisplayLabel: string;
  submittedDate: string;
  moderationStatus: ModerationStatus;
  affectedScope: 'Campus' | 'National';
  keyIndicators: string[];
  recommendedPrecautions: string[];
  isDemoData: boolean;
}

export interface CampusSafetyAlert {
  id: string;
  title: string;
  category: CommunityScamCategory;
  severity: RiskCategory;
  date: string;
  scope: 'Campus' | 'National';
  issuedBy: string;
  description: string;
  recommendedPrecautions: string[];
  isDemoData: true;
}

export interface CampusVettingDecision {
  companyId: string;
  status: 'Approved for Campus Drive' | 'Pending Review' | 'Declined';
  note?: string;
  updatedAt: string;
  updatedBy: string;
}

export interface WatchlistEntry {
  id: string;
  entityOrDomain: string;
  type: 'Domain' | 'Organization' | 'App Package' | 'Phone / Handle';
  reason: string;
  status: 'Active' | 'Removed';
  addedBy: string;
  addedDate: string;
  advisoryOnly: true;
}

export interface AiGovernanceConfig {
  mediumMin: number;
  highMin: number;
  criticalMin: number;
  weights: {
    feeRequest: number;
    domainMismatch: number;
    urgency: number;
    appPermission: number;
  };
  updatedAt: string;
  updatedBy: string;
}

export interface DataRetentionConfig {
  artifactRetentionDays: number;
  auditLogRetentionDays: number;
  autoPurgeEnabled: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface ErasureRequest {
  id: string;
  requesterLabel: string;
  requesterRole: UserRole;
  scope: string;
  requestedDate: string;
  status: 'Pending Review' | 'Completed' | 'Declined';
}

export interface AnonymizedCampusAnalytics {
  totalVerifications: number;
  highAndCriticalCount: number;
  riskDistribution: { label: string; category: RiskCategory; count: number; fill: string }[];
  scamCategoryTrends: { category: string; count: number }[];
  typeBreakdown: { typeLabel: string; count: number }[];
  totalCommunityReports: number;
  confirmedCommunityReportsCount: number;
}

export interface CentralizedMockDatabase {
  users: User[];
  verifications: StudentVerificationItem[];
  /** Explicit index of saved RiskReports keyed by verificationId / reportId */
  riskReports: Record<string, RiskReport>;
  recruiterProfiles: DirectoryCompany[];
  recruiterVerificationRequests: RecruiterVerificationApplication[];
  recruiterInquiries: RecruiterVerificationInquiry[];
  communityScamReports: CommunityScamReport[];
  campusAlerts: CampusSafetyAlert[];
  sharedCases: SharedCampusCase[];
  campusVettingDecisions: Record<string, CampusVettingDecision>;
  watchlistEntries: WatchlistEntry[];
  appeals: WatchlistAppeal[];
  auditLogs: AuditLogEntry[];
  aiGovernanceConfig: AiGovernanceConfig;
  retentionConfig: DataRetentionConfig;
  erasureRequests: ErasureRequest[];
}

export interface SubmitRecruiterApplicationInput {
  companyName: string;
  industry: string;
  cinOrRegistration: string;
  headquarters: string;
  officialWebsite: string;
  workEmail: string;
  supportingDocument: UploadedFileMetadata;
  notes?: string;
}

export interface SubmitWatchlistAppealInput {
  companyId?: string;
  organizationName: string;
  officialDomain: string;
  contactEmail: string;
  reason: string;
  correctiveDetails: string;
  supportingDocument?: UploadedFileMetadata | null;
}

export interface SubmitCommunityReportInput {
  title: string;
  targetEntity: string;
  category: CommunityScamCategory;
  description: string;
  evidenceSummary?: string;
  supportingFile?: UploadedFileMetadata | null;
  anonymous: boolean;
}

export interface CreateCampusAlertInput {
  title: string;
  category: CommunityScamCategory;
  severity: RiskCategory;
  scope: 'Campus' | 'National';
  description: string;
  recommendedPrecautions: string[];
}

const DEMO_STUDENT_ID = 'usr-stu-001';
const DEMO_STUDENT_2_ID = 'usr-stu-002';

function formatNowDate(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatNowTimestamp(): string {
  const now = new Date();
  const datePart = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timePart = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${datePart} · ${timePart}`;
}

function deriveMonogram(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'CO';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function extractDomainFromWebsite(website: string, fallbackEmail: string): string {
  try {
    const url = new URL(website.trim());
    return url.hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return (fallbackEmail.split('@')[1] ?? 'pending-domain.example').toLowerCase();
  }
}

function normalizeCompanyName(name: string): string {
  return name.trim().toLowerCase().replace(/\s*\(demo\)$/i, '');
}

const SEED_USERS: User[] = [
  {
    id: 'usr-stu-001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@marwadiuniversity.ac.in',
    role: 'student',
    status: 'active',
    institution: 'Marwadi University, Rajkot',
    department: 'B.Tech CSE (AI & ML)',
    language: 'en',
    initials: 'AS',
    isDemoAccount: true,
    createdAt: '2026-08-14',
  },
  {
    id: 'usr-stu-002',
    name: 'Diya Deshmukh',
    email: 'diya.deshmukh@marwadiuniversity.ac.in',
    role: 'student',
    status: 'active',
    institution: 'Marwadi University, Rajkot',
    department: 'B.Tech Information Technology',
    language: 'en',
    initials: 'DD',
    isDemoAccount: true,
    createdAt: '2026-09-02',
  },
  {
    id: 'usr-rec-001',
    name: 'Meera Nair',
    email: 'meera.nair@kinetixlabs.in',
    role: 'recruiter',
    status: 'active',
    organization: 'Kinetix Systems Pvt. Ltd.',
    department: 'University Hiring',
    language: 'en',
    initials: 'MN',
    isDemoAccount: true,
    createdAt: '2026-06-03',
  },
  {
    id: 'usr-rec-002',
    name: 'Siddharth Rao',
    email: 'talent@novagrid.co.in',
    role: 'recruiter',
    status: 'pending_verification',
    organization: 'NovaGrid Robotics India',
    department: 'Campus Recruiting',
    language: 'en',
    initials: 'SR',
    isDemoAccount: true,
    createdAt: '2026-11-26',
  },
  {
    id: 'usr-plc-001',
    name: 'Dr. Rajesh Patel',
    email: 'placement.cell@marwadiuniversity.ac.in',
    role: 'placement_officer',
    status: 'active',
    institution: 'Marwadi University, Rajkot',
    department: 'Training & Placement Cell',
    language: 'en',
    initials: 'RP',
    isDemoAccount: true,
    createdAt: '2026-05-19',
  },
  {
    id: 'usr-adm-001',
    name: 'Kammila Pavan Kumar',
    email: 'admin@internshield.in',
    role: 'administrator',
    status: 'active',
    organization: 'InternShield Trust & Safety',
    department: 'Platform Governance',
    language: 'en',
    initials: 'KP',
    isDemoAccount: true,
    createdAt: '2026-05-01',
  },
];

const SEED_VERIFICATIONS: StudentVerificationItem[] = [
  {
    id: 'VER-8419',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'Software Engineering Intern Offer Letter',
    entityName: 'ApexGlobal Cloud Solutions',
    type: 'offer_letter',
    submittedDate: 'Nov 26, 2026',
    submittedIso: '2026-11-26T10:14:00Z',
    status: 'completed',
    riskScore: 84,
    riskCategory: 'high',
    feeRequested: true,
    requestedItems: ['Refundable security deposit'],
    uploadedFileName: 'ApexGlobal_SWE_Intern_Offer_2026.pdf',
    uploadedFileSizeBytes: 428600,
    senderDetails: 'hr@apexglobal-careers-india.com',
    textExcerpt:
      'Pay ₹2,500 refundable verification deposit within 24 hours via UPI to confirm your seat and laptop dispatch.',
    isSimulated: true,
    sharedWithPlacementCell: true,
    report: HERO_REPORT_PREVIEWS.offer,
  },
  {
    id: 'VER-8424',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'QuickRupee Instant Student Cash',
    entityName: 'com.quickrupee.fastcash.in',
    type: 'loan_app',
    submittedDate: 'Nov 26, 2026',
    submittedIso: '2026-11-26T09:42:00Z',
    status: 'completed',
    riskScore: 91,
    riskCategory: 'critical',
    feeRequested: false,
    appStoreUrlOrPackage: 'com.quickrupee.fastcash.in',
    textExcerpt:
      'Instant student cash app requesting phone contacts, call logs, and photo gallery permissions without naming an RBI-registered NBFC.',
    isSimulated: true,
    sharedWithPlacementCell: true,
    report: HERO_REPORT_PREVIEWS.loan,
  },
  {
    id: 'VER-8428',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'AI Research Fellowship Offer PDF',
    entityName: 'SynapseEdge Labs India',
    type: 'offer_letter',
    submittedDate: 'Nov 26, 2026',
    submittedIso: '2026-11-26T11:05:00Z',
    status: 'analyzing',
    riskScore: null,
    riskCategory: null,
    feeRequested: false,
    isSimulated: true,
    report: {
      id: 'RPT-2026-8428',
      requestId: 'VER-8428',
      ownerUserId: DEMO_STUDENT_ID,
      title: 'AI Research Fellowship Offer PDF',
      entityName: 'SynapseEdge Labs India',
      submissionType: 'offer_letter',
      submittedAt: 'Queued · Analyzing',
      riskScore: null,
      riskCategory: 'unable_to_determine',
      confidence: 0,
      modelVersion: 'IS-SIM-1.0',
      summary:
        'This submission is currently undergoing static OCR extraction, domain age verification, and company registry matching.',
      indicators: [],
      verificationChecks: [
        { check: 'Static Malware & File Check', outcome: 'pass', detail: 'PDF validated cleanly' },
        { check: 'OCR & Metadata Extraction', outcome: 'warning', detail: 'In progress' },
        { check: 'Domain & CIN Lookup', outcome: 'warning', detail: 'Queued' },
      ],
      recommendedActions: [
        'Wait for the analysis to complete before signing the document or sharing ID proofs.',
      ],
    },
  },
  {
    id: 'VER-8402',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'Summer Backend Intern — Interview Invite',
    entityName: 'Kinetix Systems Pvt. Ltd.',
    type: 'recruiter_message',
    submittedDate: 'Nov 25, 2026',
    submittedIso: '2026-11-25T17:18:00Z',
    status: 'completed',
    riskScore: 12,
    riskCategory: 'low',
    feeRequested: false,
    senderDetails: 'university@kinetixlabs.in',
    textExcerpt:
      'Technical interview invitation for Summer Backend Intern sent via official corporate domain with calendar invite and no fee demand.',
    isSimulated: true,
    report: HERO_REPORT_PREVIEWS.email,
  },
  {
    id: 'VER-8395',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'Remote Data Analyst Stipend Listing',
    entityName: 'BrightPath Analytics Hub',
    type: 'job_posting',
    submittedDate: 'Nov 24, 2026',
    submittedIso: '2026-11-24T14:30:00Z',
    status: 'completed',
    riskScore: 54,
    riskCategory: 'medium',
    feeRequested: false,
    isSimulated: true,
    report: {
      id: 'RPT-2026-8395',
      requestId: 'VER-8395',
      ownerUserId: DEMO_STUDENT_ID,
      title: 'Remote Data Analyst Stipend Listing',
      entityName: 'BrightPath Analytics Hub',
      submissionType: 'job_posting',
      submittedAt: 'Analyzed in 3.1s (Simulated)',
      riskScore: 54,
      riskCategory: 'medium',
      confidence: 0.84,
      modelVersion: 'IS-SIM-1.0',
      summary:
        'Moderate risk indicators detected: recruiter uses a free Gmail contact address and the organization is not yet present in the verified recruiter registry.',
      indicators: [
        {
          id: 'ind-bp-1',
          label: 'Free-mail recruiter address used on posting',
          category: 'domain_mismatch',
          severity: 'medium',
          evidence: 'hiring.brightpathanalytics@gmail.com',
          explanation: 'Established employers typically communicate from an official corporate domain.',
        },
        {
          id: 'ind-bp-2',
          label: 'Unverified organization status',
          category: 'registry_status',
          severity: 'medium',
          evidence: 'No matching Verified Recruiter badge found in registry.',
          explanation: 'Unverified status is not proof of fraud, but warrants independent confirmation.',
        },
      ],
      verificationChecks: [
        { check: 'Sender Domain Auth', outcome: 'warning', detail: 'Free-mail domain (gmail.com)' },
        { check: 'Verified Recruiter Registry', outcome: 'warning', detail: 'Unverified organization' },
        { check: 'Fee & Urgency NLP Scan', outcome: 'pass', detail: 'No fee demand detected' },
        { check: 'Watchlist Similarity', outcome: 'pass', detail: 'No adverse records' },
      ],
      recommendedActions: [
        'Confirm the role directly on the company’s official LinkedIn page or website.',
        'Do not pay any registration, certificate, or assessment fee during hiring.',
      ],
    },
  },
  {
    id: 'VER-8381',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'FinTech Product Intern — Campus Drive',
    entityName: 'Veridian FinTech Technologies',
    type: 'offer_letter',
    submittedDate: 'Nov 22, 2026',
    submittedIso: '2026-11-22T11:20:00Z',
    status: 'completed',
    riskScore: 9,
    riskCategory: 'low',
    feeRequested: false,
    isSimulated: true,
    report: {
      id: 'RPT-2026-8381',
      requestId: 'VER-8381',
      ownerUserId: DEMO_STUDENT_ID,
      title: 'FinTech Product Intern — Campus Drive',
      entityName: 'Veridian FinTech Technologies',
      submissionType: 'offer_letter',
      submittedAt: 'Analyzed in 4.0s (Simulated)',
      riskScore: 9,
      riskCategory: 'low',
      confidence: 0.95,
      modelVersion: 'IS-SIM-1.0',
      summary:
        'Consistent with a legitimate campus offer. Official domain, CIN registration, and verified recruiter status all matched cleanly.',
      indicators: [
        {
          id: 'ind-vf-1',
          label: 'Verified corporate CIN & official signatory block',
          category: 'registry_status',
          severity: 'low',
          evidence: 'CIN U67190MH2018PTC314902 · domain veridianfin.in',
          explanation: 'Matches InternShield Verified Recruiter registry valid through Mar 2027.',
        },
      ],
      verificationChecks: [
        { check: 'Domain Age & DNS Auth', outcome: 'pass', detail: '8.1 yrs · SPF/DKIM valid' },
        { check: 'Company Registry (CIN)', outcome: 'pass', detail: 'Active registered entity' },
        { check: 'Document OCR Completeness', outcome: 'pass', detail: 'All mandatory fields present' },
        { check: 'Watchlist Similarity', outcome: 'pass', detail: 'No adverse matches' },
      ],
      recommendedActions: [
        'Proceed through your Placement Cell’s standard acceptance process.',
        'Still never pay any onboarding fee or share personal banking OTPs.',
      ],
    },
  },
  {
    id: 'VER-8369',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'FastCred Campus Micro-Loan App',
    entityName: 'com.fastcred.campusloan',
    type: 'loan_app',
    submittedDate: 'Nov 20, 2026',
    submittedIso: '2026-11-20T16:05:00Z',
    status: 'completed',
    riskScore: 78,
    riskCategory: 'high',
    feeRequested: false,
    isSimulated: true,
    report: {
      id: 'RPT-2026-8369',
      requestId: 'VER-8369',
      ownerUserId: DEMO_STUDENT_ID,
      title: 'FastCred Campus Micro-Loan App',
      entityName: 'com.fastcred.campusloan',
      submissionType: 'loan_app',
      submittedAt: 'Analyzed in 3.4s (Simulated)',
      riskScore: 78,
      riskCategory: 'high',
      confidence: 0.91,
      modelVersion: 'IS-SIM-1.0',
      summary:
        'High-risk lending app signals: excessive SMS and call-log permissions requested alongside unclear processing fee disclosures.',
      indicators: [
        {
          id: 'ind-fc-1',
          label: 'Sensitive SMS and call-log permissions requested',
          category: 'app_permission',
          severity: 'high',
          evidence: 'READ_SMS, READ_CALL_LOG declared in public app metadata',
          explanation: 'Unnecessary device access increases risk of borrower data misuse.',
        },
      ],
      verificationChecks: [
        { check: 'Static Permission Audit', outcome: 'fail', detail: 'SMS & Call Log requested' },
        { check: 'RBI Digital Lending Check', outcome: 'warning', detail: 'NBFC partner unclear' },
        { check: 'Developer Provenance', outcome: 'warning', detail: 'Limited developer history' },
        { check: 'Community Complaints', outcome: 'warning', detail: '4 fee-dispute reports' },
      ],
      recommendedActions: [
        'Avoid installing this app or sharing PAN/Aadhaar documents.',
        'Use only RBI-regulated banks or verified NBFC lending partners.',
      ],
    },
  },
  {
    id: 'VER-8354',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'Cloud Ops Training & Placement Guarantee',
    entityName: 'SkyBridge Tech Academy',
    type: 'job_posting',
    submittedDate: 'Nov 18, 2026',
    submittedIso: '2026-11-18T13:12:00Z',
    status: 'completed',
    riskScore: 61,
    riskCategory: 'medium',
    feeRequested: true,
    isSimulated: true,
    report: {
      id: 'RPT-2026-8354',
      requestId: 'VER-8354',
      ownerUserId: DEMO_STUDENT_ID,
      title: 'Cloud Ops Training & Placement Guarantee',
      entityName: 'SkyBridge Tech Academy',
      submissionType: 'job_posting',
      submittedAt: 'Analyzed in 2.8s (Simulated)',
      riskScore: 61,
      riskCategory: 'medium',
      confidence: 0.87,
      modelVersion: 'IS-SIM-1.0',
      summary:
        'Moderate-to-elevated caution advised: posting promises 100% guaranteed placement tied to a paid training seat.',
      indicators: [
        {
          id: 'ind-sb-1',
          label: 'Guaranteed-placement claim paired with paid training',
          category: 'fee_request',
          severity: 'medium',
          evidence: '"100% placement guarantee upon completing ₹4,999 certification module."',
          explanation: 'Paid training packages marketed as internships frequently misrepresent employment terms.',
        },
      ],
      verificationChecks: [
        { check: 'Fee & Urgency NLP Scan', outcome: 'warning', detail: 'Paid certification clause' },
        { check: 'Domain Age & DNS Auth', outcome: 'pass', detail: '2.3 yrs · SPF valid' },
        { check: 'Verified Recruiter Registry', outcome: 'warning', detail: 'Not verified' },
        { check: 'Watchlist Similarity', outcome: 'pass', detail: 'No watchlist match' },
      ],
      recommendedActions: [
        'Distinguish paid training courses from genuine paid internships before committing funds.',
        'Ask for written placement disclosures and verify alumni outcomes independently.',
      ],
    },
  },
  {
    id: 'VER-8388',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'Campus Ambassador Stipend Message',
    entityName: 'Unknown Telegram Handle',
    type: 'recruiter_message',
    submittedDate: 'Nov 23, 2026',
    submittedIso: '2026-11-23T11:05:00Z',
    status: 'completed',
    riskScore: null,
    riskCategory: 'unable_to_determine',
    feeRequested: false,
    senderDetails: '@campus_intern_lead',
    textExcerpt: 'Hi, earn weekly stipend as campus ambassador. Reply interested for details.',
    isSimulated: true,
    report: {
      id: 'RPT-2026-8388',
      requestId: 'VER-8388',
      ownerUserId: DEMO_STUDENT_ID,
      title: 'Campus Ambassador Stipend Message',
      entityName: 'Unknown Telegram Handle',
      submissionType: 'recruiter_message',
      submittedAt: 'Simulated demonstration report',
      riskScore: null,
      riskCategory: 'unable_to_determine',
      confidence: 0.41,
      modelVersion: 'IS-SIM-1.0',
      summary:
        'Unable to determine a reliable risk score from the short message provided. No official company name, domain, offer document, or payment terms were included.',
      indicators: [
        {
          id: 'ind-utd-1',
          label: 'Insufficient verifiable evidence submitted',
          category: 'registry_status',
          severity: 'low',
          evidence: 'Single short Telegram message without organization name, website, or official email.',
          explanation: 'InternShield avoids assigning a numeric score when verifiable identifiers are missing.',
        },
      ],
      verificationChecks: [
        {
          check: 'Evidence Completeness Check',
          outcome: 'warning',
          detail: 'Below confidence threshold — missing company & domain identifiers',
        },
        {
          check: 'External Domain / Registry Lookup',
          outcome: 'unavailable',
          detail: 'Not connected in prototype (simulated mode)',
        },
      ],
      recommendedActions: [
        'Ask the sender for an official corporate email address, company website, and written role details.',
        'Re-submit once you receive a complete email, job posting URL, or offer letter.',
        'Never pay a registration fee or share Aadhaar, PAN, or OTPs over private chat.',
      ],
      unavailableChecks: ['Live WHOIS / DNS lookup', 'Live company registry verification'],
    },
  },
  // Second student's records (strictly hidden from usr-stu-001; aggregated anonymously for Placement Cell)
  {
    id: 'VER-8410',
    ownerUserId: DEMO_STUDENT_2_ID,
    title: 'Bioinformatics Semester Research Offer',
    entityName: 'Solstice BioLabs Research',
    type: 'offer_letter',
    submittedDate: 'Nov 25, 2026',
    submittedIso: '2026-11-25T09:15:00Z',
    status: 'completed',
    riskScore: 14,
    riskCategory: 'low',
    feeRequested: false,
    isSimulated: true,
    report: {
      id: 'RPT-2026-8410',
      requestId: 'VER-8410',
      ownerUserId: DEMO_STUDENT_2_ID,
      title: 'Bioinformatics Semester Research Offer',
      entityName: 'Solstice BioLabs Research',
      submissionType: 'offer_letter',
      submittedAt: 'Analyzed in 2.6s (Simulated)',
      riskScore: 14,
      riskCategory: 'low',
      confidence: 0.93,
      modelVersion: 'IS-SIM-1.0',
      summary:
        'Consistent with a legitimate verified research internship offer with zero upfront fees.',
      indicators: [],
      verificationChecks: [
        { check: 'Verified Recruiter Registry', outcome: 'pass', detail: 'Verified demo employer' },
      ],
      recommendedActions: ['Proceed through standard campus placement documentation.'],
    },
  },
  {
    id: 'VER-8405',
    ownerUserId: DEMO_STUDENT_2_ID,
    title: 'Telegram HR KYC & OTP Request',
    entityName: 'Unverified Recruiter Handle @hr_fasttrack_demo',
    type: 'recruiter_message',
    submittedDate: 'Nov 24, 2026',
    submittedIso: '2026-11-24T18:20:00Z',
    status: 'completed',
    riskScore: 89,
    riskCategory: 'critical',
    feeRequested: true,
    isSimulated: true,
    report: {
      id: 'RPT-2026-8405',
      requestId: 'VER-8405',
      ownerUserId: DEMO_STUDENT_2_ID,
      title: 'Telegram HR KYC & OTP Request',
      entityName: 'Unverified Recruiter Handle @hr_fasttrack_demo',
      submissionType: 'recruiter_message',
      submittedAt: 'Analyzed in 1.9s (Simulated)',
      riskScore: 89,
      riskCategory: 'critical',
      confidence: 0.92,
      modelVersion: 'IS-SIM-1.0',
      summary:
        'Critical risk signals detected: private Telegram handle solicited Aadhaar, PAN, and banking OTP prior to interview.',
      indicators: [
        {
          id: 'ind-kyc-1',
          label: 'Bank OTP & unmasked identity documents requested pre-interview',
          category: 'fee_request',
          severity: 'critical',
          evidence: 'Requested Aadhaar/PAN scan and bank verification OTP over Telegram.',
          explanation: 'Legitimate employers never ask for bank OTPs during screening.',
        },
      ],
      verificationChecks: [
        { check: 'Watchlist Match', outcome: 'fail', detail: 'Matches @hr_fasttrack_demo advisory' },
      ],
      recommendedActions: ['Block the handle immediately and never share OTPs.'],
    },
  },
];

const SEED_RECRUITER_PROFILES: DirectoryCompany[] = [
  {
    id: 'CMP-101',
    ownerUserId: 'usr-rec-001',
    name: 'Kinetix Systems Pvt. Ltd.',
    monogram: 'KS',
    industry: 'Cloud & Enterprise Software',
    headquarters: 'Ahmedabad, Gujarat (Demo)',
    website: 'https://kinetixlabs.example',
    domain: 'kinetixlabs.in',
    cin: 'U72900GJ2019PTC108421',
    verificationStatus: 'verified',
    verifiedUntil: 'Dec 2026',
    lastCheckedAt: 'Nov 26, 2026',
    summary:
      'Demonstration verified technology employer participating in structured campus engineering internship drives with authenticated corporate email domains.',
    verificationEvidence: [
      {
        label: 'Corporate Registration Proof (Demo CIN)',
        status: 'verified',
        detail: 'Demo CIN U72900GJ2019PTC108421 matched active corporate registry record.',
      },
      {
        label: 'Official Domain Ownership & DNS Auth',
        status: 'verified',
        detail: 'kinetixlabs.in · SPF/DKIM authentication verified in demo review.',
      },
      {
        label: 'Authorized Campus Hiring Signatory',
        status: 'verified',
        detail: 'Official work email confirmed by organization HR representative.',
      },
      {
        label: 'Zero-Fee Hiring Policy Attestation',
        status: 'verified',
        detail: 'Signed commitment not to charge onboarding, training, or deposit fees.',
      },
    ],
    openings: [
      {
        id: 'OPN-101',
        title: 'Summer Backend Engineering Intern',
        location: 'Ahmedabad / Hybrid',
        stipend: '₹28,000 / month',
        type: 'Internship',
      },
      {
        id: 'OPN-102',
        title: 'Associate Cloud Security Analyst',
        location: 'Bengaluru / On-site',
        stipend: '₹7.5 LPA',
        type: 'Entry-Level Full-Time',
      },
    ],
    isDemoData: true,
  },
  {
    id: 'CMP-102',
    name: 'Veridian FinTech Technologies',
    monogram: 'VF',
    industry: 'Financial Technology',
    headquarters: 'Mumbai, Maharashtra (Demo)',
    website: 'https://veridianfin.example',
    domain: 'veridianfin.in',
    cin: 'U67190MH2018PTC314902',
    verificationStatus: 'verified',
    verifiedUntil: 'Mar 2027',
    lastCheckedAt: 'Nov 25, 2026',
    summary:
      'Demonstration verified fintech employer offering paid product, risk analytics, and software internships through campus placement partnerships.',
    verificationEvidence: [
      {
        label: 'Corporate Registration Proof (Demo CIN)',
        status: 'verified',
        detail: 'Demo CIN U67190MH2018PTC314902 verified in demo registry.',
      },
      {
        label: 'Official Domain Ownership & DNS Auth',
        status: 'verified',
        detail: 'veridianfin.in · Established domain with active SPF/DKIM records (demo).',
      },
      {
        label: 'Authorized Campus Hiring Signatory',
        status: 'verified',
        detail: 'Verified institutional liaison on file.',
      },
    ],
    openings: [
      {
        id: 'OPN-201',
        title: 'FinTech Product Management Intern',
        location: 'Mumbai / Hybrid',
        stipend: '₹30,000 / month',
        type: 'Internship',
      },
      {
        id: 'OPN-202',
        title: 'Junior Fraud Analytics Engineer',
        location: 'Pune / Hybrid',
        stipend: '₹8.2 LPA',
        type: 'Entry-Level Full-Time',
      },
    ],
    isDemoData: true,
  },
  {
    id: 'CMP-106',
    name: 'Solstice BioLabs Research',
    monogram: 'SB',
    industry: 'HealthTech & Life Sciences',
    headquarters: 'Hyderabad, Telangana (Demo)',
    website: 'https://solsticebiolabs.example',
    domain: 'solsticebiolabs.in',
    cin: 'U73100TG2020PTC140882',
    verificationStatus: 'verified',
    verifiedUntil: 'Jan 2027',
    lastCheckedAt: 'Nov 24, 2026',
    summary:
      'Demonstration verified clinical data and biomedical engineering research group hosting semester-long student research internships.',
    verificationEvidence: [
      {
        label: 'Corporate Registration Proof (Demo CIN)',
        status: 'verified',
        detail: 'Demo CIN U73100TG2020PTC140882 reviewed.',
      },
      {
        label: 'Official Domain Ownership',
        status: 'verified',
        detail: 'solsticebiolabs.in confirmed via work email challenge (demo).',
      },
    ],
    openings: [
      {
        id: 'OPN-601',
        title: 'Bioinformatics Data Intern',
        location: 'Hyderabad / On-site',
        stipend: '₹22,000 / month',
        type: 'Internship',
      },
    ],
    isDemoData: true,
  },
  {
    id: 'CMP-103',
    ownerUserId: 'usr-rec-002',
    name: 'NovaGrid Robotics India',
    monogram: 'NR',
    industry: 'Robotics & Industrial Automation',
    headquarters: 'Bengaluru, Karnataka (Demo)',
    website: 'https://novagrid.example',
    domain: 'novagrid.co.in',
    cin: 'U29309KA2021PTC152088',
    verificationStatus: 'pending',
    lastCheckedAt: 'Nov 26, 2026',
    summary:
      'Demonstration organization currently in the verification queue. Supporting corporate incorporation documents have been uploaded and await administrator review.',
    verificationEvidence: [
      {
        label: 'Corporate Registration Proof (Demo CIN)',
        status: 'pending',
        detail: 'Incorporation PDF uploaded — awaiting administrator validation.',
      },
      {
        label: 'Official Domain Ownership',
        status: 'verified',
        detail: 'Work email challenge completed on novagrid.co.in (demo).',
      },
      {
        label: 'Watchlist & Adverse Report Check',
        status: 'verified',
        detail: 'No confirmed scam reports found in demo watchlist.',
      },
    ],
    openings: [],
    isDemoData: true,
  },
  {
    id: 'CMP-104',
    name: 'BrightPath Analytics Hub',
    monogram: 'BA',
    industry: 'Data & Analytics',
    headquarters: 'Noida, Uttar Pradesh (Demo)',
    website: 'https://brightpath-demo.example',
    domain: 'brightpath-demo.example',
    cin: 'Not Submitted',
    verificationStatus: 'unverified',
    lastCheckedAt: 'Nov 24, 2026',
    summary:
      'Demonstration organization that has not applied for InternShield verification. Unverified status is not proof of fraud, but students should confirm role legitimacy independently.',
    verificationEvidence: [
      {
        label: 'Corporate Registration Proof',
        status: 'missing',
        detail: 'No CIN or incorporation documents have been submitted.',
      },
      {
        label: 'Recruiter Email Domain Consistency',
        status: 'warning',
        detail: 'Sample job postings referenced a free Gmail address instead of a corporate domain.',
      },
      {
        label: 'Watchlist & Adverse Report Check',
        status: 'verified',
        detail: 'No confirmed watchlist violations on file.',
      },
    ],
    openings: [],
    isDemoData: true,
  },
  {
    id: 'CMP-107',
    name: 'SkyBridge Tech Academy',
    monogram: 'ST',
    industry: 'EdTech & Training',
    headquarters: 'Jaipur, Rajasthan (Demo)',
    website: 'https://skybridge-academy.example',
    domain: 'skybridge-academy.example',
    cin: 'Not Submitted',
    verificationStatus: 'unverified',
    lastCheckedAt: 'Nov 18, 2026',
    summary:
      'Demonstration training provider offering paid certification bundles marketed alongside placement assistance. Not verified as a direct employer.',
    verificationEvidence: [
      {
        label: 'Corporate Registration Proof',
        status: 'missing',
        detail: 'No verification application submitted.',
      },
      {
        label: 'Paid Training vs. Paid Internship Clarity',
        status: 'warning',
        detail: 'Demo postings bundled paid certification fees with placement-guarantee claims.',
      },
    ],
    openings: [],
    isDemoData: true,
  },
  {
    id: 'CMP-105',
    name: 'ApexGlobal Cloud Solutions (Demo)',
    monogram: 'AG',
    industry: 'IT Services (Watchlisted Demo)',
    headquarters: 'Unverified Location',
    website: 'https://apexglobal-careers-india.example',
    domain: 'apexglobal-careers-india.com',
    cin: 'Not Registered',
    verificationStatus: 'flagged',
    lastCheckedAt: 'Nov 26, 2026',
    summary:
      'Demonstration watchlisted entity flagged following moderated reports of look-alike internship offer letters requesting upfront ₹2,500 UPI security deposits.',
    verificationEvidence: [
      {
        label: 'Corporate Registration Proof',
        status: 'missing',
        detail: 'No active CIN matched the name shown on sample offer documents.',
      },
      {
        label: 'Domain Age & Email Authentication',
        status: 'warning',
        detail: 'Look-alike domain flagged in demo watchlist; SPF/DKIM checks failed.',
      },
      {
        label: 'Moderated Community Reports',
        status: 'warning',
        detail: 'Multiple confirmed demonstration reports citing upfront UPI fee demands.',
      },
    ],
    openings: [],
    isDemoData: true,
  },
  {
    id: 'CMP-108',
    name: 'QuickRupee Digital Credit (Demo)',
    monogram: 'QR',
    industry: 'Consumer Lending (Watchlisted Demo)',
    headquarters: 'Unverified Location',
    website: 'Not Disclosed',
    domain: 'com.quickrupee.fastcash.in',
    cin: 'No RBI NBFC Disclosed',
    verificationStatus: 'flagged',
    lastCheckedAt: 'Nov 25, 2026',
    summary:
      'Demonstration watchlisted lending app publisher flagged for side-loaded APK distribution, invasive device permission requests, and missing RBI NBFC partner disclosure.',
    verificationEvidence: [
      {
        label: 'RBI Digital Lending NBFC Disclosure',
        status: 'missing',
        detail: 'No regulated banking or NBFC partner disclosed in public metadata.',
      },
      {
        label: 'Static Permission Screening',
        status: 'warning',
        detail: 'Requests contacts, call logs, and gallery access contrary to RBI guidelines.',
      },
    ],
    openings: [],
    isDemoData: true,
  },
];

const SEED_APPLICATIONS: RecruiterVerificationApplication[] = [
  {
    id: 'APP-301',
    companyName: 'Kinetix Systems Pvt. Ltd.',
    industry: 'Cloud & Enterprise Software',
    cinOrRegistration: 'U72900GJ2019PTC108421',
    headquarters: 'Ahmedabad, Gujarat',
    officialWebsite: 'https://kinetixlabs.example',
    workEmail: 'meera.nair@kinetixlabs.in',
    supportingDocumentName: 'Kinetix_Certificate_of_Incorporation_Demo.pdf',
    supportingDocumentSizeBytes: 512400,
    notes: 'Annual Verified Recruiter renewal for 2026 campus drives.',
    submittedDate: 'Nov 14, 2026',
    status: 'Approved',
    reviewerNote: 'Demo CIN and corporate email domain verified cleanly.',
    submittedByUserId: 'usr-rec-001',
    isDemoData: true,
  },
  {
    id: 'APP-304',
    companyName: 'NovaGrid Robotics India',
    industry: 'Robotics & Industrial Automation',
    cinOrRegistration: 'U29309KA2021PTC152088',
    headquarters: 'Bengaluru, Karnataka',
    officialWebsite: 'https://novagrid.example',
    workEmail: 'talent@novagrid.co.in',
    supportingDocumentName: 'NovaGrid_CIN_Domain_Proof_Demo.pdf',
    supportingDocumentSizeBytes: 684200,
    notes: 'Initial application for winter hardware engineering internships.',
    submittedDate: 'Nov 26, 2026',
    status: 'Under Review',
    submittedByUserId: 'usr-rec-002',
    isDemoData: true,
  },
];

const SEED_APPEALS: WatchlistAppeal[] = [
  {
    id: 'APL-209',
    companyId: 'CMP-105',
    organizationName: 'ApexGlobal Cloud Solutions (Demo)',
    officialDomain: 'apexglobal-careers-india.com',
    contactEmail: 'compliance@apexglobal-demo.example',
    reason: 'Disputing look-alike impersonation domain attribution',
    correctiveDetails:
      'Submitted proof that fraudulent emails originated from an unauthorized third-party domain rather than our primary corporate domain (demo appeal record).',
    supportingDocumentName: 'Domain_Ownership_Clarification_Demo.pdf',
    supportingDocumentSizeBytes: 342100,
    submittedDate: 'Nov 25, 2026',
    status: 'Under Admin Review',
    submittedByUserId: 'usr-rec-001',
    isDemoData: true,
  },
];

const SEED_COMMUNITY_REPORTS: CommunityScamReport[] = [
  {
    id: 'SCR-412',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'Upfront ₹2,500 UPI verification fee demanded on look-alike offer letter',
    targetEntity: 'ApexGlobal Cloud Solutions (Demo)',
    category: 'Fraudulent job offers',
    description:
      'Students received a PDF software engineering internship offer from hr@apexglobal-careers-india.com claiming a refundable ₹2,500 laptop and seat verification fee must be paid via UPI within 24 hours.',
    evidenceSummary:
      'Offer PDF requested UPI payment to a personal handle and lacked a valid Corporate Identification Number (CIN).',
    evidenceFileName: 'Redacted_Fee_Clause_Screenshot_Demo.png',
    evidenceFileSizeBytes: 245800,
    anonymous: true,
    reporterDisplayLabel: 'Anonymous Student Reporter',
    submittedDate: 'Nov 26, 2026',
    moderationStatus: 'Confirmed',
    affectedScope: 'Campus',
    keyIndicators: [
      'Upfront refundable deposit demanded via personal UPI ID',
      'Look-alike "-careers-india.com" sender domain',
      'Artificial 24-hour acceptance deadline',
    ],
    recommendedPrecautions: [
      'Never transfer money for laptop dispatch, registration, or security deposits.',
      'Verify internship offers on the employer’s official careers portal or with your Placement Cell.',
      'Preserve payment receipts and headers if any money was transferred and report via Helpline 1930.',
    ],
    isDemoData: true,
  },
  {
    id: 'SCR-405',
    ownerUserId: DEMO_STUDENT_ID,
    title: 'WhatsApp side-loaded APK promising 5-minute student cash loans',
    targetEntity: 'QuickRupee Digital Credit (Demo)',
    category: 'Predatory loan apps',
    description:
      'A message circulated in student hostel groups sharing a direct download link for an instant credit app. The app requests full access to contacts, call logs, and photo gallery without naming an RBI-regulated NBFC.',
    evidenceSummary:
      'Package metadata com.quickrupee.fastcash.in; no RBI-registered lending partner listed.',
    anonymous: false,
    reporterDisplayLabel: 'Verified Campus Student',
    submittedDate: 'Nov 25, 2026',
    moderationStatus: 'Confirmed',
    affectedScope: 'National',
    keyIndicators: [
      'Distributed via direct APK link outside official app stores',
      'Requests READ_CONTACTS, READ_CALL_LOG, and gallery permissions',
      'No RBI-regulated NBFC or bank partner disclosed',
    ],
    recommendedPrecautions: [
      'Never install side-loaded APK files from WhatsApp or Telegram groups.',
      'Revoke permissions and uninstall immediately if installed; do not pay extortion demands.',
      'Report digital lending harassment through cybercrime.gov.in or Helpline 1930.',
    ],
    isDemoData: true,
  },
  {
    id: 'SCR-398',
    ownerUserId: DEMO_STUDENT_2_ID,
    title: 'Paid "guaranteed placement" internship charging ₹4,999 registration module',
    targetEntity: 'SkyBridge Tech Academy (Demo)',
    category: 'Fake internships',
    description:
      'Job board listing advertised a paid cloud operations internship with ₹30,000 stipend, but shortlisted applicants were redirected to purchase a mandatory ₹4,999 training certificate before receiving any internship assignment.',
    evidenceSummary:
      'WhatsApp onboarding message shifted role from paid internship to paid training package.',
    anonymous: true,
    reporterDisplayLabel: 'Anonymous Student Reporter',
    submittedDate: 'Nov 22, 2026',
    moderationStatus: 'Confirmed',
    affectedScope: 'National',
    keyIndicators: [
      'Bait-and-switch from paid internship to mandatory paid course',
      'Unverifiable "100% placement guarantee" promise',
      'Recruiter communication shifted immediately to private Telegram channel',
    ],
    recommendedPrecautions: [
      'Distinguish paid training courses from genuine salaried internships.',
      'Verify alumni placement outcomes independently before paying course fees.',
    ],
    isDemoData: true,
  },
  {
    id: 'SCR-391',
    ownerUserId: DEMO_STUDENT_2_ID,
    title: 'Impersonator recruiter requesting Aadhaar, PAN, and bank OTP during screening',
    targetEntity: 'Unverified Recruiter Handle @hr_fasttrack_demo',
    category: 'Suspicious recruiters',
    description:
      'An individual claiming to represent a major IT firm messaged final-year students on Telegram requesting scanned Aadhaar/PAN copies and a "bank verification OTP" prior to scheduling any interview.',
    evidenceSummary:
      'Free-mail Gmail address paired with Telegram voice calls pressuring immediate KYC upload.',
    anonymous: true,
    reporterDisplayLabel: 'Anonymous Student Reporter',
    submittedDate: 'Nov 19, 2026',
    moderationStatus: 'Confirmed',
    affectedScope: 'Campus',
    keyIndicators: [
      'Requested bank OTP and sensitive identity documents before any interview',
      'Refused to email from an official corporate domain',
    ],
    recommendedPrecautions: [
      'Never share bank OTPs, UPI PINs, or CVV numbers under any recruitment pretext.',
      'Only upload masked identity documents after confirming an offer through official HR portals.',
    ],
    isDemoData: true,
  },
  {
    id: 'SCR-384',
    ownerUserId: DEMO_STUDENT_2_ID,
    title: 'Part-time "app rating & task completion" prepaid wallet scheme targeting freshers',
    targetEntity: 'TaskBoost Earn India (Demo)',
    category: 'Other employment-related scams',
    description:
      'SMS and WhatsApp messages promised ₹1,800/day for rating products online, paid a small initial ₹150 trial amount, and then demanded escalating "prepaid merchant deposits" to unlock trapped earnings.',
    evidenceSummary:
      'Classic prepaid task-scam escalation pattern confirmed across multiple student campuses.',
    anonymous: true,
    reporterDisplayLabel: 'Anonymous Student Reporter',
    submittedDate: 'Nov 16, 2026',
    moderationStatus: 'Confirmed',
    affectedScope: 'National',
    keyIndicators: [
      'Small initial payout used to build trust before demanding larger deposits',
      'No registered employer entity or written employment contract',
    ],
    recommendedPrecautions: [
      'Stop engaging immediately if a part-time task job asks you to deposit funds to unlock earnings.',
      'Report UPI fraud immediately on Helpline 1930 to maximize fund-freeze chances.',
    ],
    isDemoData: true,
  },
  {
    id: 'SCR-419',
    ownerUserId: DEMO_STUDENT_2_ID,
    title: 'WhatsApp recruiter demanding ₹1,200 refundable ID badge fee for remote UI/UX role',
    targetEntity: 'PixelWave Remote Studios (Unverified Demo)',
    category: 'Fake internships',
    description:
      'Received an unsolicited WhatsApp message claiming shortlisting for a remote design internship with a ₹25,000 stipend, followed by a QR code requesting ₹1,200 for "digital ID badge activation".',
    evidenceSummary:
      'No corporate email provided; personal UPI QR screenshot attached in demo submission.',
    evidenceFileName: 'WhatsApp_Fee_QR_Redacted_Demo.png',
    evidenceFileSizeBytes: 189400,
    anonymous: true,
    reporterDisplayLabel: 'Anonymous Student Reporter',
    submittedDate: 'Nov 27, 2026',
    moderationStatus: 'Pending Moderation',
    affectedScope: 'Campus',
    keyIndicators: [
      'Upfront ID badge activation fee via personal UPI QR',
      'No corporate website or verifiable HR email address',
    ],
    recommendedPrecautions: [
      'Do not scan unknown QR codes or pay upfront onboarding fees.',
      'Confirm shortlisting directly through your campus placement portal.',
    ],
    isDemoData: true,
  },
  {
    id: 'SCR-418',
    ownerUserId: DEMO_STUDENT_2_ID,
    title: 'Instant student micro-loan app requesting contact-list export during sign-up',
    targetEntity: 'EduCash Express APK (Unverified Demo)',
    category: 'Predatory loan apps',
    description:
      'A link shared in a campus housing group led to a third-party download page for a ₹5,000 instant student loan app requiring contact list and storage permissions before showing interest terms.',
    evidenceSummary: 'No RBI-regulated NBFC or bank lending partner disclosed on landing page.',
    anonymous: false,
    reporterDisplayLabel: 'Verified Campus Student',
    submittedDate: 'Nov 27, 2026',
    moderationStatus: 'Under Review',
    affectedScope: 'National',
    keyIndicators: [
      'Side-loaded app distribution outside official Play Store',
      'Mandatory contact-list permission prompt before loan disclosure',
    ],
    recommendedPrecautions: [
      'Never install side-loaded lending APKs or grant contact permissions.',
      'Check RBI NBFC disclosures using InternShield Loan App Check.',
    ],
    isDemoData: true,
  },
];

const SEED_CAMPUS_ALERTS: CampusSafetyAlert[] = [
  {
    id: 'ALT-409',
    title: 'Look-alike offer letters requesting ₹2,500 training & laptop deposits',
    category: 'Fraudulent job offers',
    severity: 'high',
    date: 'Nov 26, 2026',
    scope: 'Campus',
    issuedBy: 'Placement Cell Advisory (Demo)',
    description:
      'Multiple final-year engineering students received PDF offer letters from newly registered "-careers-india.com" look-alike domains demanding ₹2,500 UPI deposits within 24 hours.',
    recommendedPrecautions: [
      'Do not pay any registration, laptop dispatch, or refundable verification fee.',
      'Check the sender email domain against the InternShield Verified Recruiter Directory.',
      'Forward suspicious campus drive emails to your Placement Cell Officer before replying.',
    ],
    isDemoData: true,
  },
  {
    id: 'ALT-406',
    title: 'Unregistered instant-loan APK circulating via student WhatsApp groups',
    category: 'Predatory loan apps',
    severity: 'critical',
    date: 'Nov 25, 2026',
    scope: 'National',
    issuedBy: 'InternShield National Safety Feed (Demo)',
    description:
      'Side-loaded Android APK files promising 5-minute student credit request phone contacts, call logs, and photo gallery permissions without disclosing an RBI-regulated NBFC lending partner.',
    recommendedPrecautions: [
      'Never install .apk files shared through WhatsApp, Telegram, or SMS links.',
      'Use InternShield Loan App Check to verify an app’s package ID before downloading.',
      'If targeted by recovery harassment, preserve screenshots and report via cybercrime.gov.in or 1930.',
    ],
    isDemoData: true,
  },
  {
    id: 'ALT-401',
    title: 'Verify off-campus recruiter email domains before sharing Aadhaar or PAN copies',
    category: 'Suspicious recruiters',
    severity: 'medium',
    date: 'Nov 23, 2026',
    scope: 'Campus',
    issuedBy: 'Placement Cell Advisory (Demo)',
    description:
      'Off-campus recruiters communicating exclusively via free Gmail accounts or Telegram handles have requested unmasked identity documents before conducting technical interviews.',
    recommendedPrecautions: [
      'Insist on written communication from an official corporate email domain.',
      'Never share bank OTPs, UPI PINs, or unmasked ID proofs during initial screening.',
      'Use InternShield Verify Opportunity to screen suspicious recruiter messages.',
    ],
    isDemoData: true,
  },
  {
    id: 'ALT-395',
    title: 'Prepaid task & "guaranteed placement" paid-training campaigns targeting freshers',
    category: 'Fake internships',
    severity: 'high',
    date: 'Nov 20, 2026',
    scope: 'National',
    issuedBy: 'InternShield National Safety Feed (Demo)',
    description:
      'Surge in listings advertising high-stipend remote internships that immediately require students to pay ₹3,000–₹7,500 for mandatory certification modules or prepaid task wallets.',
    recommendedPrecautions: [
      'Verify whether an opportunity is an employer-paid internship or a paid training course.',
      'Avoid "100% placement guarantee" promises that pressure same-day UPI transfers.',
    ],
    isDemoData: true,
  },
];

const SEED_SHARED_CASES: SharedCampusCase[] = [
  {
    caseId: 'CASE-204',
    reportId: 'RPT-2026-8419',
    title: 'Software Engineering Intern Offer Letter',
    entityName: 'ApexGlobal Cloud Solutions',
    riskCategory: 'high',
    riskScore: 84,
    sharedAt: 'Nov 26, 2026 · 10:21 AM',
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
    sharedAt: 'Nov 26, 2026 · 09:50 AM',
    followUpStatus: 'Pending Review',
    studentConsentRecorded: true,
  },
];

const SEED_RECRUITER_INQUIRIES: RecruiterVerificationInquiry[] = [
  {
    id: 'INQ-882',
    companyName: 'Kinetix Systems Pvt. Ltd.',
    checkType: 'Campus Drive Pre-Vetting',
    requesterScope: 'Institutional Placement Cell (Anonymized)',
    date: 'Nov 26, 2026',
    outcome: 'Matched Verified Record',
  },
  {
    id: 'INQ-879',
    companyName: 'Kinetix Systems Pvt. Ltd.',
    checkType: 'Offer Letter Domain Check',
    requesterScope: 'Student Offer Verification (Zero PII)',
    date: 'Nov 25, 2026',
    outcome: 'Matched Verified Record',
  },
  {
    id: 'INQ-874',
    companyName: 'Kinetix Systems Pvt. Ltd.',
    checkType: 'Job Posting Verification',
    requesterScope: 'Student Job Board Lookup (Zero PII)',
    date: 'Nov 23, 2026',
    outcome: 'Matched Verified Record',
  },
  {
    id: 'INQ-868',
    companyName: 'NovaGrid Robotics India',
    checkType: 'Campus Drive Pre-Vetting',
    requesterScope: 'Institutional Placement Cell (Anonymized)',
    date: 'Nov 26, 2026',
    outcome: 'Pending Recruiter Proof',
  },
];

const SEED_CAMPUS_VETTING: Record<string, CampusVettingDecision> = {
  'CMP-101': {
    companyId: 'CMP-101',
    status: 'Approved for Campus Drive',
    note: 'Verified corporate email domain and zero-fee hiring policy confirmed for Winter 2026 drive.',
    updatedAt: 'Nov 25, 2026',
    updatedBy: 'Dr. Rajesh Patel',
  },
  'CMP-102': {
    companyId: 'CMP-102',
    status: 'Approved for Campus Drive',
    note: 'Approved for FinTech product & analytics internship placement cycle.',
    updatedAt: 'Nov 24, 2026',
    updatedBy: 'Dr. Rajesh Patel',
  },
  'CMP-103': {
    companyId: 'CMP-103',
    status: 'Pending Review',
    note: 'Awaiting InternShield corporate registration verification completion.',
    updatedAt: 'Nov 26, 2026',
    updatedBy: 'Dr. Rajesh Patel',
  },
  'CMP-105': {
    companyId: 'CMP-105',
    status: 'Declined',
    note: 'Watchlist-flagged look-alike domain; campus advisory issued to students.',
    updatedAt: 'Nov 26, 2026',
    updatedBy: 'Dr. Rajesh Patel',
  },
};

const SEED_WATCHLIST: WatchlistEntry[] = [
  {
    id: 'WLT-104',
    entityOrDomain: 'apexglobal-careers-india.com',
    type: 'Domain',
    reason:
      'Human-moderated look-alike domain linked to confirmed ₹2,500 upfront UPI security deposit offer letters (Demo).',
    status: 'Active',
    addedBy: 'Kammila Pavan Kumar',
    addedDate: 'Nov 26, 2026',
    advisoryOnly: true,
  },
  {
    id: 'WLT-103',
    entityOrDomain: 'com.quickrupee.fastcash.in',
    type: 'App Package',
    reason:
      'Human-moderated unregistered lending APK requesting contacts & call logs without RBI NBFC disclosure (Demo).',
    status: 'Active',
    addedBy: 'Kammila Pavan Kumar',
    addedDate: 'Nov 25, 2026',
    advisoryOnly: true,
  },
  {
    id: 'WLT-102',
    entityOrDomain: '@hr_fasttrack_demo',
    type: 'Phone / Handle',
    reason:
      'Impersonation Telegram handle soliciting Aadhaar/PAN and bank OTPs prior to interviews (Demo).',
    status: 'Active',
    addedBy: 'Kammila Pavan Kumar',
    addedDate: 'Nov 19, 2026',
    advisoryOnly: true,
  },
];

const SEED_AI_GOVERNANCE: AiGovernanceConfig = {
  mediumMin: 35,
  highMin: 65,
  criticalMin: 85,
  weights: {
    feeRequest: 40,
    domainMismatch: 25,
    urgency: 15,
    appPermission: 35,
  },
  updatedAt: 'Nov 20, 2026',
  updatedBy: 'Kammila Pavan Kumar',
};

const SEED_RETENTION_CONFIG: DataRetentionConfig = {
  artifactRetentionDays: 30,
  auditLogRetentionDays: 365,
  autoPurgeEnabled: true,
  updatedAt: 'Nov 15, 2026',
  updatedBy: 'Kammila Pavan Kumar',
};

const SEED_ERASURE_REQUESTS: ErasureRequest[] = [
  {
    id: 'ERS-109',
    requesterLabel: 'Student Account #STU-2041 (Anonymized)',
    requesterRole: 'student',
    scope: 'Delete 2 uploaded offer letter PDFs and associated OCR extracts (DPDP Right to Erasure)',
    requestedDate: 'Nov 26, 2026',
    status: 'Pending Review',
  },
  {
    id: 'ERS-104',
    requesterLabel: 'Student Account #STU-1988 (Anonymized)',
    requesterRole: 'student',
    scope: 'Purge verification history older than 14 days',
    requestedDate: 'Nov 21, 2026',
    status: 'Completed',
  },
];

const SEED_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'AUD-9184',
    action: 'Recruiter Verification Approved (APP-301)',
    actor: 'Kammila Pavan Kumar',
    actorRole: 'administrator',
    target: 'Kinetix Systems Pvt. Ltd. (kinetixlabs.in)',
    timestamp: 'Nov 26, 2026 · 11:02 AM',
  },
  {
    id: 'AUD-9181',
    action: 'Community Report Moderated — Confirmed (SCR-412)',
    actor: 'Kammila Pavan Kumar',
    actorRole: 'administrator',
    target: 'ApexGlobal Cloud Solutions (Demo)',
    timestamp: 'Nov 26, 2026 · 10:35 AM',
  },
  {
    id: 'AUD-9178',
    action: 'Watchlist Entry Added (Human-Moderated Advisory)',
    actor: 'Kammila Pavan Kumar',
    actorRole: 'administrator',
    target: 'apexglobal-careers-india.com (WLT-104)',
    timestamp: 'Nov 26, 2026 · 10:32 AM',
  },
  {
    id: 'AUD-9172',
    action: 'Campus Safety Advisory Broadcasted (ALT-409)',
    actor: 'Dr. Rajesh Patel',
    actorRole: 'placement_officer',
    target: 'Marwadi University, Rajkot — All Final-Year Students',
    timestamp: 'Nov 26, 2026 · 09:44 AM',
  },
  {
    id: 'AUD-9165',
    action: 'DPDP Upload Retention Policy Confirmed (30 Days)',
    actor: 'Kammila Pavan Kumar',
    actorRole: 'administrator',
    target: 'Artifact Storage Policy',
    timestamp: 'Nov 15, 2026 · 04:12 PM',
  },
];

function buildRiskReportIndex(verifications: StudentVerificationItem[]): Record<string, RiskReport> {
  const index: Record<string, RiskReport> = {};
  for (const item of verifications) {
    index[item.id] = item.report;
    if (item.report?.id) {
      index[item.report.id] = item.report;
    }
  }
  return index;
}

function buildSeedDatabase(): CentralizedMockDatabase {
  const verifications = SEED_VERIFICATIONS.map((v) => ({ ...v }));
  return {
    users: SEED_USERS.map((u) => ({ ...u })),
    verifications,
    riskReports: buildRiskReportIndex(verifications),
    recruiterProfiles: SEED_RECRUITER_PROFILES.map((c) => ({ ...c, openings: [...c.openings] })),
    recruiterVerificationRequests: SEED_APPLICATIONS.map((a) => ({ ...a })),
    recruiterInquiries: SEED_RECRUITER_INQUIRIES.map((i) => ({ ...i })),
    communityScamReports: SEED_COMMUNITY_REPORTS.map((r) => ({ ...r })),
    campusAlerts: SEED_CAMPUS_ALERTS.map((a) => ({ ...a })),
    sharedCases: SEED_SHARED_CASES.map((s) => ({ ...s })),
    campusVettingDecisions: { ...SEED_CAMPUS_VETTING },
    watchlistEntries: SEED_WATCHLIST.map((w) => ({ ...w })),
    appeals: SEED_APPEALS.map((a) => ({ ...a })),
    auditLogs: SEED_AUDIT_LOGS.map((l) => ({ ...l })),
    aiGovernanceConfig: { ...SEED_AI_GOVERNANCE, weights: { ...SEED_AI_GOVERNANCE.weights } },
    retentionConfig: { ...SEED_RETENTION_CONFIG },
    erasureRequests: SEED_ERASURE_REQUESTS.map((e) => ({ ...e })),
  };
}

/**
 * Strips any sensitive fields before writing non-sensitive prototype state to localStorage.
 * Passwords, API keys, secrets, and raw uploaded documents are NEVER persisted.
 */
function sanitizeForLocalStorage(db: CentralizedMockDatabase): CentralizedMockDatabase {
  return {
    ...db,
    users: db.users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.status,
      institution: u.institution,
      organization: u.organization,
      department: u.department,
      language: u.language,
      initials: u.initials,
      isDemoAccount: u.isDemoAccount,
      createdAt: u.createdAt,
    })),
    verifications: db.verifications.map((v) => ({
      ...v,
      // Keep only short non-sensitive snippet and file metadata; never persist binary documents
      textExcerpt: v.textExcerpt ? v.textExcerpt.slice(0, 280) : undefined,
    })),
  };
}

type Listener = () => void;

class CentralizedMockDataService {
  private db: CentralizedMockDatabase;
  private listeners = new Set<Listener>();

  constructor() {
    this.purgeLegacySensitiveKeys();
    this.db = this.loadDatabase();
  }

  private purgeLegacySensitiveKeys(): void {
    try {
      for (const key of LEGACY_KEYS_TO_CLEAN) {
        localStorage.removeItem(key);
      }
    } catch {
      // Ignore restricted storage environments
    }
  }

  private loadDatabase(): CentralizedMockDatabase {
    const seed = buildSeedDatabase();
    try {
      const raw = localStorage.getItem(CENTRAL_STORE_KEY);
      if (!raw) {
        this.persist(seed);
        return seed;
      }
      const parsed = JSON.parse(raw) as Partial<CentralizedMockDatabase>;
      const users = Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : seed.users;
      // Ensure core 4 demo accounts always exist
      const mergedUsers = [...users];
      for (const sUser of seed.users) {
        if (!mergedUsers.some((u) => u.email.toLowerCase() === sUser.email.toLowerCase())) {
          mergedUsers.push(sUser);
        }
      }
      const verifications =
        Array.isArray(parsed.verifications) && parsed.verifications.length > 0
          ? parsed.verifications
          : seed.verifications;

      const hydrated: CentralizedMockDatabase = {
        users: mergedUsers,
        verifications,
        riskReports: buildRiskReportIndex(verifications),
        recruiterProfiles:
          Array.isArray(parsed.recruiterProfiles) && parsed.recruiterProfiles.length > 0
            ? parsed.recruiterProfiles
            : seed.recruiterProfiles,
        recruiterVerificationRequests: Array.isArray(parsed.recruiterVerificationRequests)
          ? parsed.recruiterVerificationRequests
          : seed.recruiterVerificationRequests,
        recruiterInquiries: Array.isArray(parsed.recruiterInquiries)
          ? parsed.recruiterInquiries
          : seed.recruiterInquiries,
        communityScamReports: Array.isArray(parsed.communityScamReports)
          ? parsed.communityScamReports
          : seed.communityScamReports,
        campusAlerts: Array.isArray(parsed.campusAlerts) ? parsed.campusAlerts : seed.campusAlerts,
        sharedCases: Array.isArray(parsed.sharedCases) ? parsed.sharedCases : seed.sharedCases,
        campusVettingDecisions:
          parsed.campusVettingDecisions && typeof parsed.campusVettingDecisions === 'object'
            ? parsed.campusVettingDecisions
            : seed.campusVettingDecisions,
        watchlistEntries: Array.isArray(parsed.watchlistEntries)
          ? parsed.watchlistEntries
          : seed.watchlistEntries,
        appeals: Array.isArray(parsed.appeals) ? parsed.appeals : seed.appeals,
        auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : seed.auditLogs,
        aiGovernanceConfig: parsed.aiGovernanceConfig ?? seed.aiGovernanceConfig,
        retentionConfig: parsed.retentionConfig ?? seed.retentionConfig,
        erasureRequests: Array.isArray(parsed.erasureRequests)
          ? parsed.erasureRequests
          : seed.erasureRequests,
      };
      return hydrated;
    } catch {
      return seed;
    }
  }

  private persist(nextDb: CentralizedMockDatabase): void {
    try {
      const sanitized = sanitizeForLocalStorage(nextDb);
      localStorage.setItem(CENTRAL_STORE_KEY, JSON.stringify(sanitized));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  private commit(mutator: (current: CentralizedMockDatabase) => CentralizedMockDatabase): void {
    const updated = mutator(this.db);
    this.db = {
      ...updated,
      riskReports: buildRiskReportIndex(updated.verifications),
    };
    this.persist(this.db);
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getSnapshot(): CentralizedMockDatabase {
    return this.db;
  }

  resetDemoData(): void {
    const fresh = buildSeedDatabase();
    this.db = fresh;
    this.persist(fresh);
    this.listeners.forEach((listener) => listener());
  }

  // ==================== USERS ====================
  getUsers(): User[] {
    return this.db.users;
  }

  findUserByEmail(email: string): User | undefined {
    const normalized = email.trim().toLowerCase();
    return this.db.users.find((u) => u.email.toLowerCase() === normalized);
  }

  upsertUser(newUser: User): User {
    this.commit((db) => {
      const exists = db.users.some((u) => u.id === newUser.id || u.email.toLowerCase() === newUser.email.toLowerCase());
      const users = exists
        ? db.users.map((u) =>
            u.id === newUser.id || u.email.toLowerCase() === newUser.email.toLowerCase() ? newUser : u
          )
        : [newUser, ...db.users];
      return { ...db, users };
    });
    return newUser;
  }

  // ==================== AUDIT LOGS ====================
  private makeAuditEntry(
    actor: User | null,
    action: string,
    target: string
  ): AuditLogEntry {
    return {
      id: `AUD-${Math.floor(9200 + Math.random() * 799)}`,
      action,
      actor: actor?.name ?? 'System Administrator',
      actorRole: actor?.role ?? 'administrator',
      target,
      timestamp: formatNowTimestamp(),
    };
  }

  appendAuditLog(actor: User | null, action: string, target: string): AuditLogEntry {
    const entry = this.makeAuditEntry(actor, action, target);
    this.commit((db) => ({
      ...db,
      auditLogs: [entry, ...db.auditLogs],
    }));
    return entry;
  }

  // ==================== STUDENT VERIFICATIONS & RISK REPORTS ====================
  saveStudentAnalysisResult(
    ownerUserId: string,
    input: VerificationSubmissionInput,
    result: AnalysisExecutionResult
  ): StudentVerificationItem {
    const now = new Date();
    const formattedDate = formatNowDate();

    // Respect administrator-configured advisory thresholds when score is present
    const cfg = this.db.aiGovernanceConfig;
    let adjustedCategory = result.riskCategory;
    if (result.riskScore !== null && result.riskCategory !== 'unable_to_determine') {
      adjustedCategory =
        result.riskScore >= cfg.criticalMin
          ? 'critical'
          : result.riskScore >= cfg.highMin
            ? 'high'
            : result.riskScore >= cfg.mediumMin
              ? 'medium'
              : 'low';
    }

    const savedReport: RiskReport = {
      ...result.report,
      ownerUserId,
      riskCategory: adjustedCategory ?? 'unable_to_determine',
    };

    const newItem: StudentVerificationItem = {
      id: result.verificationId,
      ownerUserId,
      title: input.title.trim(),
      entityName: input.entityName.trim(),
      type: input.type,
      submittedDate: formattedDate,
      submittedIso: now.toISOString(),
      status: result.status,
      riskScore: result.riskScore,
      riskCategory: adjustedCategory,
      feeRequested: input.feeRequestResponse === 'yes',
      requestedItems:
        input.requestedItems && input.requestedItems.length > 0 ? input.requestedItems : undefined,
      postingUrl: input.postingUrl,
      senderDetails: input.senderDetails,
      appStoreUrlOrPackage: input.appStoreUrlOrPackage,
      textExcerpt: input.textContent ? input.textContent.slice(0, 280) : undefined,
      uploadedFileName: input.uploadedFile?.name,
      uploadedFileSizeBytes: input.uploadedFile?.sizeBytes,
      failureReason: result.failureReason,
      isSimulated: result.isSimulated,
      report: savedReport,
    };

    this.commit((db) => {
      // Also record an anonymized inquiry if this verification references a directory company
      const normalizedEntity = normalizeCompanyName(input.entityName);
      const matchedCompany = db.recruiterProfiles.find(
        (c) => normalizeCompanyName(c.name) === normalizedEntity
      );
      const nextInquiries = matchedCompany
        ? [
            {
              id: `INQ-${Math.floor(890 + Math.random() * 100)}`,
              companyName: matchedCompany.name,
              checkType:
                input.type === 'job_posting'
                  ? ('Job Posting Verification' as const)
                  : ('Offer Letter Domain Check' as const),
              requesterScope: 'Student Verification Lookup (Zero PII)',
              date: formattedDate,
              outcome:
                matchedCompany.verificationStatus === 'verified'
                  ? ('Matched Verified Record' as const)
                  : matchedCompany.verificationStatus === 'pending'
                    ? ('Pending Recruiter Proof' as const)
                    : ('Advisory Only' as const),
            },
            ...db.recruiterInquiries,
          ]
        : db.recruiterInquiries;

      return {
        ...db,
        verifications: [newItem, ...db.verifications],
        recruiterInquiries: nextInquiries,
      };
    });

    return newItem;
  }

  submitReportFeedback(verificationId: string, feedback: ReportFeedbackEntry): void {
    this.commit((db) => ({
      ...db,
      verifications: db.verifications.map((v) =>
        v.id === verificationId ? { ...v, feedback } : v
      ),
    }));
  }

  markVerificationShared(verificationId: string): void {
    this.commit((db) => ({
      ...db,
      verifications: db.verifications.map((v) =>
        v.id === verificationId ? { ...v, sharedWithPlacementCell: true } : v
      ),
    }));
  }

  // ==================== RECRUITER PROFILES, APPLICATIONS & OPENINGS ====================
  getRecruiterCompany(targetUser: User): DirectoryCompany {
    const orgName = normalizeCompanyName(targetUser.organization ?? '');
    const emailDomain = (targetUser.email.split('@')[1] ?? '').toLowerCase();
    const matched = this.db.recruiterProfiles.find(
      (c) =>
        c.ownerUserId === targetUser.id ||
        (orgName && normalizeCompanyName(c.name) === orgName) ||
        (emailDomain && c.domain.toLowerCase() === emailDomain)
    );
    if (matched) return matched;

    const fallbackName = targetUser.organization?.trim() || `${targetUser.name}'s Organization`;
    return {
      id: `CMP-USER-${targetUser.id}`,
      ownerUserId: targetUser.id,
      name: fallbackName,
      monogram: deriveMonogram(fallbackName),
      industry: 'Technology & Campus Hiring',
      headquarters: 'Not yet specified',
      website: emailDomain ? `https://${emailDomain}` : 'https://example.org',
      domain: emailDomain || 'pending-domain.example',
      cin: 'Not Submitted',
      verificationStatus: targetUser.status === 'pending_verification' ? 'pending' : 'unverified',
      lastCheckedAt: formatNowDate(),
      summary:
        'Organization profile created via recruiter registration. Submit corporate registration proof to request InternShield verification.',
      verificationEvidence: [
        {
          label: 'Corporate Registration Proof',
          status: 'missing',
          detail: 'No CIN or incorporation document submitted yet.',
        },
        {
          label: 'Official Work Email Domain',
          status: 'pending',
          detail: `${targetUser.email} — awaiting documentary review.`,
        },
      ],
      openings: [],
      isDemoData: true,
    };
  }

  updateRecruiterCompanyProfile(
    actor: User | null,
    companyId: string,
    patch: {
      name: string;
      industry: string;
      cin: string;
      headquarters: string;
      website: string;
      domain: string;
      summary: string;
    }
  ): void {
    const nowLabel = formatNowDate();
    this.commit((db) => {
      const idx = db.recruiterProfiles.findIndex((c) => c.id === companyId);
      if (idx >= 0) {
        const updated = [...db.recruiterProfiles];
        updated[idx] = {
          ...updated[idx],
          name: patch.name.trim(),
          monogram: deriveMonogram(patch.name),
          industry: patch.industry.trim(),
          cin: patch.cin.trim() || 'Not Submitted',
          headquarters: patch.headquarters.trim(),
          website: patch.website.trim(),
          domain: patch.domain.trim(),
          summary: patch.summary.trim(),
          lastCheckedAt: nowLabel,
        };
        return { ...db, recruiterProfiles: updated };
      }

      const created: DirectoryCompany = {
        id: companyId,
        ownerUserId: actor?.id,
        name: patch.name.trim(),
        monogram: deriveMonogram(patch.name),
        industry: patch.industry.trim(),
        cin: patch.cin.trim() || 'Not Submitted',
        headquarters: patch.headquarters.trim(),
        website: patch.website.trim(),
        domain: patch.domain.trim(),
        summary: patch.summary.trim(),
        verificationStatus: 'unverified',
        lastCheckedAt: nowLabel,
        verificationEvidence: [
          {
            label: 'Corporate Registration Proof',
            status: 'missing',
            detail: 'Submit a verification application to initiate administrator review.',
          },
        ],
        openings: [],
        isDemoData: true,
      };
      return { ...db, recruiterProfiles: [created, ...db.recruiterProfiles] };
    });
  }

  publishRecruiterOpening(
    actor: User | null,
    companyId: string,
    opening: Omit<CompanyOpening, 'id'>
  ): CompanyOpening {
    const created: CompanyOpening = {
      ...opening,
      id: `OPN-${Math.floor(300 + Math.random() * 690)}`,
    };
    this.commit((db) => {
      const idx = db.recruiterProfiles.findIndex((c) => c.id === companyId);
      if (idx >= 0) {
        const updated = [...db.recruiterProfiles];
        updated[idx] = {
          ...updated[idx],
          openings: [created, ...updated[idx].openings],
        };
        return { ...db, recruiterProfiles: updated };
      }
      if (!actor) return db;
      const base = this.getRecruiterCompany(actor);
      return {
        ...db,
        recruiterProfiles: [{ ...base, openings: [created] }, ...db.recruiterProfiles],
      };
    });
    return created;
  }

  deleteRecruiterOpening(companyId: string, openingId: string): void {
    this.commit((db) => ({
      ...db,
      recruiterProfiles: db.recruiterProfiles.map((c) =>
        c.id === companyId
          ? { ...c, openings: c.openings.filter((o) => o.id !== openingId) }
          : c
      ),
    }));
  }

  submitRecruiterApplication(
    actor: User | null,
    input: SubmitRecruiterApplicationInput
  ): RecruiterVerificationApplication {
    const nowLabel = formatNowDate();
    const appId = `APP-${Math.floor(310 + Math.random() * 680)}`;
    const newApp: RecruiterVerificationApplication = {
      id: appId,
      companyName: input.companyName.trim(),
      industry: input.industry.trim(),
      cinOrRegistration: input.cinOrRegistration.trim(),
      headquarters: input.headquarters.trim(),
      officialWebsite: input.officialWebsite.trim(),
      workEmail: input.workEmail.trim(),
      supportingDocumentName: input.supportingDocument.name,
      supportingDocumentSizeBytes: input.supportingDocument.sizeBytes,
      notes: input.notes?.trim() || undefined,
      submittedDate: nowLabel,
      status: 'Under Review',
      submittedByUserId: actor?.id ?? 'usr-rec-001',
    };

    const domain = extractDomainFromWebsite(input.officialWebsite, input.workEmail);

    this.commit((db) => {
      const existingIdx = db.recruiterProfiles.findIndex(
        (c) =>
          (actor?.id && c.ownerUserId === actor.id) ||
          normalizeCompanyName(c.name) === normalizeCompanyName(input.companyName) ||
          c.domain.toLowerCase() === domain
      );

      let nextProfiles = [...db.recruiterProfiles];
      if (existingIdx >= 0) {
        const target = nextProfiles[existingIdx];
        if (target.verificationStatus !== 'verified') {
          nextProfiles[existingIdx] = {
            ...target,
            ownerUserId: actor?.id ?? target.ownerUserId,
            cin: input.cinOrRegistration.trim(),
            website: input.officialWebsite.trim(),
            domain,
            verificationStatus: 'pending',
            lastCheckedAt: nowLabel,
          };
        }
      } else {
        const newCompany: DirectoryCompany = {
          id: `CMP-${Math.floor(200 + Math.random() * 790)}`,
          ownerUserId: actor?.id,
          name: `${input.companyName.trim()} (Demo)`,
          monogram: deriveMonogram(input.companyName),
          industry: input.industry.trim(),
          headquarters: `${input.headquarters.trim()} (Demo)`,
          website: input.officialWebsite.trim(),
          domain,
          cin: input.cinOrRegistration.trim(),
          verificationStatus: 'pending',
          lastCheckedAt: nowLabel,
          summary:
            'Demonstration recruiter verification application submitted. Supporting corporate proof is queued for administrator review.',
          verificationEvidence: [
            {
              label: 'Corporate Registration Proof',
              status: 'pending',
              detail: `${input.supportingDocument.name} uploaded — awaiting administrator verification.`,
            },
            {
              label: 'Official Work Email & Website',
              status: 'pending',
              detail: `${input.workEmail.trim()} · ${domain}`,
            },
          ],
          openings: [],
          isDemoData: true,
        };
        nextProfiles = [newCompany, ...nextProfiles];
      }

      return {
        ...db,
        recruiterVerificationRequests: [newApp, ...db.recruiterVerificationRequests],
        recruiterProfiles: nextProfiles,
      };
    });

    return newApp;
  }

  decideRecruiterApplication(
    actor: User | null,
    appId: string,
    decision: 'Approved' | 'Additional Proof Requested' | 'Rejected',
    reviewerNote?: string
  ): void {
    const targetApp = this.db.recruiterVerificationRequests.find((a) => a.id === appId);
    if (!targetApp) return;

    const nowLabel = formatNowDate();
    const appDomain = extractDomainFromWebsite(targetApp.officialWebsite, targetApp.workEmail);
    const nextStatus: CompanyVerificationStatus =
      decision === 'Approved'
        ? 'verified'
        : decision === 'Additional Proof Requested'
          ? 'pending'
          : 'unverified';

    this.commit((db) => {
      const nextRequests = db.recruiterVerificationRequests.map((a) =>
        a.id === appId
          ? { ...a, status: decision, reviewerNote: reviewerNote?.trim() || a.reviewerNote }
          : a
      );

      let matchedAnyProfile = false;
      let nextProfiles = db.recruiterProfiles.map((c) => {
        const matches =
          c.ownerUserId === targetApp.submittedByUserId ||
          normalizeCompanyName(c.name) === normalizeCompanyName(targetApp.companyName) ||
          c.domain.toLowerCase() === appDomain;
        if (!matches) return c;
        matchedAnyProfile = true;
        return {
          ...c,
          verificationStatus: nextStatus,
          verifiedUntil: decision === 'Approved' ? 'Nov 2027' : undefined,
          lastCheckedAt: nowLabel,
          verificationEvidence: c.verificationEvidence.map((ev) =>
            decision === 'Approved' ? { ...ev, status: 'verified' as const } : ev
          ),
        };
      });

      // If somehow no directory record existed yet, create it cleanly so directory + recruiter portal stay 100% synced
      if (!matchedAnyProfile) {
        const created: DirectoryCompany = {
          id: `CMP-${Math.floor(200 + Math.random() * 790)}`,
          ownerUserId: targetApp.submittedByUserId,
          name: targetApp.companyName,
          monogram: deriveMonogram(targetApp.companyName),
          industry: targetApp.industry,
          headquarters: targetApp.headquarters,
          website: targetApp.officialWebsite,
          domain: appDomain,
          cin: targetApp.cinOrRegistration,
          verificationStatus: nextStatus,
          verifiedUntil: decision === 'Approved' ? 'Nov 2027' : undefined,
          lastCheckedAt: nowLabel,
          summary: 'Demonstration organization verified through InternShield administrator review.',
          verificationEvidence: [
            {
              label: 'Corporate Registration Proof',
              status: decision === 'Approved' ? 'verified' : 'pending',
              detail: `${targetApp.supportingDocumentName} reviewed by administrator.`,
            },
          ],
          openings: [],
          isDemoData: true,
        };
        nextProfiles = [created, ...nextProfiles];
      }

      // Also update the recruiter's user status to active when approved
      const nextUsers =
        decision === 'Approved'
          ? db.users.map((u) =>
              u.id === targetApp.submittedByUserId ||
              u.email.toLowerCase() === targetApp.workEmail.toLowerCase()
                ? { ...u, status: 'active' as const }
                : u
            )
          : db.users;

      const auditEntry = this.makeAuditEntry(
        actor,
        `Recruiter Application ${decision} (${appId})`,
        `${targetApp.companyName} (${targetApp.workEmail})`
      );

      return {
        ...db,
        users: nextUsers,
        recruiterVerificationRequests: nextRequests,
        recruiterProfiles: nextProfiles,
        auditLogs: [auditEntry, ...db.auditLogs],
      };
    });
  }

  // ==================== APPEALS & WATCHLIST ====================
  submitWatchlistAppeal(actor: User | null, input: SubmitWatchlistAppealInput): WatchlistAppeal {
    const newAppeal: WatchlistAppeal = {
      id: `APL-${Math.floor(220 + Math.random() * 770)}`,
      companyId: input.companyId,
      organizationName: input.organizationName.trim(),
      officialDomain: input.officialDomain.trim(),
      contactEmail: input.contactEmail.trim(),
      reason: input.reason.trim(),
      correctiveDetails: input.correctiveDetails.trim(),
      supportingDocumentName: input.supportingDocument?.name,
      supportingDocumentSizeBytes: input.supportingDocument?.sizeBytes,
      submittedDate: formatNowDate(),
      status: 'Under Admin Review',
      submittedByUserId: actor?.id ?? 'usr-rec-001',
    };
    this.commit((db) => ({
      ...db,
      appeals: [newAppeal, ...db.appeals],
    }));
    return newAppeal;
  }

  decideWatchlistAppeal(
    actor: User | null,
    appealId: string,
    decision: 'Resolved — Reinstated' | 'Upheld',
    reviewerNote?: string
  ): void {
    const targetAppeal = this.db.appeals.find((a) => a.id === appealId);
    if (!targetAppeal) return;

    this.commit((db) => {
      const nextAppeals = db.appeals.map((a) =>
        a.id === appealId
          ? {
              ...a,
              status: decision,
              correctiveDetails: reviewerNote
                ? `${a.correctiveDetails}\n\nAdmin Review Note: ${reviewerNote}`
                : a.correctiveDetails,
            }
          : a
      );

      const nextProfiles =
        decision === 'Resolved — Reinstated'
          ? db.recruiterProfiles.map((c) =>
              c.id === targetAppeal.companyId ||
              c.domain.toLowerCase() === targetAppeal.officialDomain.toLowerCase()
                ? {
                    ...c,
                    verificationStatus: 'unverified' as CompanyVerificationStatus,
                    lastCheckedAt: formatNowDate(),
                  }
                : c
            )
          : db.recruiterProfiles;

      const nextWatchlist =
        decision === 'Resolved — Reinstated'
          ? db.watchlistEntries.map((w) =>
              w.entityOrDomain.toLowerCase() === targetAppeal.officialDomain.toLowerCase()
                ? { ...w, status: 'Removed' as const }
                : w
            )
          : db.watchlistEntries;

      const auditEntry = this.makeAuditEntry(
        actor,
        `Watchlist Appeal ${decision} (${appealId})`,
        `${targetAppeal.organizationName} (${targetAppeal.officialDomain})`
      );

      return {
        ...db,
        appeals: nextAppeals,
        recruiterProfiles: nextProfiles,
        watchlistEntries: nextWatchlist,
        auditLogs: [auditEntry, ...db.auditLogs],
      };
    });
  }

  addWatchlistEntry(
    actor: User | null,
    input: { entityOrDomain: string; type: WatchlistEntry['type']; reason: string }
  ): WatchlistEntry {
    const created: WatchlistEntry = {
      id: `WLT-${Math.floor(110 + Math.random() * 880)}`,
      entityOrDomain: input.entityOrDomain.trim(),
      type: input.type,
      reason: input.reason.trim(),
      status: 'Active',
      addedBy: actor?.name ?? 'Administrator',
      addedDate: formatNowDate(),
      advisoryOnly: true,
    };
    this.commit((db) => ({
      ...db,
      watchlistEntries: [created, ...db.watchlistEntries],
      auditLogs: [
        this.makeAuditEntry(
          actor,
          `Watchlist Advisory Entry Added (${created.id})`,
          `${created.entityOrDomain} [${created.type}]`
        ),
        ...db.auditLogs,
      ],
    }));
    return created;
  }

  removeWatchlistEntry(actor: User | null, entryId: string): void {
    const target = this.db.watchlistEntries.find((w) => w.id === entryId);
    if (!target) return;
    this.commit((db) => ({
      ...db,
      watchlistEntries: db.watchlistEntries.map((w) =>
        w.id === entryId ? { ...w, status: 'Removed' as const } : w
      ),
      auditLogs: [
        this.makeAuditEntry(actor, `Watchlist Entry Removed (${entryId})`, target.entityOrDomain),
        ...db.auditLogs,
      ],
    }));
  }

  // ==================== COMMUNITY SCAM REPORTS ====================
  submitCommunityReport(actor: User | null, input: SubmitCommunityReportInput): CommunityScamReport {
    const newReport: CommunityScamReport = {
      id: `SCR-${Math.floor(430 + Math.random() * 560)}`,
      ownerUserId: actor?.id ?? DEMO_STUDENT_ID,
      title: input.title.trim(),
      targetEntity: input.targetEntity.trim(),
      category: input.category,
      description: input.description.trim(),
      evidenceSummary: input.evidenceSummary?.trim() || undefined,
      evidenceFileName: input.supportingFile?.name,
      evidenceFileSizeBytes: input.supportingFile?.sizeBytes,
      anonymous: input.anonymous,
      reporterDisplayLabel: input.anonymous
        ? 'Anonymous Student Reporter'
        : 'Verified Campus Student',
      submittedDate: formatNowDate(),
      moderationStatus: 'Pending Moderation',
      affectedScope: 'Campus',
      keyIndicators: [
        `Submitted under category: ${input.category}`,
        'Queued for administrator moderation before public community confirmation',
      ],
      recommendedPrecautions: [
        'Do not pay upfront fees or share OTPs/documents with the reported entity.',
        'If financial loss occurred, report directly to cybercrime.gov.in or Helpline 1930.',
      ],
      isDemoData: false,
    };
    this.commit((db) => ({
      ...db,
      communityScamReports: [newReport, ...db.communityScamReports],
    }));
    return newReport;
  }

  moderateCommunityReport(actor: User | null, reportId: string, status: ModerationStatus): void {
    const target = this.db.communityScamReports.find((r) => r.id === reportId);
    if (!target) return;
    this.commit((db) => ({
      ...db,
      communityScamReports: db.communityScamReports.map((r) =>
        r.id === reportId ? { ...r, moderationStatus: status } : r
      ),
      auditLogs: [
        this.makeAuditEntry(
          actor,
          `Community Report Moderated — ${status} (${reportId})`,
          target.targetEntity
        ),
        ...db.auditLogs,
      ],
    }));
  }

  // ==================== CAMPUS ALERTS, VETTING & SHARED CASES ====================
  createCampusAlert(actor: User | null, input: CreateCampusAlertInput): CampusSafetyAlert {
    const newAlert: CampusSafetyAlert = {
      id: `ALT-${Math.floor(420 + Math.random() * 570)}`,
      title: input.title.trim(),
      category: input.category,
      severity: input.severity,
      date: formatNowDate(),
      scope: input.scope,
      issuedBy:
        actor?.role === 'placement_officer'
          ? `${actor.institution ?? 'Placement Cell'} Advisory`
          : 'InternShield Trust & Safety Advisory',
      description: input.description.trim(),
      recommendedPrecautions: input.recommendedPrecautions.filter((p) => p.trim().length > 0),
      isDemoData: true,
    };
    this.commit((db) => ({
      ...db,
      campusAlerts: [newAlert, ...db.campusAlerts],
      auditLogs: [
        this.makeAuditEntry(actor, `Campus Advisory Published (${newAlert.id})`, newAlert.title),
        ...db.auditLogs,
      ],
    }));
    return newAlert;
  }

  deleteCampusAlert(actor: User | null, alertId: string): void {
    const target = this.db.campusAlerts.find((a) => a.id === alertId);
    if (!target) return;
    this.commit((db) => ({
      ...db,
      campusAlerts: db.campusAlerts.filter((a) => a.id !== alertId),
      auditLogs: [
        this.makeAuditEntry(actor, `Campus Advisory Archived (${alertId})`, target.title),
        ...db.auditLogs,
      ],
    }));
  }

  setCampusVettingDecision(
    actor: User | null,
    companyId: string,
    status: CampusVettingDecision['status'],
    note?: string
  ): void {
    const company = this.db.recruiterProfiles.find((c) => c.id === companyId);
    const record: CampusVettingDecision = {
      companyId,
      status,
      note: note?.trim() || undefined,
      updatedAt: formatNowDate(),
      updatedBy: actor?.name ?? 'Placement Cell Officer',
    };
    this.commit((db) => ({
      ...db,
      campusVettingDecisions: { ...db.campusVettingDecisions, [companyId]: record },
      auditLogs: company
        ? [
            this.makeAuditEntry(actor, `Campus Recruiter Vetting — ${status}`, company.name),
            ...db.auditLogs,
          ]
        : db.auditLogs,
    }));
  }

  addExplicitlySharedCase(payload: {
    reportId: string;
    title: string;
    entityName: string;
    riskCategory: RiskCategory;
    riskScore: number | null;
  }): void {
    this.commit((db) => {
      if (db.sharedCases.some((c) => c.reportId === payload.reportId)) {
        return db;
      }
      const newCase: SharedCampusCase = {
        caseId: `CASE-${Math.floor(210 + Math.random() * 780)}`,
        reportId: payload.reportId,
        title: payload.title,
        entityName: payload.entityName,
        riskCategory: payload.riskCategory,
        riskScore: payload.riskScore,
        sharedAt: `${formatNowDate()} · Explicit student consent`,
        followUpStatus: 'Pending Review',
        studentConsentRecorded: true,
      };
      return { ...db, sharedCases: [newCase, ...db.sharedCases] };
    });
  }

  updateSharedCaseStatus(caseId: string, status: SharedCampusCase['followUpStatus']): void {
    this.commit((db) => ({
      ...db,
      sharedCases: db.sharedCases.map((c) =>
        c.caseId === caseId ? { ...c, followUpStatus: status } : c
      ),
    }));
  }

  // ==================== ANONYMIZED CAMPUS ANALYTICS (PLACEMENT CELL) ====================
  /**
   * Computes strictly anonymized campus-level aggregates from the exact same underlying
   * verification & community report records. Never returns student IDs, names, emails, or files.
   */
  getAnonymizedCampusAnalytics(): AnonymizedCampusAnalytics {
    const verifications = this.db.verifications;
    const reports = this.db.communityScamReports;

    const counts: Record<'low' | 'medium' | 'high' | 'critical', number> = {
      low: 0,
      medium: 0,
      high: 0,
      critical: 0,
    };

    const typeCounts: Record<VerificationType, number> = {
      offer_letter: 0,
      job_posting: 0,
      recruiter_message: 0,
      loan_app: 0,
    };

    for (const item of verifications) {
      typeCounts[item.type] += 1;
      if (
        item.riskCategory === 'low' ||
        item.riskCategory === 'medium' ||
        item.riskCategory === 'high' ||
        item.riskCategory === 'critical'
      ) {
        counts[item.riskCategory] += 1;
      }
    }

    const catMap = new Map<string, number>([
      ['Fraudulent job offers', 0],
      ['Fake internships', 0],
      ['Predatory loan apps', 0],
      ['Suspicious recruiters', 0],
      ['Other employment-related scams', 0],
    ]);

    for (const rep of reports) {
      catMap.set(rep.category, (catMap.get(rep.category) ?? 0) + 1);
    }

    return {
      totalVerifications: verifications.length,
      highAndCriticalCount: counts.high + counts.critical,
      riskDistribution: [
        { label: 'Low', category: 'low', count: counts.low, fill: '#059669' },
        { label: 'Medium', category: 'medium', count: counts.medium, fill: '#D97706' },
        { label: 'High', category: 'high', count: counts.high, fill: '#DC2626' },
        { label: 'Critical', category: 'critical', count: counts.critical, fill: '#7F1D1D' },
      ],
      scamCategoryTrends: Array.from(catMap.entries()).map(([category, count]) => ({
        category,
        count,
      })),
      typeBreakdown: [
        { typeLabel: 'Offer Letters', count: typeCounts.offer_letter },
        { typeLabel: 'Job Postings', count: typeCounts.job_posting },
        { typeLabel: 'Recruiter Messages', count: typeCounts.recruiter_message },
        { typeLabel: 'Loan / Finance Apps', count: typeCounts.loan_app },
      ],
      totalCommunityReports: reports.length,
      confirmedCommunityReportsCount: reports.filter((r) => r.moderationStatus === 'Confirmed')
        .length,
    };
  }

  // ==================== ADMIN USER & GOVERNANCE ACTIONS ====================
  updateManagedUserStatus(actor: User | null, userId: string, status: User['status']): void {
    const target = this.db.users.find((u) => u.id === userId);
    if (!target) return;
    this.commit((db) => ({
      ...db,
      users: db.users.map((u) => (u.id === userId ? { ...u, status } : u)),
      auditLogs: [
        this.makeAuditEntry(
          actor,
          `User Account Status Changed to ${status}`,
          `${target.name} (${target.email})`
        ),
        ...db.auditLogs,
      ],
    }));
  }

  updateManagedUserRole(actor: User | null, userId: string, role: UserRole): void {
    const target = this.db.users.find((u) => u.id === userId);
    if (!target) return;
    this.commit((db) => ({
      ...db,
      users: db.users.map((u) => (u.id === userId ? { ...u, role } : u)),
      auditLogs: [
        this.makeAuditEntry(
          actor,
          `User Role Updated to ${role}`,
          `${target.name} (${target.email})`
        ),
        ...db.auditLogs,
      ],
    }));
  }

  onboardManagedUser(
    actor: User | null,
    input: {
      name: string;
      email: string;
      role: UserRole;
      institutionOrOrg: string;
      department?: string;
    }
  ): User {
    const created: User = {
      id: `usr-${input.role.slice(0, 3)}-${Math.floor(200 + Math.random() * 790)}`,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      role: input.role,
      status: input.role === 'recruiter' ? 'pending_verification' : 'active',
      institution:
        input.role === 'student' || input.role === 'placement_officer'
          ? input.institutionOrOrg.trim()
          : undefined,
      organization:
        input.role === 'recruiter' || input.role === 'administrator'
          ? input.institutionOrOrg.trim()
          : undefined,
      department: input.department?.trim() || undefined,
      language: 'en',
      initials: deriveMonogram(input.name),
      isDemoAccount: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    this.commit((db) => ({
      ...db,
      users: [created, ...db.users],
      auditLogs: [
        this.makeAuditEntry(
          actor,
          `Account Onboarded (${created.role})`,
          `${created.name} (${created.email})`
        ),
        ...db.auditLogs,
      ],
    }));
    return created;
  }

  updateAiGovernanceConfig(
    actor: User | null,
    nextCfg: Omit<AiGovernanceConfig, 'updatedAt' | 'updatedBy'>
  ): void {
    const saved: AiGovernanceConfig = {
      ...nextCfg,
      updatedAt: formatNowDate(),
      updatedBy: actor?.name ?? 'Administrator',
    };
    this.commit((db) => ({
      ...db,
      aiGovernanceConfig: saved,
      auditLogs: [
        this.makeAuditEntry(
          actor,
          'Advisory Risk Thresholds Updated',
          `Medium >= ${saved.mediumMin}, High >= ${saved.highMin}, Critical >= ${saved.criticalMin}`
        ),
        ...db.auditLogs,
      ],
    }));
  }

  updateRetentionConfig(
    actor: User | null,
    nextCfg: Omit<DataRetentionConfig, 'updatedAt' | 'updatedBy'>
  ): void {
    const saved: DataRetentionConfig = {
      ...nextCfg,
      updatedAt: formatNowDate(),
      updatedBy: actor?.name ?? 'Administrator',
    };
    this.commit((db) => ({
      ...db,
      retentionConfig: saved,
      auditLogs: [
        this.makeAuditEntry(
          actor,
          'Data Retention Policy Updated',
          `Uploads: ${saved.artifactRetentionDays}d · Audit Logs: ${saved.auditLogRetentionDays}d · Auto-purge: ${saved.autoPurgeEnabled ? 'On' : 'Off'}`
        ),
        ...db.auditLogs,
      ],
    }));
  }

  processErasureRequest(actor: User | null, id: string, status: ErasureRequest['status']): void {
    const target = this.db.erasureRequests.find((e) => e.id === id);
    if (!target) return;
    this.commit((db) => ({
      ...db,
      erasureRequests: db.erasureRequests.map((e) => (e.id === id ? { ...e, status } : e)),
      auditLogs: [
        this.makeAuditEntry(
          actor,
          `DPDP Erasure Request ${status} (${id})`,
          target.requesterLabel
        ),
        ...db.auditLogs,
      ],
    }));
  }
}

export const mockDataService = new CentralizedMockDataService();
