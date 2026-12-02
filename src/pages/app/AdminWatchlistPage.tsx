import React, { useState } from 'react';
import {
  CheckCircle2,
  Plus,
  Scale,
  ShieldAlert,
  Trash2,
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
  FormField,
  Input,
  Select,
  StatusBadge,
  Textarea,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import {
  usePlatformData,
  type WatchlistAppeal,
  type WatchlistEntry,
} from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';

type PendingWatchlistAction =
  | { kind: 'add'; entityOrDomain: string; type: WatchlistEntry['type']; reason: string }
  | { kind: 'remove'; entry: WatchlistEntry }
  | { kind: 'appeal'; appeal: WatchlistAppeal; decision: 'Resolved — Reinstated' | 'Upheld' };

type BannerInfo =
  | { kind: 'add'; id: string; entityOrDomain: string }
  | { kind: 'remove'; id: string; entityOrDomain: string }
  | { kind: 'appeal'; id: string; decision: 'Resolved — Reinstated' | 'Upheld' }
  | null;

export function AdminWatchlistPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const {
    watchlistEntries,
    addWatchlistEntry,
    removeWatchlistEntry,
    appeals,
    decideWatchlistAppeal,
  } = usePlatformData();

  const [activeTab, setActiveTab] = useState<'watchlist' | 'appeals'>('watchlist');
  const [entityOrDomain, setEntityOrDomain] = useState('');
  const [entryType, setEntryType] = useState<WatchlistEntry['type']>('Domain');
  const [reason, setReason] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [banner, setBanner] = useState<BannerInfo>(null);
  const [pendingAction, setPendingAction] = useState<PendingWatchlistAction | null>(null);

  if (!user) return null;

  const activeCount = watchlistEntries.filter((w) => w.status === 'Active').length;
  const openAppealsCount = appeals.filter(
    (a) => a.status === 'Submitted' || a.status === 'Under Admin Review'
  ).length;

  const handleRequestAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!entityOrDomain.trim() || !reason.trim()) {
      setFormError('Please provide the domain/entity identifier and documented moderation reason.');
      return;
    }
    setPendingAction({
      kind: 'add',
      entityOrDomain: entityOrDomain.trim(),
      type: entryType,
      reason: reason.trim(),
    });
  };

  const handleConfirm = () => {
    if (!pendingAction) return;
    if (pendingAction.kind === 'add') {
      const created = addWatchlistEntry({
        entityOrDomain: pendingAction.entityOrDomain,
        type: pendingAction.type,
        reason: pendingAction.reason,
      });
      setEntityOrDomain('');
      setReason('');
      setBanner({ kind: 'add', id: created.id, entityOrDomain: created.entityOrDomain });
    } else if (pendingAction.kind === 'remove') {
      removeWatchlistEntry(pendingAction.entry.id);
      setBanner({
        kind: 'remove',
        id: pendingAction.entry.id,
        entityOrDomain: pendingAction.entry.entityOrDomain,
      });
    } else if (pendingAction.kind === 'appeal') {
      decideWatchlistAppeal(pendingAction.appeal.id, pendingAction.decision);
      setBanner({
        kind: 'appeal',
        id: pendingAction.appeal.id,
        decision: pendingAction.decision,
      });
    }
    setPendingAction(null);
  };

  const bannerText =
    banner?.kind === 'add'
      ? tr('Advisory watchlist entry {id} ({entity}) added and recorded in Audit Logs.', {
          id: banner.id,
          entity: banner.entityOrDomain,
        })
      : banner?.kind === 'remove'
        ? tr('Watchlist entry {id} ({entity}) removed and recorded in Audit Logs.', {
            id: banner.id,
            entity: banner.entityOrDomain,
          })
        : banner?.kind === 'appeal'
          ? tr('Appeal {id} marked "{decision}" and recorded in Audit Logs.', {
              id: banner.id,
              decision: tr(banner.decision),
            })
          : null;

  return (
    <AppLayout
      title={tr('Scam Watchlist & Recruiter Appeals')}
      description={tr(
        'Maintain human-moderated advisory watchlist indicators and review recruiter appeals with full audit accountability.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Administrator'), to: '/app' },
        { label: tr('Watchlist & Appeals') },
      ]}
      showSearch={false}
    >
      <div className="space-y-5">
        {bannerText && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#065F46]">
            <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>{bannerText}</span>
          </div>
        )}

        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3.5 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Scale className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('No Automatic Blacklisting:')}</strong>{' '}
            {tr(
              'Risk scores never automatically add any domain, app, or organization to this watchlist. Every entry is strictly advisory, requires documented human moderation, supports formal recruiter appeals, and is logged in the Audit Log.'
            )}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => setActiveTab('watchlist')}
            className={[
              'px-4 py-2.5 text-[13px] font-semibold border-b-2 transition-colors cursor-pointer',
              activeTab === 'watchlist'
                ? 'border-[#356AE6] text-[#142A4F]'
                : 'border-transparent text-[#64748B] hover:text-[#142A4F]',
            ].join(' ')}
          >
            {tr('Advisory Watchlist ({count} Active)', { count: activeCount })}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('appeals')}
            className={[
              'px-4 py-2.5 text-[13px] font-semibold border-b-2 transition-colors cursor-pointer',
              activeTab === 'appeals'
                ? 'border-[#356AE6] text-[#142A4F]'
                : 'border-transparent text-[#64748B] hover:text-[#142A4F]',
            ].join(' ')}
          >
            {tr('Recruiter Appeals ({count} Open)', { count: openAppealsCount })}
          </button>
        </div>

        {activeTab === 'watchlist' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Add Watchlist Entry Form */}
            <Card className="lg:col-span-5">
              <CardHeader>
                <div>
                  <CardTitle>{tr('Add Moderated Advisory Entry')}</CardTitle>
                  <CardDescription>
                    {tr('Record a verified scam indicator after human review of supporting evidence.')}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRequestAdd} className="space-y-4">
                  {formError && (
                    <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[12px] text-[#B91C1C]">
                      {tr(formError)}
                    </div>
                  )}

                  <FormField label={tr('Indicator Type')} id="wlt-type" required>
                    <Select
                      id="wlt-type"
                      value={entryType}
                      onChange={(e) => setEntryType(e.target.value as WatchlistEntry['type'])}
                    >
                      <option value="Domain">{tr('Look-alike / Fraudulent Domain')}</option>
                      <option value="Organization">{tr('Unverified Organization Name')}</option>
                      <option value="App Package">{tr('Loan App Package ID')}</option>
                      <option value="Phone / Handle">{tr('Messaging Handle / Contact')}</option>
                    </Select>
                  </FormField>

                  <FormField label={tr('Domain, Package ID, or Identifier')} id="wlt-entity" required>
                    <Input
                      id="wlt-entity"
                      value={entityOrDomain}
                      onChange={(e) => setEntityOrDomain(e.target.value)}
                      placeholder={tr('e.g., lookalike-hiring-demo.example')}
                    />
                  </FormField>

                  <FormField
                    label={tr('Documented Moderation Evidence')}
                    id="wlt-reason"
                    required
                    helperText={tr('Explain the moderated evidence supporting this advisory notice.')}
                  >
                    <Textarea
                      id="wlt-reason"
                      rows={3}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder={tr(
                        'Document confirmed fee requests, domain impersonation, or permission abuse...'
                      )}
                    />
                  </FormField>

                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    leftIcon={<Plus className="h-4 w-4" />}
                  >
                    {tr('Add Advisory Entry')}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Existing Watchlist Entries */}
            <Card className="lg:col-span-7">
              <CardHeader>
                <div>
                  <CardTitle>
                    {tr('Watchlist Registry ({count})', { count: watchlistEntries.length })}
                  </CardTitle>
                  <CardDescription>
                    {tr('Advisory-only indicators used to warn students during verification checks.')}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-[#E2E8F0]">
                  {watchlistEntries.map((entry) => (
                    <div key={entry.id} className="p-5 space-y-2">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-[12px]">
                          <span className="font-mono-tabular font-semibold text-[#142A4F]">
                            {entry.id}
                          </span>
                          <StatusBadge
                            status={entry.status === 'Active' ? 'flagged' : 'unverified'}
                            label={tr(entry.status === 'Active' ? 'Active Advisory' : 'Removed')}
                          />
                          <span className="text-[11px] font-medium text-[#475569] bg-[#F1F5F9] border border-[#CBD5E1] rounded px-2 py-0.5">
                            {tr(entry.type)}
                          </span>
                        </div>

                        {entry.status === 'Active' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            leftIcon={<Trash2 className="h-3.5 w-3.5 text-[#DC2626]" />}
                            onClick={() => setPendingAction({ kind: 'remove', entry })}
                          >
                            {tr('Remove')}
                          </Button>
                        )}
                      </div>

                      <p className="font-mono text-[14px] font-semibold text-[#142A4F]">
                        {entry.entityOrDomain}
                      </p>
                      <p className="text-[13px] text-[#475569] leading-relaxed">{tr(entry.reason)}</p>
                      <p className="text-[11px] text-[#64748B]">
                        {tr('Added by {name} · {date} · Advisory Only (Non-Blocking)', {
                          name: entry.addedBy,
                          date: tr(entry.addedDate),
                        })}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardHeader>
              <div>
                <CardTitle>
                  {tr('Submitted Watchlist Appeals ({count})', { count: appeals.length })}
                </CardTitle>
                <CardDescription>
                  {tr('Review corrective evidence submitted by organizations disputing a watchlist flag.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {appeals.length === 0 ? (
                <EmptyState
                  icon={<ShieldAlert className="h-5 w-5" />}
                  title={tr('No watchlist appeals')}
                  description={tr(
                    'Appeals submitted through the Recruiter Portal will appear here for human review.'
                  )}
                />
              ) : (
                <div className="divide-y divide-[#E2E8F0]">
                  {appeals.map((appeal) => (
                    <div key={appeal.id} className="p-5 space-y-3">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[12px]">
                            <span className="font-mono-tabular font-semibold text-[#142A4F]">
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
                            <span className="text-[#64748B]">
                              {tr('Submitted {date}', { date: tr(appeal.submittedDate) })}
                            </span>
                          </div>
                          <h3 className="font-display text-[15px] font-semibold text-[#142A4F]">
                            {appeal.organizationName}
                          </h3>
                          <p className="text-[12px] text-[#64748B]">
                            {tr('Domain:')}{' '}
                            <span className="font-mono text-[#142A4F]">{appeal.officialDomain}</span>{' '}
                            · {tr('Contact:')} {appeal.contactEmail}
                          </p>
                          <p className="text-[13px] font-medium text-[#172033]">
                            {tr('Reason:')} {tr(appeal.reason)}
                          </p>
                          <p className="text-[13px] text-[#475569] leading-relaxed whitespace-pre-line">
                            {tr(appeal.correctiveDetails)}
                          </p>
                        </div>

                        <div className="flex flex-wrap lg:flex-col gap-2 shrink-0 lg:w-48">
                          <Button
                            variant="primary"
                            size="sm"
                            leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                            disabled={appeal.status === 'Resolved — Reinstated'}
                            onClick={() =>
                              setPendingAction({
                                kind: 'appeal',
                                appeal,
                                decision: 'Resolved — Reinstated',
                              })
                            }
                          >
                            {tr('Approve & Reinstate')}
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            leftIcon={<XCircle className="h-3.5 w-3.5" />}
                            disabled={appeal.status === 'Upheld'}
                            onClick={() =>
                              setPendingAction({
                                kind: 'appeal',
                                appeal,
                                decision: 'Upheld',
                              })
                            }
                          >
                            {tr('Uphold Advisory Flag')}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      <ConfirmationDialog
        open={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        onConfirm={handleConfirm}
        title={
          pendingAction?.kind === 'add'
            ? tr('Add advisory watchlist entry?')
            : pendingAction?.kind === 'remove'
              ? tr('Remove watchlist entry?')
              : tr('Confirm appeal outcome: {decision}?', {
                  decision: pendingAction?.decision ? tr(pendingAction.decision) : '',
                })
        }
        description={
          pendingAction?.kind === 'add'
            ? tr(
                'Record "{entity}" as a human-moderated advisory watchlist entry? This does not legally block any external party and will be recorded in the Audit Log.',
                { entity: pendingAction.entityOrDomain }
              )
            : pendingAction?.kind === 'remove'
              ? tr(
                  'Remove "{entity}" ({id}) from the active advisory watchlist? This action is recorded in the Audit Log.',
                  { entity: pendingAction.entry.entityOrDomain, id: pendingAction.entry.id }
                )
              : tr(
                  'Mark appeal {id} ({name}) as "{decision}"? This decision is recorded in the Audit Log.',
                  {
                    id: pendingAction?.appeal.id ?? '',
                    name: pendingAction?.appeal.organizationName ?? '',
                    decision: pendingAction?.decision ? tr(pendingAction.decision) : '',
                  }
                )
        }
        confirmLabel={tr('Confirm & Record')}
        variant={
          pendingAction?.kind === 'remove' ||
          (pendingAction?.kind === 'appeal' && pendingAction.decision === 'Upheld')
            ? 'danger'
            : 'default'
        }
      />
    </AppLayout>
  );
}
