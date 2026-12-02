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
import { BarChart3 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, EmptyState } from '../ui';
import type { StudentVerificationItem } from '../../context/StudentDataContext';
import { useI18n } from '../../i18n/I18nContext';

interface RiskOverviewChartProps {
  verifications: StudentVerificationItem[];
}

interface BucketRow {
  key: 'low' | 'medium' | 'high' | 'critical';
  label: string;
  count: number;
  color: string;
}

export function RiskOverviewChart({ verifications }: RiskOverviewChartProps) {
  const { tr } = useI18n();

  const completed = verifications.filter(
    (item) =>
      item.status === 'completed' &&
      (item.riskCategory === 'low' ||
        item.riskCategory === 'medium' ||
        item.riskCategory === 'high' ||
        item.riskCategory === 'critical')
  );

  const buckets: BucketRow[] = [
    {
      key: 'low',
      label: tr('Low'),
      count: completed.filter((v) => v.riskCategory === 'low').length,
      color: '#059669',
    },
    {
      key: 'medium',
      label: tr('Medium'),
      count: completed.filter((v) => v.riskCategory === 'medium').length,
      color: '#D97706',
    },
    {
      key: 'high',
      label: tr('High'),
      count: completed.filter((v) => v.riskCategory === 'high').length,
      color: '#DC2626',
    },
    {
      key: 'critical',
      label: tr('Critical'),
      count: completed.filter((v) => v.riskCategory === 'critical').length,
      color: '#7F1D1D',
    },
  ];

  const totalCompleted = completed.length;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div>
          <CardTitle>{tr('Risk Overview')}</CardTitle>
          <CardDescription>
            {tr('Distribution across your completed Low, Medium, High, and Critical assessments.')}
          </CardDescription>
        </div>
        {totalCompleted > 0 && (
          <span className="font-mono-tabular text-[12px] text-[#64748B] whitespace-nowrap pt-0.5">
            {tr('{count} completed', { count: totalCompleted })}
          </span>
        )}
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between">
        {totalCompleted === 0 ? (
          <EmptyState
            icon={<BarChart3 className="h-5 w-5" />}
            title={tr('No risk breakdown yet')}
            description={tr(
              'Complete your first offer, message, or lending-app verification to see how assessments distribute across risk levels.'
            )}
            className="py-8"
          />
        ) : (
          <>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={buckets}
                  margin={{ top: 8, right: 12, left: -20, bottom: 0 }}
                  barCategoryGap="28%"
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 12, fontWeight: 500 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ fill: '#F8FAFC' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '8px',
                      boxShadow: '0 8px 24px -10px rgba(20, 42, 79, 0.16)',
                      fontSize: '13px',
                      color: '#172033',
                    }}
                    formatter={(value: unknown) => {
                      const num = Number(value);
                      return [
                        num === 1
                          ? tr('{count} assessment', { count: num })
                          : tr('{count} assessments', { count: num }),
                        tr('Count'),
                      ];
                    }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={52}>
                    {buckets.map((entry) => (
                      <Cell key={entry.key} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Tabular breakdown for color-blind accessibility & exact counts */}
            <div className="mt-5 pt-4 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-4 gap-3">
              {buckets.map((bucket) => {
                const pct = totalCompleted > 0 ? Math.round((bucket.count / totalCompleted) * 100) : 0;
                return (
                  <div key={bucket.key} className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-[12px] text-[#64748B]">
                      <span
                        className="h-2.5 w-2.5 rounded-[3px] shrink-0"
                        style={{ backgroundColor: bucket.color }}
                        aria-hidden="true"
                      />
                      <span>{bucket.label}</span>
                    </div>
                    <p className="font-mono-tabular text-[15px] font-semibold text-[#172033]">
                      {bucket.count}{' '}
                      <span className="text-[12px] font-normal text-[#64748B]">({pct}%)</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
