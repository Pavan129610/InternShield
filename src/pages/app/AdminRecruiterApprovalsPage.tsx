import { useState } from 'react';
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  FileText,
  Globe,
  HelpCircle,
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
  DataTable,
  EmptyState,
  Input,
  StatusBadge,
  type DataTableColumn,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import {
  usePlatformData,
  type DirectoryCompany,
  type RecruiterVerificationApplication,
} from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';

interface PendingDecision {
  app: RecruiterVerificationApplication;
  decision: 'Approved' | 'Additional Proof Requested' | 'Rejected';
}

interface DecisionBanner {
  id: string;
  companyName: string;
  decision: PendingDecision['decision'];
}

export function AdminRecruiterApprovalsPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const { applications, companies, decideRecruiterApplication } = usePlatformData();
  const { navigate } = useRouter();

  const [activeTab, setActiveTab] = useState<'queue' | 'registry'>('queue');
  const [reviewerNotes, setReviewerNotes] = useState<Record<string, string>>({});
  const [pendingDecision, setPendingDecision] = useState<PendingDecision | null>(null);
  const [banner, setBanner] = useState<DecisionBanner | null>(null);

  if (!user) return null;

  const handleConfirmDecision = () => {
    if (!pendingDecision) return;
    const note = reviewerNotes[pendingDecision.app.id];
    decideRecruiterApplication(pendingDecision.app.id, pendingDecision.decision, note);
    setBanner({
      id: pendingDecision.app.id,
      companyName: pendingDecision.app.companyName,
      decision: pendingDecision.decision,
    });
    setPendingDecision(null);
  };

  const registryColumns: DataTableColumn<DirectoryCompany>[] = [
    {
      key: 'name',
      header: tr('Organization (Demo)'),
      sortable: true,
      sortValue: (c) => c.name,
      render: (c) => (
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#142A4F] font-display text-[12px] font-bold inline-flex items-center justify-center shrink-0">
            {c.monogram}
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[#142A4F] truncate">{c.name}</p>
            <p className="text-[12px] text-[#64748B] truncate">{tr(c.industry)}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'domain',
      header: tr('Domain & CIN'),
      render: (c) => (
        <div className="text-[12px]">
          <p className="font-mono text-[#142A4F]">{c.domain}</p>
          <p className="font-mono text-[#64748B]">{tr(c.cin)}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: tr('Verification Status'),
      render: (c) => <StatusBadge status={c.verificationStatus} />,
    },
    {
      key: 'openings',
      header: tr('Openings'),
      align: 'right',
      numeric: true,
      render: (c) => (
        <span className="font-mono-tabular font-semibold text-[#142A4F]">
          {c.openings.length}
        </span>
      ),
    },
    {
      key: 'action',
      header: tr('Profile'),
      align: 'right',
      render: (c) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(`/app/company/${encodeURIComponent(c.id)}`)}
        >
          {tr('Inspect')}
        </Button>
      ),
    },
  ];

  return (
    <AppLayout
      title={tr('Recruiter Approvals & Verified Registry')}
      description={tr(
        'Inspect documentary corporate proof before granting a Verified Recruiter badge and audit the organization registry.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Administrator'), to: '/app' },
        { label: tr('Recruiter Approvals') },
      ]}
      showSearch={false}
    >
      <div className="space-y-5">
        {banner && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#065F46]">
            <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>
              {tr(
                'Application {id} ({companyName}) marked as "{decision}" and recorded in Audit Logs.',
                {
                  id: banner.id,
                  companyName: banner.companyName,
                  decision: tr(banner.decision),
                }
              )}
            </span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => setActiveTab('queue')}
            className={[
              'px-4 py-2.5 text-[13px] font-semibold border-b-2 transition-colors cursor-pointer',
              activeTab === 'queue'
                ? 'border-[#356AE6] text-[#142A4F]'
                : 'border-transparent text-[#64748B] hover:text-[#142A4F]',
            ].join(' ')}
          >
            {tr('Verification Approval Queue ({count})', { count: applications.length })}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('registry')}
            className={[
              'px-4 py-2.5 text-[13px] font-semibold border-b-2 transition-colors cursor-pointer',
              activeTab === 'registry'
                ? 'border-[#356AE6] text-[#142A4F]'
                : 'border-transparent text-[#64748B] hover:text-[#142A4F]',
            ].join(' ')}
          >
            {tr('Organization Registry ({count})', { count: companies.length })}
          </button>
        </div>

        {activeTab === 'queue' ? (
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Submitted Recruiter Verification Applications')}</CardTitle>
                <CardDescription>
                  {tr(
                    'Approving an application grants the demonstration Verified Recruiter badge in the directory. Rejecting leaves the organization unverified (never auto-blacklisted).'
                  )}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {applications.length === 0 ? (
                <EmptyState
                  icon={<Building2 className="h-5 w-5" />}
                  title={tr('No recruiter applications')}
                  description={tr(
                    'Verification applications submitted by recruiters will appear here for documentary review.'
                  )}
                />
              ) : (
                <div className="divide-y divide-[#E2E8F0]">
                  {applications.map((app) => (
                    <div key={app.id} className="p-5 space-y-4">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[12px]">
                            <span className="font-mono-tabular font-semibold text-[#142A4F]">
                              {app.id}
                            </span>
                            <StatusBadge
                              status={
                                app.status === 'Approved'
                                  ? 'verified'
                                  : app.status === 'Rejected'
                                    ? 'failed'
                                    : 'pending'
                              }
                              label={tr(app.status)}
                            />
                            <span className="text-[#64748B]">
                              {tr('Submitted {date}', { date: tr(app.submittedDate) })}
                            </span>
                          </div>
                          <h3 className="font-display text-[16px] font-semibold text-[#142A4F]">
                            {app.companyName}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#64748B]">
                            <span>{tr(app.industry)}</span>
                            <span className="font-mono text-[#142A4F]">
                              CIN: {app.cinOrRegistration}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[#142A4F]">
                              <Globe className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
                              {app.workEmail}
                            </span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[12px] text-[#142A4F] mt-1">
                            <FileText className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
                            <span>{app.supportingDocumentName}</span>
                          </div>
                          {app.notes && (
                            <p className="text-[12px] text-[#475569] pt-1">
                              {tr('Applicant note:')} {tr(app.notes)}
                            </p>
                          )}
                          {app.reviewerNote && (
                            <p className="text-[12px] text-[#047857] font-medium">
                              {tr('Recorded reviewer note:')} {tr(app.reviewerNote)}
                            </p>
                          )}
                        </div>

                        <div className="w-full lg:w-80 space-y-2.5 shrink-0">
                          <Input
                            aria-label={tr('Reviewer note for {id}', { id: app.id })}
                            value={reviewerNotes[app.id] ?? ''}
                            onChange={(e) =>
                              setReviewerNotes((prev) => ({
                                ...prev,
                                [app.id]: e.target.value,
                              }))
                            }
                            placeholder={tr('Optional reviewer note for audit record...')}
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <Button
                              variant="primary"
                              size="sm"
                              leftIcon={<BadgeCheck className="h-3.5 w-3.5" />}
                              disabled={app.status === 'Approved'}
                              onClick={() =>
                                setPendingDecision({ app, decision: 'Approved' })
                              }
                            >
                              {tr('Approve')}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              leftIcon={<HelpCircle className="h-3.5 w-3.5" />}
                              onClick={() =>
                                setPendingDecision({
                                  app,
                                  decision: 'Additional Proof Requested',
                                })
                              }
                            >
                              {tr('Request Proof')}
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              leftIcon={<XCircle className="h-3.5 w-3.5" />}
                              disabled={app.status === 'Rejected'}
                              onClick={() =>
                                setPendingDecision({ app, decision: 'Rejected' })
                              }
                            >
                              {tr('Reject')}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <DataTable
            data={companies}
            columns={registryColumns}
            rowKey={(c) => c.id}
            searchable
            searchPlaceholder={tr('Search organizations by name, domain, or CIN...')}
            searchFilter={(c, q) =>
              c.name.toLowerCase().includes(q) ||
              c.domain.toLowerCase().includes(q) ||
              c.cin.toLowerCase().includes(q) ||
              c.industry.toLowerCase().includes(q)
            }
          />
        )}
      </div>

      <ConfirmationDialog
        open={Boolean(pendingDecision)}
        onClose={() => setPendingDecision(null)}
        onConfirm={handleConfirmDecision}
        title={
          pendingDecision
            ? tr('Confirm decision: {decision}?', { decision: tr(pendingDecision.decision) })
            : tr('Confirm recruiter decision')
        }
        description={
          pendingDecision?.decision === 'Approved'
            ? tr(
                'Approve {companyName} and display the demonstration Verified Recruiter badge in the directory? This action is recorded in the Audit Log.',
                { companyName: pendingDecision.app.companyName }
              )
            : pendingDecision?.decision === 'Rejected'
              ? tr(
                  'Reject verification application {id} for {companyName}? The organization will remain Unverified (never auto-blacklisted) and the decision will be logged.',
                  { id: pendingDecision.app.id, companyName: pendingDecision.app.companyName }
                )
              : tr(
                  'Request additional documentary proof from {companyName}? Status will remain Pending and the action will be logged.',
                  { companyName: pendingDecision?.app.companyName ?? '' }
                )
        }
        confirmLabel={tr('Confirm & Record')}
        variant={pendingDecision?.decision === 'Rejected' ? 'danger' : 'default'}
      />
    </AppLayout>
  );
}
