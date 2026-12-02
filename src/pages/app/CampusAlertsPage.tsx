import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Info,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Select,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import {
  usePlatformData,
  type CommunityScamCategory,
} from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { ROLE_METADATA } from '../../services/authService';
import type { RiskCategory } from '../../types/domain';

type IncidentScenario = 'upi_loss' | 'loan_harassment' | 'identity_exposure';

const HANDOFF_GUIDES: Record<
  IncidentScenario,
  {
    label: string;
    portalCategory: string;
    checklist: string[];
    urgencyNote: string;
  }
> = {
  upi_loss: {
    label: 'Paid an upfront fee / UPI transfer',
    portalCategory: 'Financial Fraud → UPI / Online Banking Fraud',
    urgencyNote:
      'Call National Cyber Crime Helpline 1930 immediately (within the Golden Hour) to improve the chance of freezing transferred funds.',
    checklist: [
      'Save the 12-digit UPI UTR / transaction reference number and exact transfer timestamp.',
      'Capture screenshots of the UPI payment receipt, beneficiary handle, and chat/offer letter.',
      'Note the fraudster’s phone number, sender email address, and bank/wallet account details.',
      'File your complaint manually at cybercrime.gov.in using the category above and keep your acknowledgement number.',
    ],
  },
  loan_harassment: {
    label: 'Predatory loan app harassment',
    portalCategory: 'Other Cyber Crime → Unlawful Digital Lending / Extortion',
    urgencyNote:
      'Do not pay extortion demands or install additional apps. Alert trusted contacts if the app accessed your phonebook.',
    checklist: [
      'Record the app name, Android package ID, download link/source, and developer details.',
      'Save screenshots of threatening messages, call logs, and abusive WhatsApp numbers.',
      'Revoke contacts, SMS, storage, and call-log permissions and uninstall the app after preserving evidence.',
      'Submit your complaint manually on cybercrime.gov.in and preserve your acknowledgement receipt.',
    ],
  },
  identity_exposure: {
    label: 'Shared Aadhaar, PAN, or OTP on fake offer',
    portalCategory: 'Online Job Fraud / Identity Theft',
    urgencyNote:
      'If a bank OTP was shared, contact your bank’s fraud desk immediately to block cards or net-banking access.',
    checklist: [
      'Lock Aadhaar biometrics via the official UIDAI mAadhaar portal if Aadhaar details were shared.',
      'Preserve the full offer letter PDF, recruiter email headers, and chat transcripts.',
      'Monitor your bank statements and credit report for unauthorized accounts or inquiries.',
      'Report the impersonation manually on cybercrime.gov.in under Online Job Fraud.',
    ],
  },
};

export function CampusAlertsPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const { campusAlerts } = usePlatformData();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CommunityScamCategory>('all');
  const [severityFilter, setSeverityFilter] = useState<'all' | RiskCategory>('all');
  const [scenario, setScenario] = useState<IncidentScenario>('upi_loss');

  const filteredAlerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return campusAlerts.filter((alert) => {
      if (categoryFilter !== 'all' && alert.category !== categoryFilter) return false;
      if (severityFilter !== 'all' && alert.severity !== severityFilter) return false;
      if (q) {
        const match =
          alert.title.toLowerCase().includes(q) ||
          tr(alert.title).toLowerCase().includes(q) ||
          alert.description.toLowerCase().includes(q) ||
          tr(alert.description).toLowerCase().includes(q) ||
          alert.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [campusAlerts, searchQuery, categoryFilter, severityFilter, tr]);

  if (!user) return null;

  const roleMeta = ROLE_METADATA[user.role];
  const guide = HANDOFF_GUIDES[scenario];
  const hasFilters =
    Boolean(searchQuery.trim()) || categoryFilter !== 'all' || severityFilter !== 'all';

  return (
    <AppLayout
      title={tr('Campus Safety Alerts')}
      description={tr(
        'Monitor active campus and national scam advisories with recommended precautions and guided cybercrime reporting.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: roleMeta.label, to: '/app' },
        { label: 'Campus Alerts' },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        {/* Demo Data Notice */}
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Demonstration Campus Safety Feed:')}</strong>{' '}
            {tr(
              'Advisories below use clearly labeled demonstration data illustrating common internship, recruitment, and lending-app scam patterns.'
            )}
          </p>
        </div>

        {/* Alert Feed Card */}
        <Card>
          <div className="p-4 sm:p-5 border-b border-[#E2E8F0] bg-[#F8FAFC]/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="w-full md:w-80">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr('Search campus alerts...')}
                leftAdornment={<Search className="h-4 w-4" />}
                aria-label={tr('Search campus alerts')}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="w-full sm:w-52">
                <Select
                  aria-label={tr('Filter alerts by category')}
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value as 'all' | CommunityScamCategory)
                  }
                >
                  <option value="all">{tr('All categories')}</option>
                  <option value="Fake internships">{tr('Fake internships')}</option>
                  <option value="Fraudulent job offers">{tr('Fraudulent job offers')}</option>
                  <option value="Suspicious recruiters">{tr('Suspicious recruiters')}</option>
                  <option value="Predatory loan apps">{tr('Predatory loan apps')}</option>
                  <option value="Other employment-related scams">
                    {tr('Other employment scams')}
                  </option>
                </Select>
              </div>

              <div className="w-full sm:w-40">
                <Select
                  aria-label={tr('Filter alerts by severity')}
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value as 'all' | RiskCategory)}
                >
                  <option value="all">{tr('All severities')}</option>
                  <option value="critical">{tr('Critical')}</option>
                  <option value="high">{tr('High')}</option>
                  <option value="medium">{tr('Medium')}</option>
                  <option value="low">{tr('Low')}</option>
                </Select>
              </div>

              {hasFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('all');
                    setSeverityFilter('all');
                  }}
                >
                  {tr('Reset')}
                </Button>
              )}
            </div>
          </div>

          <CardContent className="p-5 space-y-4">
            {filteredAlerts.length === 0 ? (
              <EmptyState
                icon={<Bell className="h-5 w-5" />}
                title={tr('No matching campus alerts')}
                description={tr(
                  'Try clearing your search or severity filter to view all demonstration advisories.'
                )}
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                      setSeverityFilter('all');
                    }}
                  >
                    {tr('Clear filters')}
                  </Button>
                }
              />
            ) : (
              <div className="space-y-4">
                {filteredAlerts.map((alert) => (
                  <article
                    key={alert.id}
                    className="rounded-lg border border-[#E2E8F0] bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-[12px]">
                          <StatusBadge status={alert.severity} />
                          <span className="px-2 py-0.5 rounded bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] font-medium">
                            {tr(alert.category)}
                          </span>
                          <span className="text-[#64748B]">
                            {tr('{scope} Advisory', { scope: tr(alert.scope) })}
                          </span>
                        </div>
                        <h2 className="font-display text-[17px] font-semibold text-[#142A4F] leading-snug">
                          {tr(alert.title)}
                        </h2>
                      </div>

                      <div className="text-left sm:text-right text-[12px] text-[#64748B] shrink-0 space-y-0.5">
                        <p className="inline-flex items-center gap-1.5 font-mono-tabular text-[#172033] font-medium">
                          <Calendar className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                          {alert.date}
                        </p>
                        <p>{tr(alert.issuedBy)}</p>
                      </div>
                    </div>

                    <p className="text-[14px] text-[#172033] leading-relaxed">
                      {tr(alert.description)}
                    </p>

                    <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/80 p-4 space-y-2">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#475569] flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                        {tr('Recommended Precautions')}
                      </p>
                      <ul className="space-y-1.5">
                        {alert.recommendedPrecautions.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13px] text-[#172033] leading-relaxed"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-[#059669] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{tr(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* GUIDED HAND-OFF TO NATIONAL CYBER CRIME REPORTING PORTAL */}
        <Card>
          <CardHeader className="flex-col sm:flex-row sm:items-center">
            <div>
              <CardTitle>{tr('Guided Hand-Off: National Cyber Crime Reporting Portal')}</CardTitle>
              <CardDescription>
                {tr(
                  'Prepare your evidence before filing an official complaint at cybercrime.gov.in or calling Helpline 1930 (FR-COM-05).'
                )}
              </CardDescription>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] font-mono-tabular text-[12px] font-semibold shrink-0">
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              {tr('Helpline 1930')}
            </span>
          </CardHeader>

          <CardContent className="space-y-5">
            {/* Explicit Manual-Only Boundary */}
            <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-[12px] text-[#92400E] flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>{tr('Manual Official Filing Only:')}</strong>{' '}
                {tr(
                  'InternShield does not automatically file police reports or submit complaints to law enforcement on your behalf. Use the checklist below to prepare your evidence and submit directly on the official Government of India portal.'
                )}
              </p>
            </div>

            {/* Scenario Selector */}
            <div className="space-y-2">
              <p className="text-[13px] font-semibold text-[#142A4F]">
                {tr('1. Select what happened to see tailored filing guidance')}
              </p>
              <div
                className="flex flex-wrap gap-2"
                role="radiogroup"
                aria-label={tr('Incident scenario')}
              >
                {(Object.keys(HANDOFF_GUIDES) as IncidentScenario[]).map((key) => {
                  const active = scenario === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setScenario(key)}
                      className={[
                        'px-3.5 py-2 rounded-md border text-[13px] font-medium transition-colors cursor-pointer',
                        active
                          ? 'bg-[#142A4F] border-[#142A4F] text-white'
                          : 'bg-white border-[#CBD5E1] text-[#172033] hover:bg-[#F8FAFC]',
                      ].join(' ')}
                    >
                      {tr(HANDOFF_GUIDES[key].label)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tailored Preparation Steps */}
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/80 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
                    {tr('Recommended Portal Category')}
                  </p>
                  <p className="text-[14px] font-semibold text-[#142A4F] mt-0.5">
                    {tr(guide.portalCategory)}
                  </p>
                </div>
                <ShieldAlert className="h-4 w-4 text-[#DC2626] hidden sm:block" aria-hidden="true" />
              </div>

              <p className="text-[13px] text-[#172033] leading-relaxed font-medium">
                {tr(guide.urgencyNote)}
              </p>

              <ol className="space-y-2.5">
                {guide.checklist.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-[13px] text-[#172033] leading-relaxed"
                  >
                    <span className="h-5 w-5 rounded-full bg-[#142A4F] text-white font-mono-tabular text-[11px] font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{tr(step)}</span>
                  </li>
                ))}
              </ol>

              <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] text-[#64748B]">
                  {tr('Opens the official Government of India portal in a new tab.')}
                </span>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#142A4F] text-white text-[13px] font-medium hover:bg-[#1E3A6E] transition-colors"
                >
                  <span>{tr('Proceed to cybercrime.gov.in')}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
