import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  Info,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatusBadge,
} from '../ui';
import type { StudentVerificationItem } from '../../context/StudentDataContext';
import { useI18n } from '../../i18n/I18nContext';
import type { RiskCategory, VerificationCheckResult } from '../../types/domain';
import { formatFileSize } from '../../utils/verificationValidation';

function getScoreBarColor(category: RiskCategory | null): string {
  switch (category) {
    case 'critical':
      return 'bg-[#7F1D1D]';
    case 'high':
      return 'bg-[#DC2626]';
    case 'medium':
      return 'bg-[#D97706]';
    case 'low':
      return 'bg-[#059669]';
    default:
      return 'bg-[#64748B]';
  }
}

function renderCheckIcon(outcome: VerificationCheckResult['outcome']) {
  if (outcome === 'pass') {
    return <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />;
  }
  if (outcome === 'warning' || outcome === 'unavailable') {
    return <AlertCircle className="h-4 w-4 text-[#D97706] shrink-0" aria-hidden="true" />;
  }
  return <ShieldAlert className="h-4 w-4 text-[#DC2626] shrink-0" aria-hidden="true" />;
}

interface VerificationResultViewProps {
  item: StudentVerificationItem;
  onOpenFullReport: (id: string) => void;
  onStartNew: () => void;
  onEditInputs: () => void;
  onRetryAnalysis: () => void;
  onBackToDashboard: () => void;
}

export function VerificationResultView({
  item,
  onOpenFullReport,
  onStartNew,
  onEditInputs,
  onRetryAnalysis,
  onBackToDashboard,
}: VerificationResultViewProps) {
  const { tr } = useI18n();
  const { report } = item;
  const isFailed = item.status === 'failed';
  const isInsufficient = !isFailed && item.riskCategory === 'unable_to_determine';

  return (
    <div className="space-y-6">
      {/* Transparent Prototype Disclosure Banner */}
      <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-[13px] text-[#1E3A8A]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">{tr('Simulated Analysis Report (Prototype)')}</p>
            <p className="text-[12px] text-[#1E40AF] mt-0.5 leading-relaxed">
              {tr(
                'Generated locally for demonstration and saved to your Verification History. External WHOIS, MCA registry, live OCR, and app-store checks are not connected.'
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-[12px] font-mono-tabular text-[#142A4F] bg-white border border-[#BFDBFE] rounded-md px-2.5 py-1.5">
          <span>
            {tr('ID:')} {item.id}
          </span>
          <span className="text-[#94A3B8]">·</span>
          <span>{report.id}</span>
        </div>
      </div>

      {/* STATE 1: FAILED ANALYSIS */}
      {isFailed ? (
        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="h-10 w-10 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] inline-flex items-center justify-center shrink-0">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-display text-[19px] font-semibold text-[#142A4F]">
                      {tr('Analysis Could Not Be Completed')}
                    </h2>
                    <StatusBadge status="failed" />
                  </div>
                  <p className="text-[13px] text-[#64748B] mt-1">
                    {tr(item.title)} · {item.entityName}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[14px] text-[#172033] leading-relaxed bg-[#FEF2F2]/60 border border-[#FECACA] rounded-lg px-4 py-3">
              {tr(item.failureReason ?? report.summary)}
            </p>

            <p className="text-[13px] text-[#64748B] leading-relaxed">
              {tr(
                'Your submission record ({id}) has been saved with a Failed status so no details are lost (NFR-REL-04). Retry the assessment or edit your inputs below.',
                { id: item.id }
              )}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Button
                variant="accent"
                leftIcon={<RotateCcw className="h-4 w-4" />}
                onClick={onRetryAnalysis}
              >
                {tr('Retry Analysis')}
              </Button>
              <Button variant="outline" onClick={onEditInputs}>
                {tr('Edit Submission')}
              </Button>
              <Button variant="ghost" onClick={onBackToDashboard}>
                {tr('Return to Dashboard')}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* STATE 2 & 3: COMPLETED OR INSUFFICIENT INFORMATION */}
          <Card>
            <CardContent className="p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.riskCategory && <StatusBadge status={item.riskCategory} size="md" />}
                    <StatusBadge status={item.status} />
                  </div>
                  <h2 className="font-display text-[20px] font-semibold text-[#142A4F] tracking-[-0.015em]">
                    {tr(item.title)}
                  </h2>
                  <p className="text-[13px] text-[#64748B]">
                    {item.entityName} · {item.submittedDate} · {tr('Model')} {report.modelVersion}
                    {report.confidence > 0
                      ? ` · ${tr('Confidence {percent}%', {
                          percent: Math.round(report.confidence * 100),
                        })}`
                      : ''}
                  </p>
                  {item.uploadedFileName && (
                    <p className="text-[12px] text-[#64748B] font-mono-tabular">
                      {tr('Attached file:')} {item.uploadedFileName}
                      {item.uploadedFileSizeBytes
                        ? ` (${formatFileSize(item.uploadedFileSizeBytes)})`
                        : ''}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p className="font-mono-tabular text-[34px] font-bold text-[#142A4F] leading-none">
                    {report.riskScore !== null ? report.riskScore : '—'}
                    {report.riskScore !== null && (
                      <span className="text-[15px] font-normal text-[#64748B]">/100</span>
                    )}
                  </p>
                  <p className="text-[12px] text-[#64748B] mt-1">
                    {tr(isInsufficient ? 'Insufficient Evidence' : 'Simulated Risk Score')}
                  </p>
                </div>
              </div>

              {report.riskScore !== null && (
                <div className="h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${getScoreBarColor(item.riskCategory)}`}
                    style={{ width: `${report.riskScore}%` }}
                  />
                </div>
              )}

              <p className="text-[15px] text-[#172033] leading-relaxed">{tr(report.summary)}</p>

              {isInsufficient && (
                <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-[13px] text-[#92400E] flex flex-wrap items-center justify-between gap-3">
                  <span>
                    {tr(
                      'Provide a complete offer document, job URL, or full message text to generate a scored assessment.'
                    )}
                  </span>
                  <Button variant="outline" size="sm" onClick={onEditInputs}>
                    {tr('Provide More Details')}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Automated Checks */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Checks Performed')}</CardTitle>
                <CardDescription>
                  {tr(
                    'Simulated local screening results alongside external lookups marked unavailable.'
                  )}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {report.verificationChecks.map((chk) => (
                  <div
                    key={chk.check}
                    className="p-3.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/70 flex items-start gap-2.5"
                  >
                    <span className="mt-0.5">{renderCheckIcon(chk.outcome)}</span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[#172033]">{tr(chk.check)}</p>
                      <p className="text-[12px] text-[#64748B] mt-0.5">{tr(chk.detail)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Reasons & Evidence */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Key Indicators & Evidence')}</CardTitle>
                <CardDescription>
                  {tr('Plain-language reasons contributing to this advisory assessment.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {report.indicators.map((ind) => (
                <div
                  key={ind.id}
                  className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/50 space-y-1.5"
                >
                  <p className="text-[14px] font-semibold text-[#172033]">{tr(ind.label)}</p>
                  <p className="font-mono text-[12px] text-[#475569] bg-white border border-[#E2E8F0] rounded-md px-3 py-2">
                    {ind.evidence}
                  </p>
                  <p className="text-[13px] text-[#64748B] leading-relaxed">
                    {tr(ind.explanation)}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recommended Next Steps */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Recommended Next Steps')}</CardTitle>
                <CardDescription>
                  {tr('Advisory guidance only — always verify independently before acting.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2.5">
                {report.recommendedActions.map((act) => (
                  <li
                    key={act}
                    className="flex items-start gap-2 text-[14px] text-[#172033] leading-relaxed"
                  >
                    <ChevronRight
                      className="h-4 w-4 text-[#356AE6] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{tr(act)}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#356AE6] hover:underline"
                >
                  <span>{tr('Report financial fraud at cybercrime.gov.in (Helpline 1930)')}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Footer Navigation Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Button
          variant="outline"
          leftIcon={<ArrowLeft className="h-4 w-4" />}
          onClick={onBackToDashboard}
        >
          {tr('Back to Dashboard')}
        </Button>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="outline" onClick={onStartNew}>
            {tr('Verify Another')}
          </Button>
          <Button
            variant="primary"
            leftIcon={<FileCheck2 className="h-4 w-4" />}
            onClick={() => onOpenFullReport(item.id)}
          >
            {tr('Open Saved Report')}
          </Button>
        </div>
      </div>
    </div>
  );
}
