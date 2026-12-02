import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Megaphone,
  Send,
  Trash2,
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
  type CampusSafetyAlert,
  type CommunityScamCategory,
} from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import type { RiskCategory } from '../../types/domain';

export function PlacementAdvisoriesPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const { campusAlerts, createCampusAlert, deleteCampusAlert } = usePlatformData();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CommunityScamCategory>('Fraudulent job offers');
  const [severity, setSeverity] = useState<RiskCategory>('high');
  const [scope, setScope] = useState<'Campus' | 'National'>('Campus');
  const [description, setDescription] = useState('');
  const [precautionsText, setPrecautionsText] = useState(
    'Do not transfer any upfront registration, training, or laptop deposit fees.\nVerify all off-campus offers through the InternShield Verified Recruiter Directory.'
  );
  const [scopeFilter, setScopeFilter] = useState<'all' | 'Campus' | 'National'>('all');
  const [error, setError] = useState<string | null>(null);
  const [publishedAlertId, setPublishedAlertId] = useState<string | null>(null);
  const [pendingArchive, setPendingArchive] = useState<CampusSafetyAlert | null>(null);

  const visibleAlerts = useMemo(() => {
    if (scopeFilter === 'all') return campusAlerts;
    return campusAlerts.filter((a) => a.scope === scopeFilter);
  }, [campusAlerts, scopeFilter]);

  if (!user) return null;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPublishedAlertId(null);

    if (!title.trim() || !description.trim()) {
      setError('Please enter both an advisory headline and detailed student guidance.');
      return;
    }

    const precautions = precautionsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const created = createCampusAlert({
      title,
      category,
      severity,
      scope,
      description,
      recommendedPrecautions:
        precautions.length > 0
          ? precautions
          : ['Contact the Placement Cell before sharing personal documents or fees.'],
    });

    setTitle('');
    setDescription('');
    setPublishedAlertId(created.id);
  };

  return (
    <AppLayout
      title={tr('Advisory Broadcasts & Alert Management')}
      description={tr(
        'Publish official campus safety advisories to students and manage active campus alerts.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Placement Cell'), to: '/app' },
        { label: tr('Advisories') },
      ]}
      showSearch={false}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Broadcast Composer */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>{tr('Broadcast Campus Advisory')}</CardTitle>
              <CardDescription>
                {tr('Published advisories appear immediately in the Student Campus Alerts feed.')}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePublish} className="space-y-4">
              {publishedAlertId && (
                <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 flex items-start gap-2 text-[12px] text-[#065F46]">
                  <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {tr(
                      'Advisory {id} published! Students can now see this alert on their Campus Alerts feed and Dashboard.',
                      { id: publishedAlertId }
                    )}
                  </span>
                </div>
              )}

              {error && (
                <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[12px] text-[#B91C1C]">
                  {tr(error)}
                </div>
              )}

              <FormField label={tr('Advisory Headline')} id="adv-title" required>
                <Input
                  id="adv-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={tr(
                    'e.g., Fake winter internship emails requesting UPI registration fees'
                  )}
                />
              </FormField>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <FormField label={tr('Threat Category')} id="adv-cat" required>
                  <Select
                    id="adv-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CommunityScamCategory)}
                  >
                    <option value="Fraudulent job offers">{tr('Fraudulent job offers')}</option>
                    <option value="Fake internships">{tr('Fake internships')}</option>
                    <option value="Suspicious recruiters">{tr('Suspicious recruiters')}</option>
                    <option value="Predatory loan apps">{tr('Predatory loan apps')}</option>
                    <option value="Other employment-related scams">
                      {tr('Other employment-related scams')}
                    </option>
                  </Select>
                </FormField>

                <FormField label={tr('Severity Level')} id="adv-sev" required>
                  <Select
                    id="adv-sev"
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as RiskCategory)}
                  >
                    <option value="medium">{tr('Medium Risk')}</option>
                    <option value="high">{tr('High Risk')}</option>
                    <option value="critical">{tr('Critical Risk')}</option>
                  </Select>
                </FormField>
              </div>

              <FormField label={tr('Distribution Scope')} id="adv-scope" required>
                <Select
                  id="adv-scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value as 'Campus' | 'National')}
                >
                  <option value="Campus">
                    {tr('Campus-Wide ({institution})', {
                      institution: user.institution ?? tr('Institution'),
                    })}
                  </option>
                  <option value="National">{tr('National Advisory Reference')}</option>
                </Select>
              </FormField>

              <FormField label={tr('Advisory Summary')} id="adv-desc" required>
                <Textarea
                  id="adv-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={tr(
                    'Explain the pattern students should watch for without exposing any student identities...'
                  )}
                />
              </FormField>

              <FormField
                label={tr('Recommended Student Precautions')}
                id="adv-precautions"
                helperText={tr('Enter one precaution per line.')}
              >
                <Textarea
                  id="adv-precautions"
                  rows={3}
                  value={precautionsText}
                  onChange={(e) => setPrecautionsText(e.target.value)}
                />
              </FormField>

              <Button
                type="submit"
                variant="accent"
                fullWidth
                leftIcon={<Send className="h-4 w-4" />}
              >
                {tr('Publish Campus Advisory')}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Active Alerts Management */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex-col sm:flex-row sm:items-center">
            <div>
              <CardTitle>
                {tr('Active Safety Alerts ({count})', { count: visibleAlerts.length })}
              </CardTitle>
              <CardDescription>
                {tr('Review active campus broadcasts and archive outdated notices.')}
              </CardDescription>
            </div>
            <div className="w-full sm:w-44">
              <Select
                aria-label={tr('Filter alerts by scope')}
                value={scopeFilter}
                onChange={(e) => setScopeFilter(e.target.value as 'all' | 'Campus' | 'National')}
              >
                <option value="all">{tr('All scopes')}</option>
                <option value="Campus">{tr('Campus only')}</option>
                <option value="National">{tr('National only')}</option>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {visibleAlerts.length === 0 ? (
              <EmptyState
                icon={<Megaphone className="h-5 w-5" />}
                title={tr('No advisories in this scope')}
                description={tr('Use the broadcast composer to issue a new campus safety alert.')}
              />
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {visibleAlerts.map((alert) => (
                  <div key={alert.id} className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 text-[12px]">
                        <span className="font-mono-tabular font-semibold text-[#142A4F]">
                          {alert.id}
                        </span>
                        <StatusBadge status={alert.severity} />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#356AE6] bg-[#EFF6FF] border border-[#BFDBFE] rounded px-2 py-0.5">
                          {tr(alert.scope)}
                        </span>
                        <span className="text-[#64748B]">{tr(alert.date)}</span>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        leftIcon={<Trash2 className="h-3.5 w-3.5 text-[#DC2626]" />}
                        onClick={() => setPendingArchive(alert)}
                      >
                        {tr('Archive')}
                      </Button>
                    </div>

                    <h3 className="font-display text-[15px] font-semibold text-[#142A4F]">
                      {tr(alert.title)}
                    </h3>
                    <p className="text-[13px] text-[#475569] leading-relaxed">
                      {tr(alert.description)}
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {tr('Issued by: {issuer} · Category: {category}', {
                        issuer: tr(alert.issuedBy),
                        category: tr(alert.category),
                      })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <ConfirmationDialog
        open={Boolean(pendingArchive)}
        onClose={() => setPendingArchive(null)}
        onConfirm={() => {
          if (pendingArchive) {
            deleteCampusAlert(pendingArchive.id);
            setPendingArchive(null);
          }
        }}
        title={tr('Archive campus safety alert?')}
        description={tr(
          'This removes "{title}" from the active student alert feed and records the action in the audit log.',
          { title: pendingArchive ? tr(pendingArchive.title) : '' }
        )}
        confirmLabel={tr('Archive Alert')}
        variant="danger"
      />
    </AppLayout>
  );
}
