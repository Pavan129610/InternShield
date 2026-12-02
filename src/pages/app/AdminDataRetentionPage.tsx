import React, { useState } from 'react';
import {
  CheckCircle2,
  Database,
  Lock,
  Save,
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
  Checkbox,
  ConfirmationDialog,
  FormField,
  Input,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData, type ErasureRequest } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';

type PendingRetentionAction =
  | { kind: 'policy' }
  | { kind: 'erasure'; request: ErasureRequest; status: ErasureRequest['status'] };

export function AdminDataRetentionPage() {
  const { user } = useAuth();
  const { retentionConfig, updateRetentionConfig, erasureRequests, processErasureRequest } =
    usePlatformData();
  const { tr } = useI18n();

  const [artifactDays, setArtifactDays] = useState(String(retentionConfig.artifactRetentionDays));
  const [auditDays, setAuditDays] = useState(String(retentionConfig.auditLogRetentionDays));
  const [autoPurge, setAutoPurge] = useState(retentionConfig.autoPurgeEnabled);
  const [error, setError] = useState<string | null>(null);
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingRetentionAction | null>(null);

  if (!user) return null;

  const validatePolicy = () => {
    const aDays = Number(artifactDays);
    const lDays = Number(auditDays);
    if (Number.isNaN(aDays) || aDays < 7 || aDays > 90) {
      setError(tr('Uploaded artifact retention window must be between 7 and 90 days.'));
      return null;
    }
    if (Number.isNaN(lDays) || lDays < 90 || lDays > 1825) {
      setError(tr('Audit log retention window must be between 90 and 1,825 days.'));
      return null;
    }
    return {
      artifactRetentionDays: aDays,
      auditLogRetentionDays: lDays,
      autoPurgeEnabled: autoPurge,
    };
  };

  const handleRequestPolicySave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBannerMsg(null);
    if (!validatePolicy()) return;
    setPendingAction({ kind: 'policy' });
  };

  const handleConfirm = () => {
    if (!pendingAction) return;
    if (pendingAction.kind === 'policy') {
      const validated = validatePolicy();
      if (!validated) return;
      updateRetentionConfig(validated);
      setBannerMsg(
        tr('Data retention policy updated and recorded in the Administrator Audit Log.')
      );
    } else if (pendingAction.kind === 'erasure') {
      processErasureRequest(pendingAction.request.id, pendingAction.status);
      setBannerMsg(
        tr('DPDP erasure request {id} marked "{status}" and recorded in Audit Logs.', {
          id: pendingAction.request.id,
          status: tr(pendingAction.status),
        })
      );
    }
    setPendingAction(null);
  };

  return (
    <AppLayout
      title={tr('Data Retention & DPDP Privacy Controls')}
      description={tr(
        'Configure upload artifact retention windows and process student data erasure requests under India DPDP Act 2023 principles.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: 'Administrator', to: '/app' },
        { label: 'Data Retention' },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        {bannerMsg && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#065F46]">
            <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>{bannerMsg}</span>
          </div>
        )}

        <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3.5 flex items-start gap-2.5 text-[12px] text-[#065F46]">
          <Lock className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Data Minimization & Retention Policy:')}</strong>{' '}
            {tr(
              'Uploaded offer letters and screenshots are retained only for the configured window (default 30 days) unless deleted earlier by the student. Sensitive changes below require confirmation and write to the Administrator Audit Log.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Retention Policy Settings */}
          <Card className="lg:col-span-5">
            <CardHeader>
              <div>
                <CardTitle>{tr('Retention Schedule Configuration')}</CardTitle>
                <CardDescription>
                  {tr('Last reviewed {date} by {name}.', {
                    date: retentionConfig.updatedAt,
                    name: retentionConfig.updatedBy,
                  })}
                </CardDescription>
              </div>
              <Database className="h-4 w-4 text-[#356AE6] shrink-0" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRequestPolicySave} className="space-y-4">
                {error && (
                  <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[12px] text-[#B91C1C]">
                    {error}
                  </div>
                )}

                <FormField
                  label={tr('Uploaded Document Retention (Days)')}
                  id="ret-artifacts"
                  required
                  helperText={tr('SRS default: 30 days (allowed range 7–90 days).')}
                >
                  <Input
                    id="ret-artifacts"
                    type="number"
                    min={7}
                    max={90}
                    value={artifactDays}
                    onChange={(e) => setArtifactDays(e.target.value)}
                  />
                </FormField>

                <FormField
                  label={tr('Governance Audit Log Retention (Days)')}
                  id="ret-audit"
                  required
                  helperText={tr('Minimum 90 days for compliance traceability.')}
                >
                  <Input
                    id="ret-audit"
                    type="number"
                    min={90}
                    max={1825}
                    value={auditDays}
                    onChange={(e) => setAuditDays(e.target.value)}
                  />
                </FormField>

                <div className="pt-1">
                  <Checkbox
                    id="ret-autopurge"
                    checked={autoPurge}
                    onChange={(e) => setAutoPurge(e.target.checked)}
                    label={tr(
                      'Enable scheduled automatic purge of expired student upload artifacts'
                    )}
                    description={tr('Recommended for DPDP Act 2023 storage limitation compliance.')}
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  leftIcon={<Save className="h-4 w-4" />}
                >
                  {tr('Update Retention Policy')}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Erasure Request Queue */}
          <Card className="lg:col-span-7">
            <CardHeader>
              <div>
                <CardTitle>
                  {tr('DPDP Right-to-Erasure Queue ({count})', { count: erasureRequests.length })}
                </CardTitle>
                <CardDescription>
                  {tr('Process anonymized student deletion requests with audit log traceability.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-[#E2E8F0]">
                {erasureRequests.map((req) => (
                  <div key={req.id} className="p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[12px]">
                          <span className="font-mono-tabular font-semibold text-[#142A4F]">
                            {req.id}
                          </span>
                          <StatusBadge
                            status={
                              req.status === 'Completed'
                                ? 'completed'
                                : req.status === 'Declined'
                                  ? 'failed'
                                  : 'pending'
                            }
                            label={tr(req.status)}
                          />
                          <span className="text-[#64748B]">
                            {tr('Requested {date}', { date: req.requestedDate })}
                          </span>
                        </div>
                        <p className="text-[14px] font-semibold text-[#142A4F]">
                          {tr(req.requesterLabel)}
                        </p>
                        <p className="text-[13px] text-[#475569] leading-relaxed">
                          {tr(req.scope)}
                        </p>
                      </div>

                      {req.status === 'Pending Review' && (
                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            variant="primary"
                            size="sm"
                            leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                            onClick={() =>
                              setPendingAction({
                                kind: 'erasure',
                                request: req,
                                status: 'Completed',
                              })
                            }
                          >
                            {tr('Execute Erasure')}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            leftIcon={<XCircle className="h-3.5 w-3.5" />}
                            onClick={() =>
                              setPendingAction({
                                kind: 'erasure',
                                request: req,
                                status: 'Declined',
                              })
                            }
                          >
                            {tr('Decline')}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmationDialog
        open={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        onConfirm={handleConfirm}
        title={
          pendingAction?.kind === 'policy'
            ? tr('Confirm data retention policy change?')
            : tr('Confirm erasure request: {status}?', {
                status: pendingAction?.status ? tr(pendingAction.status) : '',
              })
        }
        description={
          pendingAction?.kind === 'policy'
            ? tr(
                'Save retention schedule (Uploads: {artifactDays} days, Audit Logs: {auditDays} days, Auto-purge: {autoPurge})? This compliance change will be recorded in the Audit Log.',
                {
                  artifactDays,
                  auditDays,
                  autoPurge: autoPurge ? tr('Enabled') : tr('Disabled'),
                }
              )
            : tr(
                'Mark erasure request {id} ({requester}) as "{status}"? This action will be recorded in the Administrator Audit Log.',
                {
                  id: pendingAction?.request.id ?? '',
                  requester: pendingAction?.request.requesterLabel
                    ? tr(pendingAction.request.requesterLabel)
                    : '',
                  status: pendingAction?.status ? tr(pendingAction.status) : '',
                }
              )
        }
        confirmLabel={tr('Confirm & Record')}
        variant={
          pendingAction?.kind === 'erasure' && pendingAction.status === 'Completed'
            ? 'danger'
            : 'default'
        }
      />
    </AppLayout>
  );
}
