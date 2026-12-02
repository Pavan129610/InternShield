import type { StudentVerificationItem } from '../context/StudentDataContext';
import { translateText, type Language } from '../i18n/I18nContext';
import type {
  RequestStatus,
  RiskCategory,
  ScamIndicator,
  VerificationType,
} from '../types/domain';

export const ADVISORY_DISCLAIMER =
  'This assessment is advisory and is not proof of fraud or wrongdoing. Verify important findings independently before making a decision.';

export const SUBMISSION_TYPE_LABELS: Record<VerificationType, string> = {
  offer_letter: 'Internship or Job Offer',
  job_posting: 'Job or Internship Posting',
  recruiter_message: 'Recruiter Communication',
  loan_app: 'Loan or Finance App',
};

export type FindingPolarity = 'negative' | 'caution' | 'positive' | 'unavailable';

export interface StructuredFinding {
  id: string;
  title: string;
  polarity: FindingPolarity;
  statusLabel: string;
  explanation: string;
  whyItMatters: string;
  evidence?: string;
}

export interface ConfidenceSummary {
  percent: number;
  level: string;
  segmentsFilled: number;
  description: string;
}

export function getConfidenceSummary(
  confidence: number,
  status: RequestStatus,
  category: RiskCategory | null,
  language: Language = 'en'
): ConfidenceSummary {
  if (status === 'analyzing' || status === 'received') {
    return {
      percent: 0,
      level: translateText(language, 'Pending'),
      segmentsFilled: 0,
      description: translateText(language, 'Analysis is currently in progress.'),
    };
  }
  if (status === 'failed') {
    return {
      percent: 0,
      level: translateText(language, 'Low'),
      segmentsFilled: 0,
      description: translateText(language, 'Analysis did not finish; no confidence score was computed.'),
    };
  }
  const percent = Math.round(Math.max(0, Math.min(1, confidence)) * 100);
  if (category === 'unable_to_determine' || percent < 60) {
    return {
      percent,
      level: translateText(language, 'Low'),
      segmentsFilled: 1,
      description: translateText(
        language,
        'Limited verifiable signals were available for automated scoring.'
      ),
    };
  }
  if (percent >= 88) {
    return {
      percent,
      level: translateText(language, 'High'),
      segmentsFilled: 4,
      description: translateText(
        language,
        'Strong signal agreement across evaluated indicators (simulated).'
      ),
    };
  }
  if (percent >= 70) {
    return {
      percent,
      level: translateText(language, 'Moderate'),
      segmentsFilled: 3,
      description: translateText(
        language,
        'Sufficient indicators screened, with some external checks unavailable.'
      ),
    };
  }
  return {
    percent,
    level: translateText(language, 'Low'),
    segmentsFilled: 2,
    description: translateText(language, 'Partial indicators available; verify independently.'),
  };
}

function getWhyItMattersForCategory(
  category: ScamIndicator['category'],
  isPositive: boolean
): string {
  if (isPositive) {
    switch (category) {
      case 'fee_request':
        return 'Genuine employers and campus recruiters cover onboarding costs themselves and never ask interns for upfront payments.';
      case 'registry_status':
        return 'Matching an active corporate record reduces impersonation risk, though you should still verify the specific contact independently.';
      default:
        return 'Absence of common fraud patterns is encouraging, but always confirm critical details directly with the organization.';
    }
  }

  switch (category) {
    case 'fee_request':
      return 'Upfront registration, training, laptop, or security deposits are the #1 indicator of internship and early-career job scams targeting students.';
    case 'domain_mismatch':
      return 'Scammers register look-alike domains or use free-mail accounts to imitate real companies while bypassing corporate email security controls.';
    case 'document_anomaly':
      return 'Authentic corporate offer letters include verifiable registration numbers (CIN), official office addresses, and traceable signatory contacts.';
    case 'app_permission':
      return 'RBI digital lending rules prohibit lending apps from harvesting contacts, call logs, or photo galleries—data frequently misused in recovery harassment.';
    case 'urgency':
      return 'Artificial 24-hour deadlines and shifts to private Telegram or WhatsApp chats are used to rush students before they consult their Placement Cell.';
    case 'registry_status':
      return 'Unverifiable entities or missing NBFC/corporate disclosures make it difficult to hold an organization accountable if a dispute or scam occurs.';
    default:
      return 'Unresolved anomalies increase the likelihood of misrepresentation and warrant independent verification before sharing personal data.';
  }
}

function getWhyItMattersForCheck(
  checkName: string,
  outcome: 'pass' | 'warning' | 'fail' | 'unavailable'
): string {
  const lower = checkName.toLowerCase();
  if (outcome === 'unavailable') {
    return 'Because external registry and DNS APIs are not connected in this prototype, confirm domain ownership and company registration directly through official sources.';
  }
  if (lower.includes('file') || lower.includes('malware')) {
    return 'Static screening verifies file format and size boundaries without executing embedded scripts, macros, or installable APK payloads.';
  }
  if (lower.includes('fee') || lower.includes('language')) {
    return 'Early-stage fee demands and pressure tactics are among the strongest behavioral indicators of recruitment fraud.';
  }
  if (lower.includes('domain') || lower.includes('dns')) {
    return 'Established corporate domains with valid SPF and DKIM authentication are far harder for impersonators to spoof.';
  }
  if (lower.includes('permission') || lower.includes('rbi') || lower.includes('lending')) {
    return 'Compliant digital lenders disclose an RBI-regulated NBFC or bank partner and avoid invasive device permissions.';
  }
  if (lower.includes('watchlist') || lower.includes('community')) {
    return 'Cross-checking against prior moderated scam reports helps warn students before repeat campaigns spread across campuses.';
  }
  return 'Independent corroboration across multiple signals lowers the risk of relying on any single misleading clue.';
}

/**
 * Produces balanced, cybersecurity-grade findings containing BOTH positive and negative signals
 * derived directly from the saved verification submission and analysis report.
 */
export function buildStructuredFindings(
  item: StudentVerificationItem,
  language: Language = 'en'
): StructuredFinding[] {
  const findings: (StructuredFinding & { _rawTitle: string })[] = [];
  const { report } = item;

  const isInsufficient = item.riskCategory === 'unable_to_determine';
  const isFailed = item.status === 'failed';

  // 1. Convert primary indicators from the saved report (check regexes against canonical English strings)
  for (const ind of report.indicators) {
    const isPositiveSignal =
      !isInsufficient &&
      ind.severity === 'low' &&
      (/verified|no common|no fee|no upfront|matches verified/i.test(ind.label) ||
        item.riskCategory === 'low');

    const polarity: FindingPolarity = isInsufficient
      ? 'caution'
      : isPositiveSignal
        ? 'positive'
        : ind.severity === 'critical' || ind.severity === 'high'
          ? 'negative'
          : 'caution';

    const rawStatusLabel = isInsufficient
      ? 'Insufficient Evidence'
      : isPositiveSignal
        ? 'Positive Signal'
        : ind.severity === 'critical'
          ? 'Critical Risk'
          : ind.severity === 'high'
            ? 'Flagged Risk'
            : 'Caution';

    findings.push({
      id: `ind-${ind.id}`,
      _rawTitle: ind.label,
      title: translateText(language, ind.label),
      polarity,
      statusLabel: translateText(language, rawStatusLabel),
      explanation: translateText(language, ind.explanation),
      whyItMatters: translateText(language, getWhyItMattersForCategory(ind.category, isPositiveSignal)),
      evidence: ind.evidence,
    });
  }

  // 2. Add explicit positive or negative signals from verificationChecks that aren't already duplicated
  for (const chk of report.verificationChecks) {
    const translatedCheck = translateText(language, chk.check);
    const translatedDetail = translateText(language, chk.detail);
    if (chk.outcome === 'pass') {
      findings.push({
        id: `chk-pass-${chk.check.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        _rawTitle: `${chk.check} passed`,
        title: translateText(language, '{check} passed', { check: translatedCheck }),
        polarity: 'positive',
        statusLabel: translateText(language, 'Positive Signal'),
        explanation: translateText(
          language,
          '{detail}. No immediate anomaly was detected on this check.',
          { detail: translatedDetail }
        ),
        whyItMatters: translateText(language, getWhyItMattersForCheck(chk.check, 'pass')),
      });
    } else if (chk.outcome === 'unavailable') {
      findings.push({
        id: `chk-unavail-${chk.check.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        _rawTitle: `${chk.check} unavailable in prototype`,
        title: translateText(language, '{check} unavailable in prototype', {
          check: translatedCheck,
        }),
        polarity: 'unavailable',
        statusLabel: translateText(language, 'Not Connected (Simulated)'),
        explanation: translateText(
          language,
          '{detail}. Live external verification was not executed.',
          { detail: translatedDetail }
        ),
        whyItMatters: translateText(language, getWhyItMattersForCheck(chk.check, 'unavailable')),
      });
    }
  }

  // 3. Ensure balanced positive findings exist when appropriate (check regexes on canonical English _rawTitle)
  const hasFeeRiskFinding = findings.some(
    (f) => f.polarity === 'negative' && /fee|payment|deposit|otp/i.test(f._rawTitle)
  );
  const hasPositiveFeeFinding = findings.some(
    (f) => f.polarity === 'positive' && /fee|payment/i.test(f._rawTitle)
  );

  if (
    !isFailed &&
    !isInsufficient &&
    !item.feeRequested &&
    !hasFeeRiskFinding &&
    !hasPositiveFeeFinding
  ) {
    findings.push({
      id: 'derived-no-fee',
      _rawTitle: 'No upfront payment or deposit request detected',
      title: translateText(language, 'No upfront payment or deposit request detected'),
      polarity: 'positive',
      statusLabel: translateText(language, 'Positive Signal'),
      explanation: translateText(
        language,
        'Neither your submission text nor your intake answers indicated a request for a registration fee, security deposit, or bank OTP.'
      ),
      whyItMatters: translateText(
        language,
        'Absence of an upfront fee request removes one of the most common hallmarks of internship fraud, though you should stop immediately if one is requested later.'
      ),
    });
  }

  const hasStaticFileFinding = findings.some((f) => /static|file|malware|apk/i.test(f._rawTitle));
  if (!isFailed && !hasStaticFileFinding) {
    if (item.uploadedFileName) {
      findings.push({
        id: 'derived-static-file',
        _rawTitle: 'Uploaded document validated statically',
        title: translateText(language, 'Uploaded document validated statically'),
        polarity: 'positive',
        statusLabel: translateText(language, 'Positive Signal'),
        explanation: translateText(
          language,
          'The attached file ({fileName}) passed format and 10 MB size checks statically without execution.',
          { fileName: item.uploadedFileName }
        ),
        whyItMatters: translateText(
          language,
          'Static-only inspection protects your device from malicious macros, scripts, or executable payloads disguised as offer documents.'
        ),
      });
    } else if (item.type === 'loan_app') {
      findings.push({
        id: 'derived-no-apk-exec',
        _rawTitle: 'Evaluated without installing or executing APK',
        title: translateText(language, 'Evaluated without installing or executing APK'),
        polarity: 'positive',
        statusLabel: translateText(language, 'Positive Signal'),
        explanation: translateText(
          language,
          'App identifiers were screened statically via package/store metadata rather than installing an unverified binary.'
        ),
        whyItMatters: translateText(
          language,
          'Reviewing an app before installation prevents predatory lenders from harvesting contacts, SMS messages, or photo galleries.'
        ),
      });
    }
  }

  // 4. Sort cleanly: negative -> caution -> positive -> unavailable
  const order: Record<FindingPolarity, number> = {
    negative: 0,
    caution: 1,
    positive: 2,
    unavailable: 3,
  };
  return findings
    .sort((a, b) => order[a.polarity] - order[b.polarity])
    .map(({ _rawTitle: _, ...rest }) => rest);
}
