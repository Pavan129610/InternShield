import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Flag,
  Globe,
  Hash,
  Info,
  Mail,
  RotateCcw,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  StatusBadge,
} from '../../components/ui';
import { RiskScoreMeter } from '../../components/report/RiskScoreMeter';
import { FindingsSection } from '../../components/report/FindingsSection';
import { ShareReportModal } from '../../components/report/ShareReportModal';
import { ReportFeedbackCard } from '../../components/report/ReportFeedbackCard';
import { useStudentData } from '../../context/StudentDataContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import type { VerificationType } from '../../types/domain';
import { exportRiskReportToPdf } from '../../utils/exportReportPdf';
import { ADVISORY_DISCLAIMER, SUBMISSION_TYPE_LABELS } from '../../utils/riskReportUtils';
import { formatFileSize } from '../../utils/verificationValidation';

const TYPE_ICONS: Record<VerificationType, typeof FileText> = {
  offer_letter: FileText,
  job_posting: Globe,
  recruiter_message: Mail,
  loan_app: Smartphone,
};

export function StudentReportDetailPage() {
  const { tr } = useI18n();
  const { pathname, searchParams, navigate } = useRouter();
  const { getVerificationById, submitReportFeedback, markReportShared } = useStudentData();
  const { addExplicitlySharedCase } = usePlatformData();

  // Support both /app/report?id=VER-8419 and /app/report/VER-8419
  const pathMatch = pathname.match(/^\/app\/report\/([^/]+)$/);
  const verificationId = searchParams.get('id') ?? (pathMatch ? decodeURIComponent(pathMatch[1]) : '');
  const item = verificationId ? getVerificationById(verificationId) : undefined;

  const [shareOpen, setShareOpen] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'generating' | 'done' | 'error'>('idle');

  if (!item) {
    return (
      <AppLayout
        title={tr('Risk Report Not Found')}
        description={tr('The requested verification report could not be located in your account.')}
        breadcrumbs={[
          { label: 'InternShield', to: '/' },
          { label: 'Student', to: '/app' },
          { label: 'Risk Report' },
        ]}
        showSearch={false}
      >
        <Card>
          <EmptyState
            icon={<ShieldAlert className="h-5 w-5" />}
            title={tr('Verification report unavailable')}
            description={
              verificationId
                ? tr(
                    'No report matching verification ID "{id}" was found in your account history.',
                    { id: verificationId }
                  )
                : tr(
                    'Select a submission from your dashboard or verification history to inspect its risk report.'
                  )
            }
            action={
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <Button
                  variant="primary"
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  onClick={() => navigate('/app')}
                >
                  {tr('Return to Dashboard')}
                </Button>
                <Button variant="outline" onClick={() => navigate('/app/history')}>
                  {tr('View Verification History')}
                </Button>
              </div>
            }
          />
        </Card>
      </AppLayout>
    );
  }

  const { report } = item;
  const TypeIcon = TYPE_ICONS[item.type];
  const isHighOrCritical = item.riskCategory === 'high' || item.riskCategory === 'critical';

  const handleDownloadPdf = () => {
    setPdfStatus('generating');
    try {
      exportRiskReportToPdf(item);
      setPdfStatus('done');
      window.setTimeout(() => setPdfStatus('idle'), 3000);
    } catch {
      setPdfStatus('error');
      window.setTimeout(() => setPdfStatus('idle'), 4000);
    }
  };

  return (
    <AppLayout
      title={tr('Risk Assessment Report')}
      description={tr('Verification {id} · {typeLabel}', {
        id: item.id,
        typeLabel: tr(SUBMISSION_TYPE_LABELS[item.type]),
      })}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: 'Student', to: '/app' },
        { label: 'Verification History', to: '/app/history' },
        { label: item.id },
      ]}
      showSearch={false}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate('/app')}
          >
            {tr('Return to Dashboard')}
          </Button>
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Share2 className="h-4 w-4" />}
            onClick={() => setShareOpen(true)}
          >
            {tr(item.sharedWithPlacementCell ? 'Shared' : 'Share Report')}
          </Button>
          <Button
            variant="primary"
            size="sm"
            loading={pdfStatus === 'generating'}
            leftIcon={
              pdfStatus === 'done' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <Download className="h-4 w-4" />
              )
            }
            onClick={handleDownloadPdf}
          >
            {tr(pdfStatus === 'done' ? 'PDF Downloaded' : 'Download PDF')}
          </Button>
        </div>
      }
    >
      <div className="space-y-6 max-w-5xl">
        {/* SIMULATION DISCLOSURE BANNER (Always shown in prototype mode) */}
        <div
          role="note"
          aria-label={tr('Simulated prototype notice')}
          className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-[13px] text-[#1E3A8A]">
            <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                {tr('Simulated Demonstration Assessment (Prototype Mode)')}
              </p>
              <p className="text-[12px] text-[#1E40AF] mt-0.5 leading-relaxed">
                {tr(
                  'This report displays simulated risk indicators generated locally for prototype evaluation. Real external WHOIS/DNS, MCA company registry, live OCR, and app-store API verifications are not connected.'
                )}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-white border border-[#BFDBFE] font-mono-tabular text-[11px] font-semibold text-[#142A4F] uppercase tracking-[0.04em] shrink-0 self-start sm:self-center">
            {tr('Simulated Output')}
          </span>
        </div>

        {pdfStatus === 'error' && (
          <div
            role="alert"
            className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]"
          >
            {tr(
              'Unable to generate the PDF in this browser session. You can copy the report summary using Share Report instead.'
            )}
          </div>
        )}

        {/* 1. ASSESSMENT HEADER CARD */}
        <Card>
          <CardContent className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] font-mono-tabular text-[12px] font-semibold text-[#142A4F]">
                    <Hash className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
                    {item.id}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[12px] font-medium text-[#475569]">
                    <TypeIcon className="h-3.5 w-3.5 text-[#142A4F]" aria-hidden="true" />
                    {tr(SUBMISSION_TYPE_LABELS[item.type])}
                  </span>
                  <StatusBadge status={item.status} />
                </div>

                <h2 className="font-display text-[22px] sm:text-[24px] font-semibold text-[#142A4F] tracking-[-0.02em] leading-snug">
                  {tr(item.title)}
                </h2>
                <p className="text-[14px] text-[#64748B]">
                  {tr('Submitted organization / target:')}{' '}
                  <span className="font-medium text-[#172033]">{item.entityName}</span>
                </p>
              </div>

              <div className="flex flex-row md:flex-col items-start md:items-end gap-4 md:gap-1.5 text-[12px] text-[#64748B] shrink-0 border-t md:border-t-0 border-[#E2E8F0] pt-3 md:pt-0">
                <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[#172033] font-medium">
                  <Calendar className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                  {item.submittedDate}
                </span>
                <span className="font-mono-tabular">
                  {tr('Report Ref:')} {report.id}
                </span>
                <span className="font-mono-tabular">
                  {tr('Engine:')} {report.modelVersion}
                </span>
              </div>
            </div>

            {/* Metadata strip of saved submission details */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#E2E8F0] text-[12px]">
              <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2.5">
                <dt className="text-[#64748B] font-medium">{tr('Verification ID')}</dt>
                <dd className="font-mono-tabular font-semibold text-[#142A4F] mt-0.5">{item.id}</dd>
              </div>
              <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2.5">
                <dt className="text-[#64748B] font-medium">{tr('Submission Type')}</dt>
                <dd className="font-medium text-[#172033] mt-0.5">
                  {tr(SUBMISSION_TYPE_LABELS[item.type])}
                </dd>
              </div>
              <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2.5">
                <dt className="text-[#64748B] font-medium">{tr('Upfront Fee / OTP Flag')}</dt>
                <dd className="font-medium text-[#172033] mt-0.5">
                  {tr(item.feeRequested ? 'Yes — reported by user' : 'None reported')}
                </dd>
              </div>
              <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2.5">
                <dt className="text-[#64748B] font-medium">{tr('Placement Cell Sharing')}</dt>
                <dd className="font-medium text-[#172033] mt-0.5">
                  {tr(
                    item.sharedWithPlacementCell
                      ? 'Shared (Consent Recorded)'
                      : 'Private to You'
                  )}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* 2. RISK SUMMARY CARD */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{tr('Risk Summary')}</CardTitle>
              <CardDescription>
                {tr(
                  'Composite score, risk tier, confidence indicator, and plain-language executive summary.'
                )}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <RiskScoreMeter
              score={report.riskScore}
              category={item.riskCategory}
              status={item.status}
              confidence={report.confidence}
              summary={report.summary}
            />

            {item.status === 'failed' && (
              <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#991B1B]">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {tr(
                      item.failureReason ??
                        'This assessment could not finish. Your submission record was preserved so you can submit again.'
                    )}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  onClick={() => navigate('/app/verify')}
                  className="bg-white"
                >
                  {tr('Re-verify Submission')}
                </Button>
              </div>
            )}

            {/* Submitted Evidence Snapshot */}
            {(item.uploadedFileName ||
              item.postingUrl ||
              item.senderDetails ||
              item.appStoreUrlOrPackage ||
              item.textExcerpt) && (
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/80 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#475569]">
                    {tr('Saved Submission Evidence')}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#047857]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {tr('Static inspection only')}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                  {item.uploadedFileName && (
                    <div>
                      <span className="text-[11px] font-medium text-[#64748B] block">
                        {tr('Attached File')}
                      </span>
                      <span className="font-mono text-[12px] text-[#142A4F] break-all">
                        {item.uploadedFileName}
                        {item.uploadedFileSizeBytes
                          ? ` (${formatFileSize(item.uploadedFileSizeBytes)})`
                          : ''}
                      </span>
                    </div>
                  )}
                  {item.senderDetails && (
                    <div>
                      <span className="text-[11px] font-medium text-[#64748B] block">
                        {tr('Sender / Contact')}
                      </span>
                      <span className="font-mono text-[12px] text-[#142A4F] break-all">
                        {item.senderDetails}
                      </span>
                    </div>
                  )}
                  {item.postingUrl && (
                    <div className="sm:col-span-2">
                      <span className="text-[11px] font-medium text-[#64748B] block">
                        {tr('Posting URL')}
                      </span>
                      <span className="font-mono text-[12px] text-[#142A4F] break-all">
                        {item.postingUrl}
                      </span>
                    </div>
                  )}
                  {item.appStoreUrlOrPackage && (
                    <div className="sm:col-span-2">
                      <span className="text-[11px] font-medium text-[#64748B] block">
                        {tr('App Store URL / Package ID')}
                      </span>
                      <span className="font-mono text-[12px] text-[#142A4F] break-all">
                        {item.appStoreUrlOrPackage}
                      </span>
                    </div>
                  )}
                </div>

                {item.textExcerpt && (
                  <div className="pt-2 border-t border-[#E2E8F0]">
                    <span className="text-[11px] font-medium text-[#64748B] block mb-1">
                      {tr('Submitted Text Excerpt')}
                    </span>
                    <p className="text-[13px] text-[#334155] bg-white border border-[#E2E8F0] rounded-md px-3 py-2 leading-relaxed whitespace-pre-wrap">
                      {item.textExcerpt}
                    </p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* 3. DETAILED EVIDENCE & FINDINGS (Positive + Negative + Unable to Determine) */}
        <FindingsSection
          item={item}
          onProvideMoreInfo={() =>
            navigate(item.type === 'loan_app' ? '/app/loan-app-check' : '/app/verify')
          }
        />

        {/* 4. RECOMMENDED NEXT STEPS */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{tr('Recommended Next Steps')}</CardTitle>
              <CardDescription>
                {tr('Practical precautions tailored to this verification type and risk assessment.')}
              </CardDescription>
            </div>
            <FileCheck2 className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
          </CardHeader>
          <CardContent className="space-y-5">
            <ol className="space-y-3">
              {report.recommendedActions.map((action, index) => (
                <li
                  key={action}
                  className="flex items-start gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/60 px-4 py-3"
                >
                  <span className="h-6 w-6 rounded-full bg-[#142A4F] text-white font-mono-tabular text-[12px] font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-[14px] text-[#172033] leading-relaxed">{tr(action)}</span>
                </li>
              ))}
            </ol>

            <div className="pt-3 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#356AE6] hover:underline"
                >
                  <span>{tr('National Cyber Crime Portal (Helpline 1930)')}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {isHighOrCritical && (
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Flag className="h-3.5 w-3.5" />}
                  onClick={() => navigate('/app/community-reports')}
                >
                  {tr('Report Scam to Community')}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* 5. SUBMIT FEEDBACK */}
        <ReportFeedbackCard
          existingFeedback={item.feedback}
          onSubmitFeedback={(entry) => submitReportFeedback(item.id, entry)}
        />

        {/* 6. BOTTOM REPORT ACTIONS BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button
            variant="outline"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate('/app')}
          >
            {tr('Return to Dashboard')}
          </Button>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="outline"
              leftIcon={<Share2 className="h-4 w-4" />}
              onClick={() => setShareOpen(true)}
            >
              {tr('Share Report')}
            </Button>
            <Button
              variant="primary"
              loading={pdfStatus === 'generating'}
              leftIcon={
                pdfStatus === 'done' ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Download className="h-4 w-4" />
                )
              }
              onClick={handleDownloadPdf}
            >
              {tr(pdfStatus === 'done' ? 'PDF Downloaded' : 'Download Report as PDF')}
            </Button>
          </div>
        </div>

        {/* 7. ADVISORY DISCLAIMER (Exact Required Text) */}
        <footer
          aria-label={tr('Advisory disclaimer')}
          className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-4 flex items-start gap-3"
        >
          <ShieldAlert className="h-4.5 w-4.5 text-[#475569] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#475569]">
              {tr('Advisory Disclaimer')}
            </p>
            <p className="text-[13px] text-[#475569] leading-relaxed">{tr(ADVISORY_DISCLAIMER)}</p>
          </div>
        </footer>
      </div>

      {/* Share Report Modal */}
      <ShareReportModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        item={item}
        alreadyShared={Boolean(item.sharedWithPlacementCell)}
        onConfirmSharePlacementCell={() => {
          markReportShared(item.id);
          addExplicitlySharedCase({
            reportId: item.report.id,
            title: item.title,
            entityName: item.entityName,
            riskCategory: item.riskCategory ?? 'unable_to_determine',
            riskScore: item.report.riskScore,
          });
        }}
      />
    </AppLayout>
  );
}
