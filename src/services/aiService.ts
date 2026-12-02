import type {
  RequestStatus,
  RiskCategory,
  RiskReport,
  ScamIndicator,
  VerificationCheckResult,
  VerificationType,
} from '../types/domain';
import type { UploadedFileMetadata } from '../utils/verificationValidation';

export type FeeRequestResponse = 'not_specified' | 'yes' | 'no';

export type SimulationOutcomeOverride = 'auto' | 'insufficient_info' | 'simulated_failure';

export interface VerificationSubmissionInput {
  type: VerificationType;
  title: string;
  entityName: string;
  postingUrl?: string;
  textContent?: string;
  senderDetails?: string;
  appStoreUrlOrPackage?: string;
  uploadedFile?: UploadedFileMetadata | null;
  feeRequestResponse: FeeRequestResponse;
  requestedItems?: string[];
  language: 'en' | 'hi';
  /** Prototype-only override allowing reviewers to test insufficient-info and failure states cleanly. */
  simulationOutcome?: SimulationOutcomeOverride;
}

export interface AnalysisExecutionResult {
  verificationId: string;
  status: RequestStatus;
  riskScore: number | null;
  riskCategory: RiskCategory | null;
  isSimulated: boolean;
  failureReason?: string;
  report: RiskReport;
}

export interface AIDetectionService {
  readonly providerName: string;
  readonly isSimulated: boolean;
  readonly modelVersion: string;
  analyzeSubmission(
    input: VerificationSubmissionInput,
    ownerUserId: string
  ): Promise<AnalysisExecutionResult>;
}

export function generateUniqueVerificationId(): { verificationId: string; reportId: string } {
  const timestampPart = Date.now().toString().slice(-4);
  const randomPart = Math.floor(10 + Math.random() * 89).toString();
  const suffix = `${timestampPart}${randomPart}`.slice(0, 5);
  return {
    verificationId: `VER-${suffix}`,
    reportId: `RPT-${new Date().getFullYear()}-${suffix}`,
  };
}

function buildSimulatedIndicators(input: VerificationSubmissionInput): {
  score: number;
  indicators: ScamIndicator[];
  checks: VerificationCheckResult[];
} {
  const combinedText = [
    input.title,
    input.entityName,
    input.postingUrl ?? '',
    input.textContent ?? '',
    input.senderDetails ?? '',
    input.appStoreUrlOrPackage ?? '',
    input.uploadedFile?.name ?? '',
  ]
    .join(' ')
    .toLowerCase();

  let score = 16;
  const indicators: ScamIndicator[] = [];
  const checks: VerificationCheckResult[] = [];

  // 1. Upfront fee / OTP / personal document declaration or text cues
  const hasFeeSignal =
    input.feeRequestResponse === 'yes' ||
    /fee|deposit|upi|pay\s?₹|rs\.?\s?\d{3,}|registration charge|security amount|laptop fee|training charge|otp|bank details|cvv/.test(
      combinedText
    );

  if (hasFeeSignal) {
    score += 44;
    const requestedSummary =
      input.requestedItems && input.requestedItems.length > 0
        ? `Declared requests: ${input.requestedItems.join(', ')}.`
        : 'Submission contains payment, deposit, OTP, or sensitive document cues.';
    indicators.push({
      id: `ind-fee-${Date.now()}`,
      label: 'Upfront payment, deposit, or sensitive credential request',
      category: 'fee_request',
      severity: 'high',
      evidence: requestedSummary,
      explanation:
        'Legitimate internships and early-career offers do not require upfront registration deposits, laptop fees, or bank OTPs.',
    });
  }

  // 2. Urgency / private chat / guaranteed placement cues
  const hasUrgencySignal =
    /urgent|24 hours|today only|immediately|guaranteed placement|100% placement|telegram|whatsapp|dm now|limited seats/.test(
      combinedText
    );
  if (hasUrgencySignal) {
    score += 20;
    indicators.push({
      id: `ind-urg-${Date.now()}`,
      label: 'Artificial urgency or off-platform communication pattern',
      category: 'urgency',
      severity: 'medium',
      evidence: 'Detected high-pressure deadline, guaranteed-placement claim, or shift to private chat.',
      explanation:
        'Fraudulent recruiters commonly pressure students to act rapidly before verifying with their Placement Cell.',
    });
  }

  // 3. Domain / free-mail / look-alike cues
  const hasFreeMailOrLookalike =
    /@gmail\.com|@yahoo\.|@outlook\.|@hotmail\.|-careers-india|-hiring-hr|free-intern|bit\.ly|tinyurl/.test(
      combinedText
    );
  if (hasFreeMailOrLookalike) {
    score += 18;
    indicators.push({
      id: `ind-dom-${Date.now()}`,
      label: 'Free-mail sender, shortened link, or look-alike domain cue',
      category: 'domain_mismatch',
      severity: 'medium',
      evidence: input.senderDetails || input.postingUrl || 'Non-corporate domain pattern noted in text.',
      explanation:
        'Unverified free-mail addresses and newly styled look-alike domains are frequently used to impersonate real companies.',
    });
  }

  // 4. Type-specific checks
  if (input.type === 'offer_letter') {
    checks.push({
      check: 'Static File Metadata Screening',
      outcome: input.uploadedFile ? 'pass' : 'warning',
      detail: input.uploadedFile
        ? `${input.uploadedFile.name} validated statically (not executed)`
        : 'Text-only offer details provided (no document file attached)',
    });
    if (input.uploadedFile && /fake|sample|urgent|fee|deposit/.test(input.uploadedFile.name.toLowerCase())) {
      score += 10;
      indicators.push({
        id: `ind-doc-${Date.now()}`,
        label: 'Document wording & structural risk cue (simulated)',
        category: 'document_anomaly',
        severity: 'medium',
        evidence: `Reviewed uploaded file metadata: ${input.uploadedFile.name}`,
        explanation:
          'Verify corporate registration (CIN), official letterhead address, and signatory contact independently.',
      });
    }
  } else if (input.type === 'loan_app') {
    const hasPredatoryAppCue =
      /quick|instant|fastcash|rupee|cashnow|contacts|gallery|call log|sms|harass|apk|5 min/.test(
        combinedText
      );
    if (hasPredatoryAppCue) {
      score += 42;
      indicators.push({
        id: `ind-app-${Date.now()}`,
        label: 'Predatory instant-loan naming or invasive permission pattern',
        category: 'app_permission',
        severity: 'critical',
        evidence: input.appStoreUrlOrPackage || input.entityName,
        explanation:
          'RBI digital lending guidelines prohibit lending apps from harvesting contacts, call logs, or media galleries and require clear NBFC disclosure.',
      });
    }
    checks.push({
      check: 'Static Lending-App Risk Screening (Simulated)',
      outcome: hasPredatoryAppCue ? 'fail' : 'warning',
      detail: hasPredatoryAppCue
        ? 'High-risk permission / instant-loan pattern matched'
        : 'Confirm RBI-regulated NBFC disclosure manually',
    });
  } else if (input.type === 'job_posting') {
    checks.push({
      check: 'Posting Language & Link Screening (Simulated)',
      outcome: hasFeeSignal ? 'fail' : hasUrgencySignal || hasFreeMailOrLookalike ? 'warning' : 'pass',
      detail: `${indicators.length} indicator(s) identified from submitted text/URL`,
    });
  } else {
    checks.push({
      check: 'Communication & Sender Screening (Simulated)',
      outcome: hasFeeSignal ? 'fail' : hasUrgencySignal || hasFreeMailOrLookalike ? 'warning' : 'pass',
      detail: input.uploadedFile
        ? `Screenshot metadata (${input.uploadedFile.name}) + text screened`
        : 'Message text screened',
    });
  }

  // Known verified demo entities lower baseline risk if no fees demanded
  const isKnownVerifiedDemo =
    /kinetixlabs\.in|kinetix systems|veridianfin\.in|veridian fintech/.test(combinedText) &&
    !hasFeeSignal;
  if (isKnownVerifiedDemo) {
    score = 11;
    indicators.length = 0;
    indicators.push({
      id: `ind-ver-${Date.now()}`,
      label: 'Matches Verified Recruiter in demo registry',
      category: 'registry_status',
      severity: 'low',
      evidence: `${input.entityName} aligns with a verified organization entry in the InternShield demo registry.`,
      explanation:
        'Matches an active verified demo recruiter with no fee or urgency red flags detected.',
    });
  }

  // Transparently list external checks that are NOT live in this prototype (SRS NFR-REL-03)
  checks.push(
    {
      check: 'External WHOIS / SPF / DKIM Lookup',
      outcome: 'unavailable',
      detail: 'Not connected in prototype (simulated mode)',
    },
    {
      check: 'Live Company Registry (MCA / CIN) & App-Store API',
      outcome: 'unavailable',
      detail: 'Not connected in prototype (simulated mode)',
    }
  );

  if (indicators.length === 0) {
    indicators.push({
      id: `ind-low-${Date.now()}`,
      label: 'No common upfront-fee or urgency indicators detected',
      category: 'registry_status',
      severity: 'low',
      evidence: 'Simulated text screening did not flag common scam phrases.',
      explanation:
        'A low simulated score is advisory only—always verify independently via the organization’s official portal.',
    });
  }

  return {
    score: Math.min(96, Math.max(8, score)),
    indicators,
    checks,
  };
}

function hasInsufficientEvidence(input: VerificationSubmissionInput): boolean {
  if (input.simulationOutcome === 'insufficient_info') return true;
  if (input.feeRequestResponse === 'yes') return false;
  if (input.uploadedFile) return false;

  const textLen = (input.textContent ?? '').trim().length;
  const hasUrl = Boolean(input.postingUrl?.trim() || input.appStoreUrlOrPackage?.trim());
  const hasSender = Boolean(input.senderDetails?.trim());

  if (input.type === 'loan_app') {
    return !hasUrl && textLen < 12;
  }
  return !hasUrl && !hasSender && textLen < 24;
}

/**
 * Modular simulated AI detection service adapter.
 * Replace this implementation with a real server-side API adapter (Gemini + OCR + WHOIS/DNS + MCA)
 * without modifying the multi-step Verification Workflow UI.
 */
export class SimulatedAIDetectionService implements AIDetectionService {
  readonly providerName = 'Simulated Prototype Analyzer';
  readonly isSimulated = true;
  readonly modelVersion = 'IS-SIM-1.0';

  async analyzeSubmission(
    input: VerificationSubmissionInput,
    ownerUserId: string
  ): Promise<AnalysisExecutionResult> {
    const { verificationId, reportId } = generateUniqueVerificationId();
    const submittedLabel = 'Simulated prototype analysis';

    // 1. Failed analysis state (SRS NFR-REL-04: no silent data loss, clear retry path)
    if (
      input.simulationOutcome === 'simulated_failure' ||
      (input.textContent ?? '').toLowerCase().includes('[simulate-error]')
    ) {
      const failureReason =
        'Simulated analysis error: unable to complete indicator extraction for this test request. Your submission was preserved so you can retry without re-entering details.';
      return {
        verificationId,
        status: 'failed',
        riskScore: null,
        riskCategory: null,
        isSimulated: true,
        failureReason,
        report: {
          id: reportId,
          requestId: verificationId,
          ownerUserId,
          title: input.title,
          entityName: input.entityName,
          submissionType: input.type,
          submittedAt: 'Analysis failed (Simulated)',
          riskScore: null,
          riskCategory: 'unable_to_determine',
          confidence: 0,
          modelVersion: this.modelVersion,
          summary: failureReason,
          indicators: [],
          verificationChecks: [
            {
              check: 'Submission Validation',
              outcome: 'pass',
              detail: 'Input format and size validated statically',
            },
            {
              check: 'Simulated Indicator Extraction',
              outcome: 'fail',
              detail: 'Interrupted during simulated failure test',
            },
          ],
          recommendedActions: [
            'Use Retry Analysis to re-run the assessment.',
            'Do not transfer money or share personal documents until verification completes.',
          ],
          unavailableChecks: [
            'Live WHOIS / DNS lookup',
            'Live company / app-store registry',
          ],
        },
      };
    }

    // 2. Insufficient information state (SRS FR-DET-09: Unable to determine)
    if (hasInsufficientEvidence(input)) {
      return {
        verificationId,
        status: 'completed',
        riskScore: null,
        riskCategory: 'unable_to_determine',
        isSimulated: true,
        report: {
          id: reportId,
          requestId: verificationId,
          ownerUserId,
          title: input.title,
          entityName: input.entityName,
          submissionType: input.type,
          submittedAt: submittedLabel,
          riskScore: null,
          riskCategory: 'unable_to_determine',
          confidence: 0.42,
          modelVersion: this.modelVersion,
          summary:
            'Unable to determine a reliable risk score from the limited details provided (FR-DET-09). Add the full offer letter, posting URL, sender email address, or complete message text for a stronger assessment.',
          indicators: [
            {
              id: `ind-insuff-${Date.now()}`,
              label: 'Insufficient verifiable evidence submitted',
              category: 'registry_status',
              severity: 'low',
              evidence: 'Short or incomplete text with no attached document, URL, or sender metadata.',
              explanation:
                'InternShield avoids guessing when confidence falls below threshold and instead provides manual verification steps.',
            },
          ],
          verificationChecks: [
            {
              check: 'Evidence Completeness Check',
              outcome: 'warning',
              detail: 'Below minimum confidence threshold for automated scoring',
            },
            {
              check: 'External Domain / Registry Lookup',
              outcome: 'unavailable',
              detail: 'Not connected in prototype (simulated mode)',
            },
          ],
          recommendedActions: [
            'Re-submit with the full offer PDF, complete message text, sender email address, or official job URL.',
            'Independently confirm the role via the organization’s official website or your Placement Cell.',
            'Never pay a registration fee or share Aadhaar/PAN/OTP before independent confirmation.',
          ],
          unavailableChecks: [
            'Live WHOIS / DNS lookup',
            'Live MCA CIN / App-Store metadata',
          ],
        },
      };
    }

    // 3. Completed simulated risk assessment
    const { score, indicators, checks } = buildSimulatedIndicators(input);
    const riskCategory: RiskCategory =
      score >= 88
        ? 'critical'
        : score >= 70
          ? 'high'
          : score >= 40
            ? 'medium'
            : 'low';

    const summaryByRisk: Record<'low' | 'medium' | 'high' | 'critical', string> = {
      critical:
        'Simulated assessment flagged critical fraud indicators. Do not pay fees, share personal documents, or install unverified applications.',
      high:
        'Simulated assessment identified multiple high-risk indicators associated with internship, recruitment, or lending-app scams.',
      medium:
        'Simulated assessment found moderate caution signals. Confirm the organization independently through official channels before proceeding.',
      low:
        'Simulated screening found no common scam phrases or fee demands. Treat low risk as advisory only and verify through official channels.',
    };

    const recommendedActions =
      riskCategory === 'critical' || riskCategory === 'high'
        ? [
            'Do not pay any registration, training, laptop, or verification fee.',
            'Do not share Aadhaar, PAN, bank details, or one-time passwords (OTPs).',
            input.type === 'loan_app'
              ? 'Do not install the application or grant contacts, SMS, call log, or gallery permissions.'
              : 'Verify the opportunity directly on the employer’s official careers website.',
            'Share this report with your Placement Cell or consult cybercrime.gov.in / 1930 if financial loss or harassment occurred.',
          ]
        : riskCategory === 'medium'
          ? [
              'Confirm the sender email domain and company registration details on the official company website.',
              'Ask your Placement Cell to vet the recruiter before sharing identity documents.',
              'Stop immediately if any upfront fee or deposit is requested later.',
            ]
          : [
              'Proceed cautiously and confirm interview or offer details through your Placement Cell or official careers portal.',
              'Never pay any upfront fee or share banking OTPs during subsequent onboarding steps.',
            ];

    return {
      verificationId,
      status: 'completed',
      riskScore: score,
      riskCategory,
      isSimulated: true,
      report: {
        id: reportId,
        requestId: verificationId,
        ownerUserId,
        title: input.title,
        entityName: input.entityName,
        submissionType: input.type,
        submittedAt: submittedLabel,
        riskScore: score,
        riskCategory,
        confidence: riskCategory === 'medium' ? 0.84 : 0.91,
        modelVersion: this.modelVersion,
        summary: summaryByRisk[riskCategory],
        indicators,
        verificationChecks: checks,
        recommendedActions,
        unavailableChecks: [
          'Live WHOIS / SPF / DKIM lookup',
          'Live MCA company registry & App-Store metadata',
        ],
      },
    };
  }
}

export const aiDetectionService: AIDetectionService = new SimulatedAIDetectionService();

export const AI_SERVICE_STATUS = {
  stage: 'simulated_prototype',
  supportedLanguages: ['en', 'hi'] as const,
  modelVersion: aiDetectionService.modelVersion,
  advisoryOnly: true,
} as const;
