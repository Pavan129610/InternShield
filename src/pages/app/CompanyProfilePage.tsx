import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  FileSearch,
  Flag,
  Globe,
  HelpCircle,
  Info,
  MapPin,
  Scale,
  ShieldCheck,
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
import { usePlatformData, type CompanyEvidenceItem } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import { ROLE_METADATA } from '../../services/authService';

function renderEvidenceStatus(
  status: CompanyEvidenceItem['status'],
  tr: (en: string, vars?: Record<string, string | number>) => string
) {
  switch (status) {
    case 'verified':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#A7F3D0] bg-[#ECFDF5] text-[#047857] text-[11px] font-medium">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          {tr('Verified (Demo)')}
        </span>
      );
    case 'pending':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#FDE68A] bg-[#FFFBEB] text-[#B45309] text-[11px] font-medium">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {tr('Pending Review')}
        </span>
      );
    case 'warning':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] text-[11px] font-medium">
          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
          {tr('Risk Signal')}
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#CBD5E1] bg-[#F1F5F9] text-[#475569] text-[11px] font-medium">
          <HelpCircle className="h-3 w-3" aria-hidden="true" />
          {tr('Not Provided')}
        </span>
      );
  }
}

export function CompanyProfilePage() {
  const { user } = useAuth();
  const { pathname, navigate } = useRouter();
  const { getCompanyById } = usePlatformData();
  const { tr } = useI18n();

  if (!user) return null;

  const roleMeta = ROLE_METADATA[user.role];
  const match = pathname.match(/^\/app\/company\/([^/]+)$/);
  const companyId = match ? decodeURIComponent(match[1]) : '';
  const company = companyId ? getCompanyById(companyId) : undefined;

  const directoryPath =
    user.role === 'placement_officer'
      ? '/app/recruiter-verification'
      : user.role === 'student'
        ? '/app/verified-recruiters'
        : '/app';

  if (!company) {
    return (
      <AppLayout
        title={tr('Company Profile Not Found')}
        description={tr('The requested organization record was not found in the demonstration directory.')}
        breadcrumbs={[
          { label: 'InternShield', to: '/' },
          { label: tr(roleMeta.label), to: '/app' },
          { label: tr('Company Profile') },
        ]}
        showSearch={false}
      >
        <Card>
          <EmptyState
            icon={<Building2 className="h-5 w-5" />}
            title={tr('Organization not found')}
            description={tr('Return to the directory to browse demonstration organizations and verification records.')}
            action={
              <Button
                variant="primary"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => navigate(directoryPath)}
              >
                {tr('Back to Directory')}
              </Button>
            }
          />
        </Card>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title={company.name}
      description={tr('{industry} · Demonstration Recruiter Profile', { industry: tr(company.industry) })}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr(roleMeta.label), to: '/app' },
        {
          label: tr(
            user.role === 'placement_officer' ? 'Recruiter Verification' : 'Verified Recruiters'
          ),
          to: directoryPath,
        },
        { label: company.id },
      ]}
      showSearch={false}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate(directoryPath)}
          >
            {tr('Back to Directory')}
          </Button>
          {user.role === 'student' && (
            <Button
              variant="accent"
              size="sm"
              leftIcon={<FileSearch className="h-4 w-4" />}
              onClick={() => navigate('/app/verify')}
            >
              {tr('Verify an Offer')}
            </Button>
          )}
          {user.role === 'recruiter' && company.verificationStatus === 'flagged' && (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Scale className="h-4 w-4" />}
              onClick={() => navigate(`/app/appeals?company=${encodeURIComponent(company.id)}`)}
            >
              {tr('Submit Appeal')}
            </Button>
          )}
        </div>
      }
    >
      <div className="max-w-5xl space-y-6">
        {/* Demo Disclosure */}
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Demonstration Company Profile:')}</strong>{' '}
            {tr('This profile displays fictional demonstration verification evidence for prototype evaluation. Real companies are never marked as officially verified without audited corporate proof.')}
          </p>
        </div>

        {/* Profile Overview Card */}
        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <span
                  className={[
                    'h-14 w-14 rounded-xl border font-display text-[20px] font-bold inline-flex items-center justify-center shrink-0',
                    company.verificationStatus === 'flagged'
                      ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                      : company.verificationStatus === 'verified'
                        ? 'bg-[#142A4F] border-[#142A4F] text-white'
                        : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#142A4F]',
                  ].join(' ')}
                  aria-hidden="true"
                >
                  {company.monogram}
                </span>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={company.verificationStatus} size="md" />
                    <span className="font-mono-tabular text-[12px] text-[#64748B]">
                      {company.id}
                    </span>
                  </div>
                  <h2 className="font-display text-[22px] font-semibold text-[#142A4F]">
                    {company.name}
                  </h2>
                  <p className="text-[14px] text-[#64748B] flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>{tr(company.industry)}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {tr(company.headquarters)}
                    </span>
                  </p>
                </div>
              </div>

              {company.verifiedUntil && (
                <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF]/60 px-3.5 py-2.5 text-left sm:text-right shrink-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#1D4ED8]">
                    {tr('Demo Badge Valid Until')}
                  </p>
                  <p className="font-mono-tabular text-[14px] font-semibold text-[#142A4F] mt-0.5">
                    {tr(company.verifiedUntil)}
                  </p>
                </div>
              )}
            </div>

            <p className="text-[14px] text-[#172033] leading-relaxed">{tr(company.summary)}</p>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-[#E2E8F0] text-[13px]">
              <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5">
                <dt className="text-[11px] font-medium text-[#64748B]">{tr('Official Domain')}</dt>
                <dd className="font-mono text-[#142A4F] mt-0.5 flex items-center gap-1.5 break-all">
                  <Globe className="h-3.5 w-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
                  {company.domain}
                </dd>
              </div>
              <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5">
                <dt className="text-[11px] font-medium text-[#64748B]">
                  {tr('Corporate Registration (CIN)')}
                </dt>
                <dd className="font-mono text-[#142A4F] mt-0.5 break-all">{company.cin}</dd>
              </div>
              <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5">
                <dt className="text-[11px] font-medium text-[#64748B]">{tr('Last Reviewed')}</dt>
                <dd className="font-mono-tabular text-[#172033] mt-0.5">{tr(company.lastCheckedAt)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* Available Verification Evidence */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{tr('Available Verification Evidence')}</CardTitle>
              <CardDescription>
                {tr('Checkable indicators supporting this organization’s current registry status.')}
              </CardDescription>
            </div>
            <ShieldCheck className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
          </CardHeader>
          <CardContent className="space-y-3">
            {company.verificationEvidence.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/60 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              >
                <div className="space-y-0.5">
                  <p className="text-[14px] font-semibold text-[#172033]">{tr(item.label)}</p>
                  <p className="text-[13px] text-[#64748B] leading-relaxed">{tr(item.detail)}</p>
                </div>
                <div className="shrink-0">{renderEvidenceStatus(item.status, tr)}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Verified Demo Openings */}
        {company.openings.length > 0 && (
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Published Demonstration Openings')}</CardTitle>
                <CardDescription>
                  {tr('Sample internships and entry-level roles linked to this verified demo profile.')}
                </CardDescription>
              </div>
              <Briefcase className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {company.openings.map((opening) => (
                <div
                  key={opening.id}
                  className="rounded-lg border border-[#E2E8F0] bg-white p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#356AE6] bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 rounded">
                      {tr(opening.type)}
                    </span>
                    <span className="font-mono-tabular text-[12px] text-[#64748B]">
                      {opening.id}
                    </span>
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-[#142A4F]">
                    {tr(opening.title)}
                  </h3>
                  <p className="text-[13px] text-[#64748B]">
                    {tr(opening.location)} ·{' '}
                    <span className="font-medium text-[#172033]">{tr(opening.stipend)}</span>
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Contextual Action Footer */}
        <Card padding="md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[14px] font-semibold text-[#142A4F]">
                {company.verificationStatus === 'flagged'
                  ? tr('Flagged Entity Notice & Appeal Process')
                  : tr('Received an offer or message claiming to be from this company?')}
              </p>
              <p className="text-[13px] text-[#64748B] leading-relaxed">
                {company.verificationStatus === 'flagged'
                  ? tr('Students should avoid sharing fees or personal documents. Authorized representatives disputing a watchlist entry may submit an appeal with supporting documentation.')
                  : tr('Even for verified organizations, impersonators can spoof company names. Always verify the exact sender domain and offer document.')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {user.role === 'student' && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Flag className="h-3.5 w-3.5" />}
                    onClick={() => navigate('/app/community-reports')}
                  >
                    {tr('Report Scam')}
                  </Button>
                  <Button
                    variant="accent"
                    size="sm"
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    onClick={() => navigate('/app/verify')}
                  >
                    {tr('Verify Offer')}
                  </Button>
                </>
              )}
              {user.role === 'recruiter' && (
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Scale className="h-3.5 w-3.5" />}
                  onClick={() => navigate(`/app/appeals?company=${encodeURIComponent(company.id)}`)}
                >
                  {tr('Open Appeals Flow')}
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
