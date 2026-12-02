import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  Flag,
  Lock,
  Scale,
  XCircle,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmationDialog,
  EmptyState,
  Select,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import {
  usePlatformData,
  type CommunityScamReport,
  type ModerationStatus,
} from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';

interface PendingModeration {
  report: CommunityScamReport;
  nextStatus: ModerationStatus;
}

export function AdminReportModerationPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const { allCommunityReports, moderateCommunityReport } = usePlatformData();

  const [statusFilter, setStatusFilter] = useState<'all' | ModerationStatus>('all');
  const [pendingMod, setPendingMod] = useState<PendingModeration | null>(null);
  const [banner, setBanner] = useState<{ id: string; nextStatus: ModerationStatus } | null>(null);

  const visibleReports = useMemo(() => {
    if (statusFilter === 'all') return allCommunityReports;
    return allCommunityReports.filter((r) => r.moderationStatus === statusFilter);
  }, [allCommunityReports, statusFilter]);

  if (!user) return null;

  const handleConfirmModeration = () => {
    if (!pendingMod) return;
    moderateCommunityReport(pendingMod.report.id, pendingMod.nextStatus);
    setBanner({ id: pendingMod.report.id, nextStatus: pendingMod.nextStatus });
    setPendingMod(null);
  };

  return (
    <AppLayout
      title={tr('Community Report Moderation')}
      description={tr(
        'Review student-submitted scam reports before publishing anonymized safety advisories to the community feed.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Administrator'), to: '/app' },
        { label: tr('Report Moderation') },
      ]}
      showSearch={false}
    >
      <div className="space-y-5">
        {banner && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#065F46]">
            <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>
              {tr('Report {id} updated to "{status}" and logged in Audit Logs.', {
                id: banner.id,
                status: tr(banner.nextStatus),
              })}
            </span>
          </div>
        )}

        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3.5 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Scale className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Moderation & Non-Defamation Policy:')}</strong>{' '}
            {tr(
              'Confirming a report publishes an anonymized warning to the Community Reports feed. Confirming a report never automatically blacklists or blocks an organization—any watchlist addition requires separate human review in the Watchlist module. Anonymous reporter identities are never revealed here.'
            )}
          </p>
        </div>

        <Card>
          <CardHeader className="flex-col sm:flex-row sm:items-center">
            <div>
              <CardTitle>{tr('Moderation Queue ({count})', { count: visibleReports.length })}</CardTitle>
              <CardDescription>
                {tr('Pending submissions remain hidden from the public feed until Confirmed.')}
              </CardDescription>
            </div>
            <div className="w-full sm:w-52">
              <Select
                aria-label={tr('Filter reports by moderation status')}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | ModerationStatus)}
              >
                <option value="all">
                  {tr('All statuses ({count})', { count: allCommunityReports.length })}
                </option>
                <option value="Pending Moderation">{tr('Pending Moderation')}</option>
                <option value="Under Review">{tr('Under Review')}</option>
                <option value="Confirmed">{tr('Confirmed (Published)')}</option>
                <option value="Rejected">{tr('Rejected')}</option>
              </Select>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {visibleReports.length === 0 ? (
              <EmptyState
                icon={<Flag className="h-5 w-5" />}
                title={tr('No reports in this moderation state')}
                description={tr('Switch the filter above to inspect other community scam submissions.')}
              />
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {visibleReports.map((report) => (
                  <div key={report.id} className="p-5 space-y-3.5">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[12px]">
                          <span className="font-mono-tabular font-semibold text-[#142A4F]">
                            {report.id}
                          </span>
                          <StatusBadge
                            status={
                              report.moderationStatus === 'Confirmed'
                                ? 'completed'
                                : report.moderationStatus === 'Rejected'
                                  ? 'failed'
                                  : 'pending'
                            }
                            label={tr(report.moderationStatus)}
                          />
                          <span className="text-[11px] font-medium text-[#356AE6] bg-[#EFF6FF] border border-[#BFDBFE] rounded px-2 py-0.5">
                            {tr(report.category)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#64748B]">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            {tr(report.reporterDisplayLabel)}
                          </span>
                          <span className="text-[#64748B]">· {tr(report.submittedDate)}</span>
                        </div>

                        <h3 className="font-display text-[15px] font-semibold text-[#142A4F]">
                          {tr(report.title)}
                        </h3>
                        <p className="text-[12px] text-[#64748B]">
                          {tr('Referenced Entity:')}{' '}
                          <span className="font-medium text-[#172033]">{report.targetEntity}</span>
                        </p>
                        <p className="text-[13px] text-[#475569] leading-relaxed">
                          {tr(report.description)}
                        </p>
                        {report.evidenceSummary && (
                          <p className="text-[12px] text-[#64748B]">
                            {tr('Evidence note:')} {tr(report.evidenceSummary)}
                          </p>
                        )}
                        {report.evidenceFileName && (
                          <span className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[12px] text-[#142A4F]">
                            <FileText className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
                            {report.evidenceFileName}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap lg:flex-col items-stretch gap-2 shrink-0 lg:w-44">
                        <Button
                          variant="primary"
                          size="sm"
                          leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                          disabled={report.moderationStatus === 'Confirmed'}
                          onClick={() =>
                            setPendingMod({ report, nextStatus: 'Confirmed' })
                          }
                        >
                          {tr('Confirm & Publish')}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={<Clock className="h-3.5 w-3.5" />}
                          disabled={report.moderationStatus === 'Under Review'}
                          onClick={() =>
                            setPendingMod({ report, nextStatus: 'Under Review' })
                          }
                        >
                          {tr('Mark Under Review')}
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          leftIcon={<XCircle className="h-3.5 w-3.5" />}
                          disabled={report.moderationStatus === 'Rejected'}
                          onClick={() =>
                            setPendingMod({ report, nextStatus: 'Rejected' })
                          }
                        >
                          {tr('Reject Report')}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <ConfirmationDialog
        open={Boolean(pendingMod)}
        onClose={() => setPendingMod(null)}
        onConfirm={handleConfirmModeration}
        title={
          pendingMod
            ? tr('Set report {id} to {status}?', {
                id: pendingMod.report.id,
                status: tr(pendingMod.nextStatus),
              })
            : tr('Confirm moderation')
        }
        description={
          pendingMod?.nextStatus === 'Confirmed'
            ? tr(
                'Publish "{title}" to the Community Scam Reports feed? Reporter anonymity will remain protected, no entity will be auto-blacklisted, and this action will be logged.',
                { title: tr(pendingMod.report.title) }
              )
            : tr(
                'Update moderation status of {id} to "{status}"? This decision will be recorded in the Administrator Audit Log.',
                {
                  id: pendingMod?.report.id ?? '',
                  status: pendingMod ? tr(pendingMod.nextStatus) : '',
                }
              )
        }
        confirmLabel={tr('Confirm & Record')}
        variant={pendingMod?.nextStatus === 'Rejected' ? 'danger' : 'default'}
      />
    </AppLayout>
  );
}
