import {
  ArrowRight,
  BellRing,
  Building2,
  FileCheck2,
  Lock,
  Megaphone,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatCard,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';

export function PlacementDashboardPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const {
    campusAlerts,
    companies,
    applications,
    sharedCampusCases,
    campusVettingDecisions,
    anonymizedCampusAnalytics,
  } = usePlatformData();
  const { navigate } = useRouter();

  if (!user) return null;

  const totalCampusChecks = anonymizedCampusAnalytics.totalVerifications;
  const highAndCritical = anonymizedCampusAnalytics.highAndCriticalCount;
  const highCriticalPct =
    totalCampusChecks > 0 ? Math.round((highAndCritical / totalCampusChecks) * 100) : 0;

  const pendingRecruiterChecks = companies.filter(
    (c) => c.verificationStatus === 'pending' || c.verificationStatus === 'flagged'
  );
  const pendingApplicationsCount = applications.filter(
    (a) => a.status === 'Submitted' || a.status === 'Under Review'
  ).length;

  const riskDistributionData = anonymizedCampusAnalytics.riskDistribution.map((entry) => ({
    ...entry,
    label: tr(entry.label),
  }));

  const scamCategoryTrendsData = anonymizedCampusAnalytics.scamCategoryTrends.map((entry) => ({
    ...entry,
    category: tr(entry.category),
  }));

  return (
    <AppLayout
      title={tr('Placement Cell Safety Dashboard')}
      description={tr(
        '{institution} — Anonymized campus verification insights, recruiter vetting, and consented student cases.',
        { institution: user.institution ?? tr('Campus Placement Cell') }
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Placement Cell') },
      ]}
      showSearch={false}
      actions={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/app/recruiter-verification')}
          >
            {tr('Vet Recruiters')}
          </Button>
          <Button
            variant="accent"
            size="sm"
            leftIcon={<Megaphone className="h-4 w-4" />}
            onClick={() => navigate('/app/advisories')}
          >
            {tr('Broadcast Advisory')}
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Strict Anonymization & Privacy Boundary Banner */}
        <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3.5 flex items-start gap-2.5 text-[12px] text-[#065F46]">
          <Lock className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Live Anonymized Campus Aggregates:')}</strong>{' '}
            {tr(
              'Counts and charts below are computed live from centralized platform records with all student identities and unshared documents stripped. Individual cases appear only when a student explicitly consents to share them.'
            )}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label={tr('Total Campus Verifications')}
            value={totalCampusChecks}
            helperText={tr('Live anonymized campus-wide aggregate')}
            icon={<ShieldCheck className="h-4 w-4 text-[#356AE6]" />}
          />
          <StatCard
            label={tr('High & Critical Risk Flags')}
            value={highAndCritical}
            helperText={tr('{pct}% of campus verifications', { pct: highCriticalPct })}
            icon={<ShieldAlert className="h-4 w-4 text-[#DC2626]" />}
          />
          <StatCard
            label={tr('Student-Shared Cases')}
            value={sharedCampusCases.length}
            helperText={tr('Explicit student consent recorded')}
            icon={<FileCheck2 className="h-4 w-4 text-[#059669]" />}
          />
          <StatCard
            label={tr('Active Campus Alerts')}
            value={campusAlerts.length}
            helperText={tr('{count} recruiter apps in review', {
              count: pendingApplicationsCount,
            })}
            icon={<BellRing className="h-4 w-4 text-[#D97706]" />}
          />
        </div>

        {/* Charts Row: Aggregate Risk Distribution + Scam Category Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-6">
            <CardHeader>
              <div>
                <CardTitle>{tr('Aggregate Risk Distribution')}</CardTitle>
                <CardDescription>
                  {tr('Live anonymized breakdown across {count} campus verification checks.', {
                    count: totalCampusChecks,
                  })}
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                onClick={() => navigate('/app/campus-insights')}
              >
                {tr('Full Insights')}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={riskDistributionData}
                    margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: '#64748B', fontSize: 12 }}
                      axisLine={{ stroke: '#E2E8F0' }}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: '#64748B', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: '#F8FAFC' }}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E2E8F0',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" name={tr('Count')} radius={[6, 6, 0, 0]} maxBarSize={46}>
                      {riskDistributionData.map((entry) => (
                        <Cell key={entry.category} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-6">
            <CardHeader>
              <div>
                <CardTitle>{tr('Scam Category Trends')}</CardTitle>
                <CardDescription>
                  {tr(
                    'Live anonymized distribution across {count} community scam reports.',
                    { count: anonymizedCampusAnalytics.totalCommunityReports }
                  )}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={scamCategoryTrendsData}
                    layout="vertical"
                    margin={{ top: 8, right: 20, left: 16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fill: '#64748B', fontSize: 12 }}
                      axisLine={{ stroke: '#E2E8F0' }}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="category"
                      width={158}
                      tick={{ fill: '#172033', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: '#F8FAFC' }}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E2E8F0',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar
                      dataKey="count"
                      name={tr('Reports')}
                      fill="#356AE6"
                      radius={[0, 6, 6, 0]}
                      barSize={20}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Operational Row: Shared Cases + Recruiter Vetting + Recent Campus Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Student-Shared Cases */}
          <Card className="lg:col-span-6">
            <CardHeader>
              <div>
                <CardTitle>
                  {tr('Student-Shared Cases ({count})', { count: sharedCampusCases.length })}
                </CardTitle>
                <CardDescription>
                  {tr('Individual reports explicitly shared by students with recorded consent.')}
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/app/shared-cases')}
              >
                {tr('Review All')}
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-[#E2E8F0]">
                {sharedCampusCases.slice(0, 3).map((item) => (
                  <div
                    key={item.caseId}
                    className="p-4 flex items-start justify-between gap-3 hover:bg-[#F8FAFC]/80 transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-mono-tabular font-semibold text-[#142A4F]">
                          {item.caseId}
                        </span>
                        <StatusBadge status={item.riskCategory} />
                        <span className="text-[#047857] font-medium">
                          {tr('Consent Recorded')}
                        </span>
                      </div>
                      <p className="text-[14px] font-semibold text-[#142A4F] truncate">
                        {tr(item.title)}
                      </p>
                      <p className="text-[12px] text-[#64748B] truncate">
                        {item.entityName} · {tr(item.followUpStatus)}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-[13px] font-bold text-[#142A4F] shrink-0">
                      {item.riskScore !== null ? `${item.riskScore}/100` : tr('N/A')}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recruiter Verification Requests */}
          <Card className="lg:col-span-6">
            <CardHeader>
              <div>
                <CardTitle>{tr('Recruiter Verification & Vetting')}</CardTitle>
                <CardDescription>
                  {tr('Organizations requiring institutional review before campus hiring drives.')}
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/app/recruiter-verification')}
              >
                {tr('Open Directory')}
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-[#E2E8F0]">
                {pendingRecruiterChecks.slice(0, 3).map((company) => {
                  const decision = campusVettingDecisions[company.id];
                  return (
                    <div
                      key={company.id}
                      className="p-4 flex items-center justify-between gap-3 hover:bg-[#F8FAFC]/80 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="h-9 w-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] font-display text-[13px] font-bold text-[#142A4F] inline-flex items-center justify-center shrink-0">
                          {company.monogram}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-[#142A4F] truncate">
                            {company.name}
                          </p>
                          <p className="text-[12px] text-[#64748B] truncate">
                            <span className="font-mono">{company.domain}</span> · {tr('Campus:')}{' '}
                            {decision?.status ? tr(decision.status) : tr('Not Vetted Yet')}
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={company.verificationStatus} />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Campus Alerts */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{tr('Recent Campus Alerts & Broadcasts')}</CardTitle>
              <CardDescription>
                {tr('Live safety notices visible to students across campus.')}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/app/campus-alerts')}
              >
                {tr('View Alert Feed')}
              </Button>
              <Button
                variant="accent"
                size="sm"
                onClick={() => navigate('/app/advisories')}
              >
                {tr('Manage Advisories')}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {campusAlerts.slice(0, 4).map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={alert.severity} />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        {tr(alert.scope)}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-[#64748B]">
                      {tr(alert.date)}
                    </span>
                  </div>
                  <p className="text-[14px] font-semibold text-[#142A4F] leading-snug">
                    {tr(alert.title)}
                  </p>
                  <p className="text-[12px] text-[#64748B] line-clamp-2 leading-relaxed">
                    {tr(alert.description)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 flex items-center gap-2.5 text-[12px] text-[#64748B]">
          <Building2 className="h-4 w-4 text-[#356AE6] shrink-0" aria-hidden="true" />
          <span>
            {tr(
              'Campus insights are strictly advisory and aggregated above minimum cohort size (k ≥ 15) to protect student privacy.'
            )}
          </span>
        </div>
      </div>
    </AppLayout>
  );
}
