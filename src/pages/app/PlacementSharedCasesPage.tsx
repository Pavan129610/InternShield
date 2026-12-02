import { useState } from 'react';
import { CheckCircle2, Eye, FileCheck2, Lock, Megaphone, ShieldCheck } from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Dialog,
  EmptyState,
  Select,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import type { SharedCampusCase } from '../../types/domain';

export function PlacementSharedCasesPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const { sharedCampusCases, updateSharedCaseStatus } = usePlatformData();
  const { navigate } = useRouter();
  const [statusFilter, setStatusFilter] = useState<'all' | SharedCampusCase['followUpStatus']>('all');
  const [selectedCase, setSelectedCase] = useState<SharedCampusCase | null>(null);

  if (!user) return null;

  const visibleCases =
    statusFilter === 'all'
      ? sharedCampusCases
      : sharedCampusCases.filter((c) => c.followUpStatus === statusFilter);

  return (
    <AppLayout
      title={tr('Explicitly Shared Student Cases')}
      description={tr(
        'Review individual verification reports only when students have explicitly consented to share them with the Placement Cell.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Placement Cell'), to: '/app' },
        { label: tr('Shared Cases') },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        {/* Strict Privacy & Consent Policy Banner */}
        <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3.5 flex items-start gap-2.5 text-[12px] text-[#065F46]">
          <Lock className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Student Privacy & Consent Boundary:')}</strong>{' '}
            {tr(
              'Placement Cell Officers view anonymized campus-level insights by default. Individual student reports remain strictly private and appear below only after a student explicitly consents to share that specific report (FR-PLC-04 · FR-RPT-06). Anonymous community reporters are never identified.'
            )}
          </p>
        </div>

        <Card>
          <CardHeader className="flex-col sm:flex-row sm:items-center">
            <div>
              <CardTitle>
                {tr('Consented Student Escalations ({count})', { count: visibleCases.length })}
              </CardTitle>
              <CardDescription>
                {tr('Track institutional follow-up status on student-shared risk reports.')}
              </CardDescription>
            </div>

            <div className="w-full sm:w-48">
              <Select
                aria-label={tr('Filter by follow-up status')}
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as 'all' | SharedCampusCase['followUpStatus'])
                }
              >
                <option value="all">{tr('All follow-up states')}</option>
                <option value="Pending Review">{tr('Pending Review')}</option>
                <option value="Advisory Issued">{tr('Advisory Issued')}</option>
                <option value="Resolved">{tr('Resolved')}</option>
              </Select>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {visibleCases.length === 0 ? (
              <EmptyState
                icon={<FileCheck2 className="h-5 w-5" />}
                title={tr('No shared cases in this view')}
                description={tr(
                  'Cases appear here only when a student explicitly chooses to share a verification report with your Placement Cell.'
                )}
              />
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {visibleCases.map((item) => (
                  <div
                    key={item.caseId}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[12px]">
                        <span className="font-mono-tabular font-semibold text-[#142A4F]">
                          {item.caseId}
                        </span>
                        <span className="font-mono-tabular text-[#64748B]">{item.reportId}</span>
                        <StatusBadge status={item.riskCategory} />
                        <span className="inline-flex items-center gap-1 text-[#047857] font-medium">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {tr('Explicit Consent Recorded')}
                        </span>
                      </div>

                      <p className="text-[15px] font-semibold text-[#142A4F]">{tr(item.title)}</p>
                      <p className="text-[13px] text-[#64748B]">
                        {tr('Entity:')}{' '}
                        <span className="text-[#172033] font-medium">{item.entityName}</span> ·{' '}
                        {tr('Risk Score:')}{' '}
                        <span className="font-mono-tabular text-[#172033] font-semibold">
                          {item.riskScore !== null ? `${item.riskScore}/100` : tr('Not scored')}
                        </span>{' '}
                        · {tr('Shared {date}', { date: tr(item.sharedAt) })}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<Eye className="h-3.5 w-3.5" />}
                        onClick={() => setSelectedCase(item)}
                      >
                        {tr('Review Case')}
                      </Button>
                      <div className="w-44">
                        <Select
                          aria-label={tr('Follow-up status for {caseId}', { caseId: item.caseId })}
                          value={item.followUpStatus}
                          onChange={(e) =>
                            updateSharedCaseStatus(
                              item.caseId,
                              e.target.value as SharedCampusCase['followUpStatus']
                            )
                          }
                        >
                          <option value="Pending Review">{tr('Pending Review')}</option>
                          <option value="Advisory Issued">{tr('Advisory Issued')}</option>
                          <option value="Resolved">{tr('Resolved')}</option>
                        </Select>
                      </div>
                      {item.followUpStatus === 'Resolved' && (
                        <CheckCircle2 className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog
        open={Boolean(selectedCase)}
        onClose={() => setSelectedCase(null)}
        title={
          selectedCase
            ? tr('Shared Case Review · {caseId}', { caseId: selectedCase.caseId })
            : tr('Case Review')
        }
        description={tr(
          'Consented advisory risk summary shared by a student for institutional awareness.'
        )}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setSelectedCase(null)}>
              {tr('Close')}
            </Button>
            <Button
              variant="accent"
              leftIcon={<Megaphone className="h-4 w-4" />}
              onClick={() => {
                setSelectedCase(null);
                navigate('/app/advisories');
              }}
            >
              {tr('Broadcast Campus Advisory')}
            </Button>
          </>
        }
      >
        {selectedCase && (
          <div className="space-y-4">
            <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 flex items-start gap-2 text-[12px] text-[#065F46]">
              <ShieldCheck className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {tr(
                  'Student consent recorded ({date}). Raw unshared personal files and private identity details remain protected.',
                  { date: tr(selectedCase.sharedAt) }
                )}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
              <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  {tr('Report ID')}
                </dt>
                <dd className="font-mono-tabular font-semibold text-[#142A4F] mt-1">
                  {selectedCase.reportId}
                </dd>
              </div>
              <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  {tr('Advisory Risk Score')}
                </dt>
                <dd className="mt-1 flex items-center gap-2">
                  <span className="font-mono-tabular font-bold text-[#142A4F]">
                    {selectedCase.riskScore !== null ? `${selectedCase.riskScore}/100` : tr('N/A')}
                  </span>
                  <StatusBadge status={selectedCase.riskCategory} />
                </dd>
              </div>
              <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 sm:col-span-2">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  {tr('Submitted Item & Referenced Entity')}
                </dt>
                <dd className="text-[#142A4F] font-semibold mt-1">{tr(selectedCase.title)}</dd>
                <dd className="text-[#64748B] text-[12px] mt-0.5">{selectedCase.entityName}</dd>
              </div>
            </dl>

            <p className="text-[12px] text-[#64748B] leading-relaxed">
              {tr(
                'This advisory assessment is intended to help your Placement Cell verify recruiter legitimacy and issue anonymized campus advisories. Do not publish student-identifying details in campus broadcasts.'
              )}
            </p>
          </div>
        )}
      </Dialog>
    </AppLayout>
  );
}
