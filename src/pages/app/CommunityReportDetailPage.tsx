import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  ChevronRight,
  ExternalLink,
  EyeOff,
  FileText,
  Flag,
  Info,
  Lock,
  ShieldAlert,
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
import { useAuth } from '../../context/AuthContext';
import {
  usePlatformData,
  type ModerationStatus,
} from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import { formatFileSize } from '../../utils/verificationValidation';

function renderModerationBadge(
  status: ModerationStatus,
  tr: (en: string, vars?: Record<string, string | number>) => string
) {
  switch (status) {
    case 'Confirmed':
      return <StatusBadge status="completed" label={tr('Moderated · Confirmed')} size="md" />;
    case 'Under Review':
      return <StatusBadge status="analyzing" label={tr('Under Review')} size="md" />;
    case 'Rejected':
      return <StatusBadge status="failed" label={tr('Not Published')} size="md" />;
    default:
      return <StatusBadge status="pending" label={tr('Pending Moderation')} size="md" />;
  }
}

export function CommunityReportDetailPage() {
  const { user } = useAuth();
  const { pathname, navigate } = useRouter();
  const { getCommunityReportById } = usePlatformData();
  const { tr } = useI18n();

  if (!user) return null;

  const match = pathname.match(/^\/app\/community-reports\/([^/]+)$/);
  const reportId = match ? decodeURIComponent(match[1]) : '';
  const report = reportId ? getCommunityReportById(reportId) : undefined;

  if (!report) {
    return (
      <AppLayout
        title={tr('Community Report Unavailable')}
        description={tr('This report does not exist, is pending moderation for another user, or is restricted for your role.')}
        breadcrumbs={[
          { label: 'InternShield', to: '/' },
          { label: tr('Student'), to: '/app' },
          { label: tr('Community Reports'), to: '/app/community-reports' },
          { label: tr('Report Details') },
        ]}
        showSearch={false}
      >
        <Card>
          <EmptyState
            icon={<Flag className="h-5 w-5" />}
            title={tr('Report not accessible')}
            description={tr('Only moderated community warnings and your own pending reports can be viewed.')}
            action={
              <Button
                variant="primary"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => navigate('/app/community-reports')}
              >
                {tr('Back to Community Reports')}
              </Button>
            }
          />
        </Card>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title={tr('Community Scam Report Details')}
      description={`${report.id} · ${tr(report.category)}`}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Student'), to: '/app' },
        { label: tr('Community Reports'), to: '/app/community-reports' },
        { label: report.id },
      ]}
      showSearch={false}
      actions={
        <Button
          variant="outline"
          size="sm"
          leftIcon={<ArrowLeft className="h-4 w-4" />}
          onClick={() => navigate('/app/community-reports')}
        >
          {tr('Back to Community Reports')}
        </Button>
      }
    >
      <div className="max-w-4xl space-y-6">
        {/* Demo / Moderation Notice */}
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            {report.moderationStatus === 'Confirmed' ? (
              <>
                <strong className="font-semibold">{tr('Moderated Demonstration Warning:')}</strong>{' '}
                {tr('This summary represents a moderated demonstration scam pattern published to educate students. Always verify independently before acting.')}
              </>
            ) : (
              <>
                <strong className="font-semibold">{tr('Private Unmoderated Submission:')}</strong>{' '}
                {tr('This report is currently')} <strong>{tr(report.moderationStatus)}</strong>{' '}
                {tr('and is visible only to you and platform moderators. It is not published to the public community feed.')}
              </>
            )}
          </p>
        </div>

        {/* Report Header & Summary */}
        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tabular text-[12px] font-semibold px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#142A4F]">
                    {report.id}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#F1F5F9] border border-[#E2E8F0] text-[12px] font-medium text-[#475569]">
                    {tr(report.category)}
                  </span>
                  {renderModerationBadge(report.moderationStatus, tr)}
                </div>

                <h2 className="font-display text-[22px] font-semibold text-[#142A4F] leading-snug">
                  {tr(report.title)}
                </h2>
                <p className="text-[14px] text-[#64748B]">
                  {tr('Reported entity / pattern:')}{' '}
                  <span className="font-medium text-[#172033]">{report.targetEntity}</span>
                </p>
              </div>

              <div className="text-left sm:text-right text-[12px] text-[#64748B] space-y-1">
                <p className="inline-flex items-center gap-1.5 font-mono-tabular text-[#172033] font-medium">
                  <Calendar className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                  {tr(report.submittedDate)}
                </p>
                <p>{tr('Scope: {scope}', { scope: tr(report.affectedScope) })}</p>
              </div>
            </div>

            {/* Reporter Privacy Strip */}
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="inline-flex items-center gap-2 font-medium text-[#142A4F]">
                {report.anonymous ? (
                  <>
                    <EyeOff className="h-4 w-4 text-[#356AE6]" aria-hidden="true" />
                    {tr('Reporter: Anonymous Student Reporter')}
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                    {tr('Reporter: Verified Campus Student (Identity Protected)')}
                  </>
                )}
              </span>
              <span className="text-[#64748B]">
                {tr('Personal reporter details are never disclosed to users, recruiters, or institutions.')}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#475569]">
                {tr('Incident Description')}
              </h3>
              <p className="text-[14px] text-[#172033] leading-relaxed whitespace-pre-wrap">
                {tr(report.description)}
              </p>
            </div>

            {(report.evidenceSummary || report.evidenceFileName) && (
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/80 p-4 space-y-2">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#475569]">
                  {tr('Supporting Evidence')}
                </h3>
                {report.evidenceSummary && (
                  <p className="text-[13px] text-[#172033] leading-relaxed">
                    {tr(report.evidenceSummary)}
                  </p>
                )}
                {report.evidenceFileName && (
                  <p className="text-[12px] text-[#475569] inline-flex items-center gap-1.5 font-mono">
                    <FileText className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    <span>{report.evidenceFileName}</span>
                    {report.evidenceFileSizeBytes && (
                      <span className="text-[#64748B]">
                        ({formatFileSize(report.evidenceFileSizeBytes)})
                      </span>
                    )}
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Key Scam Indicators */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{tr('Observed Warning Indicators')}</CardTitle>
              <CardDescription>
                {tr('Red flags highlighted in this report to help students spot similar patterns.')}
              </CardDescription>
            </div>
            <ShieldAlert className="h-4 w-4 text-[#DC2626] mt-1 shrink-0" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {report.keyIndicators.map((ind) => (
                <li
                  key={ind}
                  className="flex items-start gap-2.5 text-[14px] text-[#172033] leading-relaxed"
                >
                  <AlertCircle
                    className="h-4 w-4 text-[#D97706] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{tr(ind)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Recommended Precautions & Cybercrime Hand-off */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{tr('Recommended Precautions')}</CardTitle>
              <CardDescription>
                {tr('Practical steps to protect yourself if you encounter a similar approach.')}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2.5">
              {report.recommendedPrecautions.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2 text-[14px] text-[#172033] leading-relaxed"
                >
                  <ChevronRight
                    className="h-4 w-4 text-[#356AE6] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{tr(step)}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/app/campus-alerts')}
              >
                {tr('Open Guided Cybercrime Hand-off')}
              </Button>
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
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
