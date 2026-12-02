import type {
  AuditLogEntry,
  CampusAlert,
  CompanyRecord,
  RiskReport,
  VerificationRequest,
} from '../types/domain';

/**
 * Realistic SRS-aligned risk report scenarios used in the landing page interactive preview
 * and the Stage 1 application shell. Real asynchronous verification & persistence
 * will replace these fixtures in the detection-engine implementation stage.
 */
export const HERO_REPORT_PREVIEWS: Record<'offer' | 'loan' | 'email', RiskReport> = {
  offer: {
    id: 'RPT-2026-8419',
    requestId: 'REQ-8419',
    title: 'Software Engineering Intern Offer Letter',
    entityName: 'ApexGlobal Cloud Solutions',
    submissionType: 'offer_letter',
    submittedAt: 'Analyzed in 4.2s',
    riskScore: 84,
    riskCategory: 'high',
    confidence: 0.93,
    modelVersion: 'IS-NLP-1.2',
    summary:
      'Multiple high-risk indicators detected: upfront onboarding fee clause, newly registered look-alike domain, and missing corporate registration details.',
    indicators: [
      {
        id: 'ind-1',
        label: 'Upfront security & training fee requested',
        category: 'fee_request',
        severity: 'high',
        evidence: '"Pay ₹2,500 refundable verification deposit within 24 hours via UPI to confirm your seat."',
        explanation: 'Legitimate employers do not require interns to pay registration, laptop, or training deposits.',
      },
      {
        id: 'ind-2',
        label: 'Look-alike sender domain registered 11 days ago',
        category: 'domain_mismatch',
        severity: 'high',
        evidence: 'hr@apexglobal-careers-india.com · WHOIS age: 11 days · SPF/DKIM failed',
        explanation: 'Newly created domains impersonating established firms are a primary indicator of offer fraud.',
      },
      {
        id: 'ind-3',
        label: 'Missing CIN and unverified signatory block',
        category: 'document_anomaly',
        severity: 'medium',
        evidence: 'OCR check found no Corporate Identification Number or registered office address.',
        explanation: 'Authentic Indian corporate offer letters typically include verifiable registered entity details.',
      },
    ],
    verificationChecks: [
      { check: 'Domain Age & DNS Auth', outcome: 'fail', detail: '11 days old · SPF missing' },
      { check: 'Company Registry (CIN)', outcome: 'fail', detail: 'No matching active entity' },
      { check: 'Fee & Urgency NLP Scan', outcome: 'fail', detail: '2 high-risk clauses flagged' },
      { check: 'Watchlist Similarity', outcome: 'warning', detail: 'Matches 3 prior campus reports' },
    ],
    recommendedActions: [
      'Do not transfer any deposit, registration fee, or share Aadhaar/PAN copies.',
      'Verify the role directly through the official company careers portal.',
      'Share this report with your Placement Cell to alert other students.',
    ],
  },
  loan: {
    id: 'RPT-2026-8424',
    requestId: 'REQ-8424',
    title: 'QuickRupee Instant Student Cash',
    entityName: 'com.quickrupee.fastcash.in',
    submissionType: 'loan_app',
    submittedAt: 'Analyzed in 3.8s',
    riskScore: 91,
    riskCategory: 'critical',
    confidence: 0.96,
    modelVersion: 'IS-APP-1.1',
    summary:
      'Critical risk indicators found: invasive contacts and photo-gallery permissions combined with no verifiable RBI-registered NBFC lending partner.',
    indicators: [
      {
        id: 'ind-l1',
        label: 'Invasive contact list & gallery access requested',
        category: 'app_permission',
        severity: 'critical',
        evidence: 'READ_CONTACTS, READ_CALL_LOG, READ_MEDIA_IMAGES requested in manifest metadata',
        explanation: 'RBI digital lending guidelines prohibit lending apps from accessing phone contacts and media galleries.',
      },
      {
        id: 'ind-l2',
        label: 'Unregistered lender / missing NBFC disclosure',
        category: 'registry_status',
        severity: 'high',
        evidence: 'Developer listing omits an RBI-regulated NBFC or banking partner name.',
        explanation: 'Compliant digital lending apps must clearly disclose their regulated lending entity.',
      },
    ],
    verificationChecks: [
      { check: 'Static Permission Audit', outcome: 'fail', detail: 'Contacts, Call Log, Gallery' },
      { check: 'RBI Digital Lending Check', outcome: 'fail', detail: 'No regulated NBFC disclosed' },
      { check: 'Developer Provenance', outcome: 'warning', detail: 'Personal Gmail developer account' },
      { check: 'Community Complaints', outcome: 'fail', detail: '14 harassment patterns reported' },
    ],
    recommendedActions: [
      'Do not install this application or grant contacts, storage, or SMS permissions.',
      'If you have experienced recovery harassment, review the Cybercrime Reporting Guide (1930).',
    ],
  },
  email: {
    id: 'RPT-2026-8402',
    requestId: 'REQ-8402',
    title: 'Summer Backend Intern — Interview Invite',
    entityName: 'Kinetix Systems Pvt. Ltd.',
    submissionType: 'recruiter_message',
    submittedAt: 'Analyzed in 2.1s',
    riskScore: 12,
    riskCategory: 'low',
    confidence: 0.94,
    modelVersion: 'IS-NLP-1.2',
    summary:
      'No common recruitment-scam indicators detected. Sender domain passes email authentication and matches a verified recruiter in the InternShield registry.',
    indicators: [
      {
        id: 'ind-e1',
        label: 'Verified organization domain & active registry record',
        category: 'registry_status',
        severity: 'low',
        evidence: 'university@kinetixlabs.in · Domain age: 6.4 years · SPF & DKIM passed',
        explanation: 'Sender matches the official domain on file in InternShield’s verified recruiter registry.',
      },
      {
        id: 'ind-e2',
        label: 'No fee demands or off-platform pressure detected',
        category: 'fee_request',
        severity: 'low',
        evidence: 'Standard technical interview schedule via official calendar link.',
        explanation: 'Message language aligns with standard campus recruitment practices.',
      },
    ],
    verificationChecks: [
      { check: 'Domain Age & DNS Auth', outcome: 'pass', detail: '6.4 yrs · SPF/DKIM valid' },
      { check: 'Verified Recruiter Registry', outcome: 'pass', detail: 'Verified through Dec 2026' },
      { check: 'Fee & Urgency NLP Scan', outcome: 'pass', detail: 'No scam indicators found' },
      { check: 'Watchlist Similarity', outcome: 'pass', detail: 'No adverse records' },
    ],
    recommendedActions: [
      'Still confirm the interview slot via your Placement Cell or official careers page.',
      'Never share bank OTPs or pay any fee during subsequent interview rounds.',
    ],
  },
};

export const RECENT_VERIFICATION_REQUESTS: VerificationRequest[] = [
  {
    id: 'REQ-8419',
    title: 'Software Engineering Intern Offer Letter',
    entityName: 'ApexGlobal Cloud Solutions',
    type: 'offer_letter',
    status: 'completed',
    submittedAt: 'Today, 10:14 AM',
    riskScore: 84,
    riskCategory: 'high',
    feeRequested: true,
  },
  {
    id: 'REQ-8424',
    title: 'QuickRupee Instant Student Cash',
    entityName: 'com.quickrupee.fastcash.in',
    type: 'loan_app',
    status: 'completed',
    submittedAt: 'Today, 09:42 AM',
    riskScore: 91,
    riskCategory: 'critical',
    feeRequested: false,
  },
  {
    id: 'REQ-8402',
    title: 'Summer Backend Intern — Interview Invite',
    entityName: 'Kinetix Systems Pvt. Ltd.',
    type: 'recruiter_message',
    status: 'completed',
    submittedAt: 'Yesterday, 05:18 PM',
    riskScore: 12,
    riskCategory: 'low',
    feeRequested: false,
  },
  {
    id: 'REQ-8395',
    title: 'Remote Data Analyst Stipend Listing',
    entityName: 'BrightPath Analytics Hub',
    type: 'job_posting',
    status: 'completed',
    submittedAt: 'Nov 24, 02:30 PM',
    riskScore: 54,
    riskCategory: 'medium',
    feeRequested: false,
  },
  {
    id: 'REQ-8388',
    title: 'Campus Ambassador Stipend Message',
    entityName: 'Unknown Telegram Handle',
    type: 'recruiter_message',
    status: 'completed',
    submittedAt: 'Nov 23, 11:05 AM',
    riskScore: null,
    riskCategory: 'unable_to_determine',
    feeRequested: false,
  },
];

export const VERIFIED_COMPANIES: CompanyRecord[] = [
  {
    id: 'CMP-101',
    name: 'Kinetix Systems Pvt. Ltd.',
    cin: 'U72900GJ2019PTC108421',
    domain: 'kinetixlabs.in',
    verificationStatus: 'verified',
    verifiedUntil: 'Dec 2026',
    openingsCount: 6,
    lastCheckedAt: 'Nov 26, 2026',
  },
  {
    id: 'CMP-102',
    name: 'Veridian FinTech Technologies',
    cin: 'U67190MH2018PTC314902',
    domain: 'veridianfin.in',
    verificationStatus: 'verified',
    verifiedUntil: 'Mar 2027',
    openingsCount: 4,
    lastCheckedAt: 'Nov 25, 2026',
  },
  {
    id: 'CMP-103',
    name: 'NovaGrid Robotics India',
    cin: 'U29309KA2021PTC152088',
    domain: 'novagrid.co.in',
    verificationStatus: 'pending',
    openingsCount: 0,
    lastCheckedAt: 'Nov 26, 2026',
  },
  {
    id: 'CMP-104',
    name: 'ApexGlobal Cloud Solutions',
    cin: 'Not Registered',
    domain: 'apexglobal-careers-india.com',
    verificationStatus: 'flagged',
    openingsCount: 0,
    lastCheckedAt: 'Nov 26, 2026',
  },
];

export const CAMPUS_ALERTS: CampusAlert[] = [
  {
    id: 'ALT-409',
    title: 'Look-alike offer letters requesting ₹2,500 training deposits',
    category: 'Fee Scam',
    scope: 'Campus',
    publishedAt: '2 hours ago',
    summary:
      'Multiple final-year engineering students received PDF offer letters from newly registered "-careers-india.com" domains requesting UPI deposits.',
    severity: 'high',
  },
  {
    id: 'ALT-406',
    title: 'Unregistered instant-loan APK circulating via WhatsApp groups',
    category: 'Predatory Loan App',
    scope: 'National',
    publishedAt: 'Yesterday',
    summary:
      'Side-loaded Android apps promising 5-minute student credit request contacts and gallery access without disclosing an RBI-regulated NBFC.',
    severity: 'critical',
  },
  {
    id: 'ALT-401',
    title: 'Reminder: Verify off-campus recruiter domains before sharing ID proofs',
    category: 'Impersonation',
    scope: 'Campus',
    publishedAt: 'Nov 23, 2026',
    summary:
      'Placement Cell recommends checking recruiter email headers and company CIN numbers before uploading Aadhaar or PAN documents.',
    severity: 'medium',
  },
];

export const RECENT_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'AUD-9012',
    action: 'Added domain to scam watchlist',
    actor: 'Kammila Pavan Kumar',
    actorRole: 'administrator',
    target: 'apexglobal-careers-india.com',
    timestamp: '2026-11-26 09:58 IST',
  },
  {
    id: 'AUD-9011',
    action: 'Broadcast campus scam advisory',
    actor: 'Dr. Rajesh Patel',
    actorRole: 'placement_officer',
    target: 'Marwadi University (All Students)',
    timestamp: '2026-11-26 09:15 IST',
  },
  {
    id: 'AUD-9010',
    action: 'Approved recruiter verification',
    actor: 'Kammila Pavan Kumar',
    actorRole: 'administrator',
    target: 'Veridian FinTech Technologies',
    timestamp: '2026-11-25 16:40 IST',
  },
  {
    id: 'AUD-9009',
    action: 'Updated risk threshold configuration',
    actor: 'Kammila Pavan Kumar',
    actorRole: 'administrator',
    target: 'High >= 70 · Critical >= 88',
    timestamp: '2026-11-24 14:22 IST',
  },
];

export const verificationService = {
  getHeroPreview(key: 'offer' | 'loan' | 'email'): RiskReport {
    return HERO_REPORT_PREVIEWS[key];
  },
  getRecentRequests(): VerificationRequest[] {
    return RECENT_VERIFICATION_REQUESTS;
  },
  getCompanies(): CompanyRecord[] {
    return VERIFIED_COMPANIES;
  },
  getCampusAlerts(): CampusAlert[] {
    return CAMPUS_ALERTS;
  },
  getAuditLogs(): AuditLogEntry[] {
    return RECENT_AUDIT_LOGS;
  },
};
