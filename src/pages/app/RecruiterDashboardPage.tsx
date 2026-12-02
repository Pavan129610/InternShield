import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  ClipboardCheck,
  FileCheck2,
  Globe,
  Lock,
  MessageSquareWarning,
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
  StatCard,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';

export function RecruiterDashboardPage() {
  const { user } = useAuth();
  const {
    getRecruiterCompany,
    applications,
    appeals,
    recruiterVerificationInquiries,
  } = usePlatformData();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  if (!user) return null;

  const company = getRecruiterCompany(user);
  const isVerified = company.verificationStatus === 'verified';

  const myApplications = applications.filter(
    (app) =>
      app.submittedByUserId === user.id ||
      app.companyName.toLowerCase() === company.name.toLowerCase().replace(/\s*\(demo\)$/i, '')
  );
  const latestApplication = myApplications[0];

  const myAppeals = appeals.filter(
    (a) =>
      a.submittedByUserId === user.id ||
      a.organizationName.toLowerCase() === company.name.toLowerCase()
  );

  const myInquiries = recruiterVerificationInquiries.filter(
    (inq) =>
      inq.companyName.toLowerCase() === company.name.toLowerCase().replace(/\s*\(demo\)$/i, '')
  );

  return (
    <AppLayout
      title={tr('Recruiter Trust Portal')}
      description={tr(
        'Manage {name} verification status, public company profile, demonstration openings, and appeals.',
        { name: company.name }
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Recruiter Portal') },
      ]}
      showSearch={false}
      actions={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/app/company-profile')}
          >
            {tr('Edit Company Profile')}
          </Button>
          <Button
            variant="accent"
            size="sm"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/app/published-openings')}
          >
            {tr('Publish Opening')}
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Strict Verification Status Banner */}
        <Card>
          <CardContent className="p-5 sm:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div
                  className={[
                    'h-12 w-12 rounded-lg border flex items-center justify-center font-display text-[17px] font-bold shrink-0',
                    isVerified
                      ? 'bg-[#142A4F] border-[#142A4F] text-white'
                      : company.verificationStatus === 'flagged'
                        ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                        : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#142A4F]',
                  ].join(' ')}
                  aria-hidden="true"
                >
                  {company.monogram}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-[18px] font-semibold text-[#142A4F]">
                      {company.name}
                    </h2>
                    <StatusBadge
                      status={company.verificationStatus}
                      label={tr(
                        isVerified
                          ? 'Verified Recruiter (Demo)'
                          : company.verificationStatus === 'pending'
                            ? 'Verification Pending'
                            : company.verificationStatus === 'flagged'
                              ? 'Watchlist Flagged'
                              : 'Unverified Organization'
                      )}
                    />
                  </div>
                  <p className="text-[13px] text-[#64748B] leading-relaxed">
                    {isVerified
                      ? tr(
                          'Documentary registration and official domain ({domain}) verified through {date} (Demonstration status).',
                          {
                            domain: company.domain,
                            date: tr(company.verifiedUntil ?? 'Dec 2026'),
                          }
                        )
                      : tr(
                          'Your organization is not yet verified. Unverified recruiter profiles and openings never display a Verified Recruiter badge until administrator review is completed.'
                        )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {!isVerified && (
                  <Button
                    variant="accent"
                    size="sm"
                    onClick={() => navigate('/app/verification-application')}
                  >
                    {tr('Submit Verification Documents')}
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/app/company/${encodeURIComponent(company.id)}`)}
                >
                  {tr('View Directory Listing')}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPI Stat Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label={tr('Organization Status')}
            value={tr(
              isVerified
                ? 'Verified'
                : company.verificationStatus === 'pending'
                  ? 'Pending'
                  : company.verificationStatus === 'flagged'
                    ? 'Flagged'
                    : 'Unverified'
            )}
            helperText={
              isVerified
                ? tr('Valid until {date}', { date: tr(company.verifiedUntil ?? 'Dec 2026') })
                : tr('No verified badge displayed')
            }
            icon={
              isVerified ? (
                <BadgeCheck className="h-4 w-4 text-[#356AE6]" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-[#D97706]" />
              )
            }
          />
          <StatCard
            label={tr('Published Demo Openings')}
            value={company.openings.length}
            helperText={tr(
              isVerified
                ? 'Listed with Verified Recruiter badge'
                : 'Listed as Unverified until approved'
            )}
            icon={<Briefcase className="h-4 w-4 text-[#142A4F]" />}
          />
          <StatCard
            label={tr('Verification Requests')}
            value={myInquiries.length}
            helperText={tr('Anonymized domain & drive checks')}
            icon={<ClipboardCheck className="h-4 w-4 text-[#356AE6]" />}
          />
          <StatCard
            label={tr('Appeals Tracked')}
            value={myAppeals.length}
            helperText={
              myAppeals[0]
                ? tr('Latest: {status}', { status: tr(myAppeals[0].status) })
                : tr('No open appeals filed')
            }
            icon={<MessageSquareWarning className="h-4 w-4 text-[#64748B]" />}
          />
        </div>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Company Profile Summary + Published Openings */}
          <div className="lg:col-span-7 space-y-6">
            {/* Company Profile Summary */}
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{tr('Company Profile Summary')}</CardTitle>
                  <CardDescription>
                    {tr('Details displayed to students and Placement Cells in the directory.')}
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/app/company-profile')}
                >
                  {tr('Edit Profile')}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-[13px] text-[#475569] leading-relaxed">{tr(company.summary)}</p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {tr('Official Domain')}
                    </dt>
                    <dd className="font-mono text-[#142A4F] font-medium mt-1 flex items-center gap-1.5">
                      <Globe className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
                      {company.domain}
                    </dd>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {tr('Corporate Registration (CIN)')}
                    </dt>
                    <dd className="font-mono text-[#142A4F] font-medium mt-1">{tr(company.cin)}</dd>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {tr('Industry')}
                    </dt>
                    <dd className="text-[#172033] font-medium mt-1">{tr(company.industry)}</dd>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {tr('Headquarters')}
                    </dt>
                    <dd className="text-[#172033] font-medium mt-1">{tr(company.headquarters)}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            {/* Published Openings Preview */}
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>
                    {tr('Published Demonstration Openings ({count})', {
                      count: company.openings.length,
                    })}
                  </CardTitle>
                  <CardDescription>
                    {tr('Manage internship and entry-level roles associated with your organization.')}
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/app/published-openings')}
                >
                  {tr('Manage Openings')}
                </Button>
              </CardHeader>
              <CardContent>
                {company.openings.length === 0 ? (
                  <EmptyState
                    icon={<Briefcase className="h-5 w-5" />}
                    title={tr('No published openings yet')}
                    description={tr('Publish a demonstration internship or graduate opening for students and campus Placement Cells.')}
                    action={
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={() => navigate('/app/published-openings')}
                      >
                        {tr('Publish First Opening')}
                      </Button>
                    }
                  />
                ) : (
                  <div className="space-y-2.5">
                    {company.openings.slice(0, 3).map((opening) => (
                      <div
                        key={opening.id}
                        className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[14px] font-semibold text-[#142A4F]">
                              {tr(opening.title)}
                            </p>
                            {isVerified ? (
                              <StatusBadge status="verified" label={tr('Verified Recruiter')} />
                            ) : (
                              <StatusBadge status="unverified" label={tr('Unverified Listing')} />
                            )}
                          </div>
                          <p className="text-[12px] text-[#64748B] mt-1">
                            {tr(opening.type)} · {tr(opening.location)}
                          </p>
                        </div>
                        <span className="font-mono-tabular text-[13px] font-semibold text-[#142A4F] shrink-0">
                          {tr(opening.stipend)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Verification Application, Verification Requests, Appeal Status */}
          <div className="lg:col-span-5 space-y-6">
            {/* Verification Application Card */}
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{tr('Verification Application')}</CardTitle>
                  <CardDescription>
                    {tr('Documentary review status for Verified Recruiter eligibility.')}
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/app/verification-application')}
                >
                  {tr('Open')}
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {latestApplication ? (
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-[12px] font-semibold text-[#142A4F]">
                        {latestApplication.id}
                      </span>
                      <StatusBadge
                        status={
                          latestApplication.status === 'Approved'
                            ? 'verified'
                            : latestApplication.status === 'Rejected'
                              ? 'failed'
                              : 'pending'
                        }
                        label={tr(latestApplication.status)}
                      />
                    </div>
                    <p className="text-[13px] font-medium text-[#172033]">
                      {latestApplication.supportingDocumentName}
                    </p>
                    <p className="text-[12px] text-[#64748B]">
                      {tr('Submitted {date}', { date: tr(latestApplication.submittedDate) })} ·{' '}
                      {latestApplication.workEmail}
                    </p>
                    {latestApplication.reviewerNote && (
                      <p className="text-[12px] text-[#475569] border-t border-[#E2E8F0] pt-2 mt-2">
                        {tr('Reviewer note:')} {tr(latestApplication.reviewerNote)}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-[#142A4F] font-medium text-[13px]">
                      <FileCheck2 className="h-4 w-4 text-[#356AE6]" aria-hidden="true" />
                      {tr('No application submitted yet')}
                    </div>
                    <p className="text-[12px] text-[#64748B] leading-relaxed">
                      {tr('Submit incorporation proof and verify your official corporate email domain to apply for a Verified Recruiter badge.')}
                    </p>
                    <Button
                      variant="accent"
                      size="sm"
                      onClick={() => navigate('/app/verification-application')}
                    >
                      {tr('Start Verification Application')}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Verification Requests (Strictly Anonymized) */}
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{tr('Verification Requests')}</CardTitle>
                  <CardDescription>
                    {tr('Anonymized domain and campus vetting checks referencing your organization.')}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 flex items-start gap-2 text-[11px] text-[#64748B]">
                  <Lock className="h-3.5 w-3.5 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {tr('Privacy enforced: individual student identities and private student reports are never visible to recruiters.')}
                  </span>
                </div>

                {myInquiries.length === 0 ? (
                  <p className="text-[13px] text-[#64748B] py-2">
                    {tr('No anonymized verification checks recorded for this organization yet.')}
                  </p>
                ) : (
                  <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg">
                    {myInquiries.map((inq) => (
                      <div key={inq.id} className="p-3.5 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold text-[#142A4F]">
                            {tr(inq.checkType)}
                          </span>
                          <span className="font-mono-tabular text-[11px] text-[#64748B]">
                            {tr(inq.date)}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#64748B]">{tr(inq.requesterScope)}</p>
                        <p className="text-[12px] font-medium text-[#047857] flex items-center gap-1">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {tr(inq.outcome)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Appeal Status Summary */}
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{tr('Appeal Status')}</CardTitle>
                  <CardDescription>
                    {tr('Dispute misattribution or request watchlist review.')}
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate('/app/appeals')}>
                  {tr('Appeals')}
                </Button>
              </CardHeader>
              <CardContent>
                {myAppeals.length === 0 ? (
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[13px] text-[#64748B] leading-relaxed">
                      {tr('No active watchlist appeals. If your domain or brand is impersonated or flagged in error, you can submit an appeal with supporting proof.')}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {myAppeals.slice(0, 2).map((appeal) => (
                      <div
                        key={appeal.id}
                        className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tabular text-[12px] font-semibold text-[#142A4F]">
                            {appeal.id}
                          </span>
                          <StatusBadge
                            status={
                              appeal.status === 'Resolved — Reinstated'
                                ? 'completed'
                                : appeal.status === 'Upheld'
                                  ? 'flagged'
                                  : 'pending'
                            }
                            label={tr(appeal.status)}
                          />
                        </div>
                        <p className="text-[13px] font-medium text-[#172033]">{tr(appeal.reason)}</p>
                        <p className="text-[11px] text-[#64748B]">
                          {tr('Domain:')} <span className="font-mono">{appeal.officialDomain}</span> ·{' '}
                          {tr('Submitted {date}', { date: tr(appeal.submittedDate) })}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer Demo Notice */}
        <div className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 flex items-center justify-between gap-3 text-[12px] text-[#64748B]">
          <span className="inline-flex items-center gap-2">
            <Building2 className="h-4 w-4 text-[#356AE6]" aria-hidden="true" />
            {tr('Demonstration recruiter workspace. Verification decisions require administrator review before any Verified badge is shown.')}
          </span>
          <span className="font-mono-tabular text-[11px] shrink-0">ID: {company.id}</span>
        </div>
      </div>
    </AppLayout>
  );
}
