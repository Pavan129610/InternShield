import { Lock, ShieldAlert, TrendingUp, Users } from 'lucide-react';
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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  StatCard,
  type DataTableColumn,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';

interface CategoryAggregateRow {
  id: string;
  category: string;
  reportCount: number;
  shareLabel: string;
  advisoryGuidance: string;
}

const CATEGORY_GUIDANCE: Record<string, string> = {
  'Fraudulent job offers': 'Verify sender corporate domains and never pay laptop or seat deposits.',
  'Fake internships': 'Distinguish paid certification bundles from legitimate salaried internships.',
  'Predatory loan apps': 'Check RBI-regulated NBFC disclosure and avoid side-loaded APK files.',
  'Suspicious recruiters': 'Never share bank OTPs or unmasked ID proofs over private chat apps.',
  'Other employment-related scams': 'Report prepaid task wallet schemes immediately on Helpline 1930.',
};

export function PlacementCampusInsightsPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const { anonymizedCampusAnalytics, sharedCampusCases, campusAlerts } = usePlatformData();

  if (!user) return null;

  const topScamCategoryRaw =
    [...anonymizedCampusAnalytics.scamCategoryTrends].sort((a, b) => b.count - a.count)[0]
      ?.category ?? 'None recorded';
  const topScamCategory = tr(topScamCategoryRaw);

  const totalReports = Math.max(1, anonymizedCampusAnalytics.totalCommunityReports);

  const categoryRows: CategoryAggregateRow[] = anonymizedCampusAnalytics.scamCategoryTrends.map(
    (entry, idx) => ({
      id: `cat-${idx}`,
      category: tr(entry.category),
      reportCount: entry.count,
      shareLabel: tr('{pct}% of reports', {
        pct: Math.round((entry.count / totalReports) * 100),
      }),
      advisoryGuidance: tr(
        CATEGORY_GUIDANCE[entry.category] ??
          'Remind students to verify opportunities independently before sharing personal data.'
      ),
    })
  );

  const typeBreakdownData = anonymizedCampusAnalytics.typeBreakdown.map((entry) => ({
    ...entry,
    typeLabel: tr(entry.typeLabel),
  }));

  const riskDistributionData = anonymizedCampusAnalytics.riskDistribution.map((entry) => ({
    ...entry,
    label: tr(entry.label),
  }));

  const columns: DataTableColumn<CategoryAggregateRow>[] = [
    {
      key: 'category',
      header: tr('Anonymized Threat Category'),
      sortable: true,
      sortValue: (row) => row.category,
      render: (row) => <span className="font-medium text-[#142A4F]">{row.category}</span>,
    },
    {
      key: 'reportCount',
      header: tr('Submitted Reports'),
      align: 'right',
      numeric: true,
      sortable: true,
      sortValue: (row) => row.reportCount,
      render: (row) => (
        <span className="font-mono-tabular font-semibold text-[#142A4F]">{row.reportCount}</span>
      ),
    },
    {
      key: 'shareLabel',
      header: tr('Category Share'),
      render: (row) => (
        <span className="font-mono-tabular text-[13px] text-[#356AE6] font-medium">
          {row.shareLabel}
        </span>
      ),
    },
    {
      key: 'advisoryGuidance',
      header: tr('Recommended Campus Guidance'),
      render: (row) => <span className="text-[13px] text-[#475569]">{row.advisoryGuidance}</span>,
    },
  ];

  return (
    <AppLayout
      title={tr('Campus Insights')}
      description={tr(
        'Live anonymized fraud protection analytics derived from centralized campus records.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Placement Cell'), to: '/app' },
        { label: tr('Campus Insights') },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3.5 flex items-start gap-2.5 text-[12px] text-[#065F46]">
          <Lock className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Strict Anonymization Boundary:')}</strong>{' '}
            {tr(
              'Every chart and count below is aggregated live from centralized demonstration records with all student identities, emails, and private document contents excluded. Individual reports are only accessible in Shared Cases when explicitly shared by a student.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label={tr('Total Campus Verifications')}
            value={anonymizedCampusAnalytics.totalVerifications}
            helperText={tr('{count} High/Critical risk flags', {
              count: anonymizedCampusAnalytics.highAndCriticalCount,
            })}
            icon={<TrendingUp className="h-4 w-4 text-[#356AE6]" />}
          />
          <StatCard
            label={tr('Top Reported Scam Category')}
            value={topScamCategory}
            helperText={tr('{count} total anonymized reports', {
              count: anonymizedCampusAnalytics.totalCommunityReports,
            })}
            icon={<ShieldAlert className="h-4 w-4 text-[#DC2626]" />}
          />
          <StatCard
            label={tr('Active Advisories & Shared Cases')}
            value={`${campusAlerts.length} / ${sharedCampusCases.length}`}
            helperText={tr('Active alerts / Consented shared cases')}
            icon={<Users className="h-4 w-4 text-[#142A4F]" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-6">
            <CardHeader>
              <div>
                <CardTitle>{tr('Campus Verifications by Submission Type')}</CardTitle>
                <CardDescription>
                  {tr(
                    'Live anonymized breakdown across offer letters, job postings, recruiter messages, and loan apps.'
                  )}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={typeBreakdownData}
                    margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis
                      dataKey="typeLabel"
                      tick={{ fill: '#64748B', fontSize: 11 }}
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
                    <Bar
                      dataKey="count"
                      name={tr('Verifications')}
                      fill="#142A4F"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={44}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-6">
            <CardHeader>
              <div>
                <CardTitle>{tr('Campus Risk Severity Distribution')}</CardTitle>
                <CardDescription>
                  {tr('Live anonymized counts of Low, Medium, High, and Critical assessments.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={riskDistributionData}
                    margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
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
                    <Bar
                      dataKey="count"
                      name={tr('Assessments')}
                      radius={[6, 6, 0, 0]}
                      maxBarSize={44}
                    >
                      {riskDistributionData.map((entry) => (
                        <Cell key={entry.category} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-2">
          <div>
            <h2 className="font-display text-[16px] font-semibold text-[#142A4F]">
              {tr('Anonymized Scam Category Breakdown')}
            </h2>
            <p className="text-[13px] text-[#64748B]">
              {tr(
                'Aggregated live from centralized community scam reports to inform student safety advisories.'
              )}
            </p>
          </div>
          <DataTable
            data={categoryRows}
            columns={columns}
            rowKey={(row) => row.id}
            searchable
            searchPlaceholder={tr('Search category or campus guidance...')}
            searchFilter={(row, q) =>
              row.category.toLowerCase().includes(q) ||
              row.advisoryGuidance.toLowerCase().includes(q)
            }
          />
        </div>
      </div>
    </AppLayout>
  );
}
