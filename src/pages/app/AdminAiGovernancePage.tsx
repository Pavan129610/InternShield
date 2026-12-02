import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Info,
  Save,
  SlidersHorizontal,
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
  FormField,
  Input,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';

export function AdminAiGovernancePage() {
  const { user } = useAuth();
  const { aiGovernanceConfig, updateAiGovernanceConfig } = usePlatformData();
  const { tr } = useI18n();

  const [mediumMin, setMediumMin] = useState(String(aiGovernanceConfig.mediumMin));
  const [highMin, setHighMin] = useState(String(aiGovernanceConfig.highMin));
  const [criticalMin, setCriticalMin] = useState(String(aiGovernanceConfig.criticalMin));
  const [feeWeight, setFeeWeight] = useState(String(aiGovernanceConfig.weights.feeRequest));
  const [domainWeight, setDomainWeight] = useState(
    String(aiGovernanceConfig.weights.domainMismatch)
  );
  const [urgencyWeight, setUrgencyWeight] = useState(String(aiGovernanceConfig.weights.urgency));
  const [permissionWeight, setPermissionWeight] = useState(
    String(aiGovernanceConfig.weights.appPermission)
  );

  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  if (!user) return null;

  const parseAndValidate = () => {
    const m = Number(mediumMin);
    const h = Number(highMin);
    const c = Number(criticalMin);
    const wFee = Number(feeWeight);
    const wDom = Number(domainWeight);
    const wUrg = Number(urgencyWeight);
    const wPerm = Number(permissionWeight);

    if (
      [m, h, c, wFee, wDom, wUrg, wPerm].some((v) => Number.isNaN(v)) ||
      m < 10 ||
      m >= h ||
      h >= c ||
      c > 100
    ) {
      setError(
        tr(
          'Risk thresholds must satisfy 10 <= Medium < High < Critical <= 100, and all weights must be valid numbers.'
        )
      );
      return null;
    }

    if ([wFee, wDom, wUrg, wPerm].some((w) => w < 0 || w > 60)) {
      setError(tr('Indicator weights must be between 0 and 60 points.'));
      return null;
    }

    return {
      mediumMin: m,
      highMin: h,
      criticalMin: c,
      weights: {
        feeRequest: wFee,
        domainMismatch: wDom,
        urgency: wUrg,
        appPermission: wPerm,
      },
    };
  };

  const handleRequestSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedBanner(null);
    if (!parseAndValidate()) return;
    setConfirmOpen(true);
  };

  const handleConfirmSave = () => {
    const validated = parseAndValidate();
    if (!validated) return;
    updateAiGovernanceConfig(validated);
    setConfirmOpen(false);
    setSavedBanner(
      tr('Advisory risk threshold configuration saved and recorded in the Administrator Audit Log.')
    );
  };

  return (
    <AppLayout
      title={tr('AI Governance & Risk Thresholds')}
      description={tr(
        'Inspect active analysis engine transparency, evaluation availability, and advisory risk score thresholds.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: 'Administrator', to: '/app' },
        { label: 'AI Governance' },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        {savedBanner && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#065F46]">
            <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>{savedBanner}</span>
          </div>
        )}

        {/* Strict Prototype Transparency & Honesty Banner */}
        <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3.5 flex items-start gap-2.5 text-[12px] text-[#92400E]">
          <AlertTriangle className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Simulated Prototype Analyzer Notice:')}</strong>{' '}
            {tr(
              'This environment currently executes a deterministic, client-side heuristic analyzer ('
            )}
            <span className="font-mono">IS-SIM-1.0</span>
            {tr(') for demonstration purposes.')}{' '}
            <strong>{tr('No machine-learning model has been trained, benchmarked, or deployed')}</strong>{' '}
            {tr('in this prototype. Evaluation metrics are intentionally shown as')}{' '}
            <em>{tr('Not available')}</em>{' '}
            {tr('rather than displaying fabricated precision or recall scores.')}
          </p>
        </div>

        {/* Model Governance & Evaluation Transparency */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card className="lg:col-span-6">
            <CardHeader>
              <div>
                <CardTitle>{tr('Active Analysis Engine Registry')}</CardTitle>
                <CardDescription>
                  {tr('Honest runtime provenance and evaluation metric availability.')}
                </CardDescription>
              </div>
              <StatusBadge status="info" label={tr('Simulated Prototype')} />
            </CardHeader>
            <CardContent className="space-y-4">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {tr('Engine Version')}
                  </dt>
                  <dd className="font-mono font-semibold text-[#142A4F] mt-1 flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
                    IS-SIM-1.0
                  </dd>
                </div>

                <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {tr('Deployment Status')}
                  </dt>
                  <dd className="font-medium text-[#B45309] mt-1">
                    {tr('Simulated Local Prototype')}
                  </dd>
                </div>

                <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {tr('Decision Scope')}
                  </dt>
                  <dd className="text-[#172033] mt-1">
                    {tr(
                      'Strictly advisory risk indicators. Never auto-blacklists, blocks, or reports organizations.'
                    )}
                  </dd>
                </div>
              </dl>

              <div className="rounded-lg border border-[#E2E8F0] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
                  <span className="text-[12px] font-semibold text-[#142A4F]">
                    {tr('Model Evaluation Metrics')}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {tr('No trained ML model evaluated')}
                  </span>
                </div>
                <div className="divide-y divide-[#E2E8F0] text-[13px]">
                  {[
                    {
                      metric: 'Precision (Scam Detection)',
                      value: 'Not available',
                      note: 'Requires labeled production validation set and trained model',
                    },
                    {
                      metric: 'Recall (Scam Detection)',
                      value: 'Not available',
                      note: 'No trained classifier evaluated in this prototype',
                    },
                    {
                      metric: 'F1-Score',
                      value: 'Not available',
                      note: 'Pending offline benchmark pipeline',
                    },
                    {
                      metric: 'False Positive Rate (Legitimate Employers)',
                      value: 'Not available',
                      note: 'Must be measured before production ML rollout',
                    },
                  ].map((row) => (
                    <div
                      key={row.metric}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <div>
                        <p className="font-medium text-[#172033]">{tr(row.metric)}</p>
                        <p className="text-[11px] text-[#64748B]">{tr(row.note)}</p>
                      </div>
                      <span className="font-mono text-[12px] text-[#64748B] bg-[#F1F5F9] border border-[#CBD5E1] rounded px-2 py-0.5 self-start sm:self-center shrink-0">
                        {tr(row.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Editable Risk Threshold & Weight Configuration */}
          <Card className="lg:col-span-6">
            <CardHeader>
              <div>
                <CardTitle>{tr('Advisory Risk Threshold Configuration')}</CardTitle>
                <CardDescription>
                  {tr(
                    'Configure score bands (0–100) and simulated rule weights. Last updated {date} by {name}.',
                    {
                      date: aiGovernanceConfig.updatedAt,
                      name: aiGovernanceConfig.updatedBy,
                    }
                  )}
                </CardDescription>
              </div>
              <SlidersHorizontal className="h-4 w-4 text-[#356AE6] shrink-0" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRequestSave} className="space-y-5">
                {error && (
                  <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[12px] text-[#B91C1C]">
                    {error}
                  </div>
                )}

                <div className="space-y-3">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {tr('Risk Band Cutoffs (0–100 Scale)')}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <FormField label={tr('Medium Min')} id="thr-med" required>
                      <Input
                        id="thr-med"
                        type="number"
                        min={10}
                        max={80}
                        value={mediumMin}
                        onChange={(e) => setMediumMin(e.target.value)}
                      />
                    </FormField>
                    <FormField label={tr('High Min')} id="thr-high" required>
                      <Input
                        id="thr-high"
                        type="number"
                        min={20}
                        max={95}
                        value={highMin}
                        onChange={(e) => setHighMin(e.target.value)}
                      />
                    </FormField>
                    <FormField label={tr('Critical Min')} id="thr-crit" required>
                      <Input
                        id="thr-crit"
                        type="number"
                        min={30}
                        max={100}
                        value={criticalMin}
                        onChange={(e) => setCriticalMin(e.target.value)}
                      />
                    </FormField>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {tr('Simulated Indicator Weights (Demo Heuristic Engine)')}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <FormField label={tr('Upfront Fee / Deposit Weight')} id="w-fee">
                      <Input
                        id="w-fee"
                        type="number"
                        min={0}
                        max={60}
                        value={feeWeight}
                        onChange={(e) => setFeeWeight(e.target.value)}
                      />
                    </FormField>
                    <FormField label={tr('Domain Mismatch Weight')} id="w-dom">
                      <Input
                        id="w-dom"
                        type="number"
                        min={0}
                        max={60}
                        value={domainWeight}
                        onChange={(e) => setDomainWeight(e.target.value)}
                      />
                    </FormField>
                    <FormField label={tr('Artificial Urgency Weight')} id="w-urg">
                      <Input
                        id="w-urg"
                        type="number"
                        min={0}
                        max={60}
                        value={urgencyWeight}
                        onChange={(e) => setUrgencyWeight(e.target.value)}
                      />
                    </FormField>
                    <FormField label={tr('Invasive Loan App Permission Weight')} id="w-perm">
                      <Input
                        id="w-perm"
                        type="number"
                        min={0}
                        max={60}
                        value={permissionWeight}
                        onChange={(e) => setPermissionWeight(e.target.value)}
                      />
                    </FormField>
                  </div>
                </div>

                <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 flex items-start gap-2 text-[12px] text-[#64748B]">
                  <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {tr(
                      'Threshold adjustments affect only advisory risk band labels. Insufficient submissions still return “Unable to determine”.'
                    )}
                  </span>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    variant="primary"
                    leftIcon={<Save className="h-4 w-4" />}
                  >
                    {tr('Save Threshold Configuration')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmationDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmSave}
        title={tr('Confirm advisory risk threshold update?')}
        description={tr(
          'Update advisory bands to Medium >= {med}, High >= {high}, Critical >= {crit}? This governance configuration change will be recorded in the Administrator Audit Log.',
          { med: mediumMin, high: highMin, crit: criticalMin }
        )}
        confirmLabel={tr('Confirm & Record')}
      />
    </AppLayout>
  );
}
