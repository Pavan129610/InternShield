import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  FileSearch,
  Globe,
  Lock,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { PublicTopNav } from '../components/layout/PublicTopNav';
import { RiskReportPreview } from '../components/landing/RiskReportPreview';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';
import { useRouter } from '../router/RouterContext';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { useTheme } from '../context/ThemeContext';
import { canAccessAppRoute } from '../services/authorizationService';
import type { UserRole } from '../types/domain';

interface RoleShowcaseItem {
  role: UserRole;
  tabLabel: string;
  headline: string;
  description: string;
  capabilities: string[];
  ctaLabel: string;
}

const ROLE_SHOWCASE: RoleShowcaseItem[] = [
  {
    role: 'student',
    tabLabel: 'Students',
    headline: 'Check any offer, recruiter message, or lending app in seconds.',
    description:
      'Upload an offer letter PDF, paste a job link or recruiter chat, or enter a loan app package name. Receive a plain-language risk report with checkable evidence before taking action.',
    capabilities: [
      'Offer letter OCR, metadata inspection, and mandatory field checks (PDF, JPG, PNG, DOCX)',
      'Explainable 0–100 risk score with highlighted red-flag phrases and domain age proof',
      'Anonymous scam reporting and explicit consent-based sharing with your Placement Cell',
      'Guided summary and direct link-out to the National Cyber Crime Reporting Portal (1930)',
    ],
    ctaLabel: 'Preview Student Workspace',
  },
  {
    role: 'recruiter',
    tabLabel: 'Recruiters',
    headline: 'Establish verified trust with students and campus Placement Cells.',
    description:
      'Legitimate hiring teams verify their corporate identity once using official domains and registration details, making every published opening immediately distinguishable from impersonators.',
    capabilities: [
      'Organization verification workflow using official domain and registration proof (CIN)',
      'Verified Recruiter badge displayed across approved company profiles and openings',
      'Direct publication of verified internship and entry-level job openings',
      'Transparent appeal process with documented decisions if an entity is watchlisted',
    ],
    ctaLabel: 'Preview Recruiter Workspace',
  },
  {
    role: 'placement_officer',
    tabLabel: 'Placement Cells',
    headline: 'Spot emerging campus scam patterns early and warn students fast.',
    description:
      'Placement Cell Officers monitor anonymized, aggregated campus fraud trends without exposing private student submissions unless a student explicitly shares a case.',
    capabilities: [
      'Anonymized institutional dashboard covering scam categories and weekly trends',
      'One-click campus advisory broadcasts to notify enrolled students immediately',
      'Incoming recruiter vetting lookup against verified registry and risk signals',
      'Escalated case review workspace for student-shared reports with follow-up tracking',
    ],
    ctaLabel: 'Preview Placement Cell Workspace',
  },
  {
    role: 'administrator',
    tabLabel: 'Administrators',
    headline: 'Govern detection thresholds, watchlists, and AI models transparently.',
    description:
      'Platform administrators oversee human-in-the-loop moderation, verify recruiters, manage scam watchlists, and monitor AI precision, recall, and language fairness.',
    capabilities: [
      'Human-in-the-loop community report moderation before any watchlist update',
      'Configurable risk-category thresholds, indicator weights, and confidence cutoffs',
      'Versioned AI model governance with model cards, metrics, and safe rollback',
      'Tamper-evident audit logs and DPDP-aligned automated artifact retention controls',
    ],
    ctaLabel: 'Preview Admin Workspace',
  },
];

export function LandingPage() {
  const { navigate } = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { language, setLanguage, t, tr } = useI18n();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const [activeRoleTab, setActiveRoleTab] = useState<UserRole>('student');

  const selectedRole =
    ROLE_SHOWCASE.find((item) => item.role === activeRoleTab) ?? ROLE_SHOWCASE[0];

  const handlePrimaryCta = () => {
    if (isAuthenticated && canAccessAppRoute(user, '/app/verify')) {
      navigate('/app/verify');
    } else if (isAuthenticated) {
      navigate('/app');
    } else {
      navigate('/sign-in?redirect=/app/verify');
    }
  };

  const handlePreviewRole = (role: UserRole) => {
    if (isAuthenticated) {
      navigate('/app');
      return;
    }
    if (role === 'student') {
      navigate('/register/student');
    } else if (role === 'recruiter') {
      navigate('/register/recruiter');
    } else {
      navigate('/sign-in');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033] flex flex-col">
      <PublicTopNav />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          className={[
            'relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-24 border-b border-[#E2E8F0]',
            isDark
              ? 'bg-[radial-gradient(ellipse_75%_55%_at_50%_-12%,rgba(53,106,230,0.09),transparent_70%)]'
              : 'bg-[radial-gradient(ellipse_75%_55%_at_50%_-12%,rgba(53,106,230,0.055),transparent_70%)]',
          ].join(' ')}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Hero Proposition Column */}
              <div className="lg:col-span-6 lg:pt-5">
                <p className="text-[13px] font-medium text-[#356AE6] mb-4">
                  {tr('Fraud protection for students and early-career job seekers')}
                </p>

                <h1 className="font-display font-bold text-[#142A4F] tracking-[-0.03em] leading-[1.09] text-[clamp(2.25rem,4vw,3.35rem)] text-balance">
                  {t.heroHeadline}
                </h1>

                <p className="mt-5 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65] max-w-[540px]">
                  {t.heroSubheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    variant="accent"
                    size="lg"
                    onClick={handlePrimaryCta}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    {t.heroPrimaryCta}
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => navigate('#how-it-works')}
                  >
                    {t.heroSecondaryCta}
                  </Button>
                </div>

                {/* Quiet unboxed trust metadata */}
                <div className="mt-10 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-y-5 sm:gap-y-0 sm:divide-x divide-[#E2E8F0]">
                  <div className="sm:pr-5">
                    <p className="font-mono-tabular text-[15px] font-semibold text-[#142A4F]">
                      {tr('0–100 Score')}
                    </p>
                    <p className="text-[12px] text-[#64748B] mt-1 leading-relaxed">
                      {tr('Plain-language evidence with every verdict')}
                    </p>
                  </div>
                  <div className="sm:px-5">
                    <p className="font-mono-tabular text-[15px] font-semibold text-[#142A4F]">
                      {tr('Static Checks')}
                    </p>
                    <p className="text-[12px] text-[#64748B] mt-1 leading-relaxed">
                      {tr('Files and APKs are never executed')}
                    </p>
                  </div>
                  <div className="sm:pl-5">
                    <p className="font-mono-tabular text-[15px] font-semibold text-[#142A4F]">
                      {tr('EN & हिन्दी')}
                    </p>
                    <p className="text-[12px] text-[#64748B] mt-1 leading-relaxed">
                      {tr('Bilingual verification and reports')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hero Interactive Risk Report Preview */}
              <div className="lg:col-span-6">
                <RiskReportPreview />
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-16 sm:py-24 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#356AE6]">{tr('How InternShield works')}</p>
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-[#142A4F] tracking-[-0.025em] mt-2 leading-tight text-balance">
                {tr('From suspicious offer to checkable evidence in three steps.')}
              </h2>
              <p className="text-[15px] text-[#64748B] mt-3 leading-relaxed">
                {tr(
                  'Designed so a first-time student can submit an offer, message, or lending app in under three clicks and understand every factor behind the assessment.'
                )}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-[#E2E8F0]">
              <div className="pt-7 pb-4 md:pr-8 md:border-r border-[#E2E8F0]">
                <p className="font-mono-tabular text-[13px] font-semibold text-[#356AE6]">01.</p>
                <h3 className="font-display text-[17px] font-semibold text-[#172033] mt-2">
                  {tr('Submit an offer, message, or app')}
                </h3>
                <p className="text-[14px] text-[#64748B] mt-2 leading-relaxed">
                  {tr(
                    'Upload an offer letter (PDF, JPG, PNG, or DOCX up to 10 MB), paste a job link or recruiter chat, or enter a lending app store URL or package name. Indicate if any fee or ID document was requested.'
                  )}
                </p>
              </div>

              <div className="pt-7 pb-4 md:px-8 border-t md:border-t-0 md:border-r border-[#E2E8F0]">
                <p className="font-mono-tabular text-[13px] font-semibold text-[#356AE6]">02.</p>
                <h3 className="font-display text-[17px] font-semibold text-[#172033] mt-2">
                  {tr('Multi-signal AI and registry verification')}
                </h3>
                <p className="text-[14px] text-[#64748B] mt-2 leading-relaxed">
                  {tr(
                    'Files are validated and scanned statically. The detection engine runs NLP scam classification, OCR document checks, WHOIS and SPF/DKIM lookups, company CIN matching, and static app-permission audits.'
                  )}
                </p>
              </div>

              <div className="pt-7 pb-4 md:pl-8 border-t md:border-t-0 border-[#E2E8F0]">
                <p className="font-mono-tabular text-[13px] font-semibold text-[#356AE6]">03.</p>
                <h3 className="font-display text-[17px] font-semibold text-[#172033] mt-2">
                  {tr('Plain-language verdict and guided action')}
                </h3>
                <p className="text-[14px] text-[#64748B] mt-2 leading-relaxed">
                  {tr(
                    'Read the verdict first—Low, Medium, High, Critical, or Unable to Determine—backed by highlighted clauses, domain evidence, and clear next steps including Placement Cell sharing and 1930 cybercrime guidance.'
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COVERAGE BENTO SECTION */}
        <section id="coverage" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#356AE6]">{tr('Verification coverage')}</p>
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-[#142A4F] tracking-[-0.025em] mt-2 leading-tight text-balance">
                {tr('One unified platform for every common student fraud vector.')}
              </h2>
            </div>

            {/* Asymmetric 12-column grid (7/5 + 5/7) */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 shadow-[0_1px_2px_rgba(20,42,79,0.03)] hover:shadow-[0_12px_28px_-16px_rgba(20,42,79,0.14)]">
                <div>
                  <div className="h-10 w-10 rounded-lg bg-[#EEF2F7] border border-[#E2E8F0] text-[#142A4F] flex items-center justify-center">
                    <FileSearch className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#172033] mt-5">
                    {tr('Offer Letters & Document Authenticity')}
                  </h3>
                  <p className="text-[14px] text-[#64748B] mt-2.5 leading-relaxed max-w-xl">
                    {tr(
                      'Extracts text from scanned PDFs, images, and DOCX files using OCR to inspect mandatory corporate fields—company name, registered address, CIN, and signatory block—while flagging formatting discrepancies, upfront fee clauses, and file metadata anomalies.'
                    )}
                  </p>
                </div>
                <p className="text-[12px] text-[#64748B] mt-6 pt-4 border-t border-[#E2E8F0]">
                  {tr('Supports PDF, JPG, PNG, DOCX up to 10 MB · Auto-deleted after 30 days by default')}
                </p>
              </div>

              <div className="lg:col-span-5 bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 shadow-[0_1px_2px_rgba(20,42,79,0.03)] hover:shadow-[0_12px_28px_-16px_rgba(20,42,79,0.14)]">
                <div>
                  <div className="h-10 w-10 rounded-lg bg-[#EEF2F7] border border-[#E2E8F0] text-[#142A4F] flex items-center justify-center">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#172033] mt-5">
                    {tr('Predatory Loan & Finance Apps')}
                  </h3>
                  <p className="text-[14px] text-[#64748B] mt-2.5 leading-relaxed">
                    {tr(
                      'Evaluates store metadata and requested permissions such as contacts, SMS, call logs, and media gallery against RBI digital lending norms and known harassment complaint patterns.'
                    )}
                  </p>
                </div>
                <p className="text-[12px] text-[#64748B] mt-6 pt-4 border-t border-[#E2E8F0]">
                  {tr('Static metadata inspection only · APKs are never executed')}
                </p>
              </div>

              <div className="lg:col-span-5 bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 shadow-[0_1px_2px_rgba(20,42,79,0.03)] hover:shadow-[0_12px_28px_-16px_rgba(20,42,79,0.14)]">
                <div>
                  <div className="h-10 w-10 rounded-lg bg-[#EEF2F7] border border-[#E2E8F0] text-[#142A4F] flex items-center justify-center">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#172033] mt-5">
                    {tr('Sender Domain & Company Registry')}
                  </h3>
                  <p className="text-[14px] text-[#64748B] mt-2.5 leading-relaxed">
                    {tr(
                      'Checks domain registration age, SPF/DKIM authentication records, free-mail sender usage, look-alike domain similarity, and company registration status.'
                    )}
                  </p>
                </div>
                <p className="text-[12px] text-[#64748B] mt-6 pt-4 border-t border-[#E2E8F0]">
                  {tr('Graceful fallback if an external registry is temporarily unreachable')}
                </p>
              </div>

              <div className="lg:col-span-7 bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 shadow-[0_1px_2px_rgba(20,42,79,0.03)] hover:shadow-[0_12px_28px_-16px_rgba(20,42,79,0.14)]">
                <div>
                  <div className="h-10 w-10 rounded-lg bg-[#EEF2F7] border border-[#E2E8F0] text-[#142A4F] flex items-center justify-center">
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#172033] mt-5">
                    {tr('Job Postings, Recruiter Messages & Known-Scam Matching')}
                  </h3>
                  <p className="text-[14px] text-[#64748B] mt-2.5 leading-relaxed max-w-xl">
                    {tr(
                      'Analyzes recruitment messages and chat screenshots for registration fees, guaranteed-placement promises, artificial deadlines, OTP or bank requests, and shifts to private messaging—cross-referenced against moderated scam templates.'
                    )}
                  </p>
                </div>
                <p className="text-[12px] text-[#64748B] mt-6 pt-4 border-t border-[#E2E8F0]">
                  {tr('Returns “Unable to determine” with manual steps when evidence is insufficient')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FOUR-ROLE ECOSYSTEM SECTION */}
        <section id="institutions" className="py-16 sm:py-24 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-[13px] font-medium text-[#356AE6]">{tr('Role-based workspaces')}</p>
                <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-[#142A4F] tracking-[-0.025em] mt-2 leading-tight text-balance">
                  {tr('Built for students, verified recruiters, Placement Cells, and administrators.')}
                </h2>
              </div>

              {/* Functional Role Switcher Tabs */}
              <div
                role="tablist"
                aria-label={tr('InternShield user roles')}
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg border border-[#E2E8F0] self-start lg:self-auto"
              >
                {ROLE_SHOWCASE.map((item) => {
                  const active = item.role === activeRoleTab;
                  return (
                    <button
                      key={item.role}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveRoleTab(item.role)}
                      className={[
                        'px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0',
                        active
                          ? 'bg-white text-[#142A4F] shadow-[0_1px_2px_rgba(20,42,79,0.08)]'
                          : 'text-[#64748B] hover:text-[#172033]',
                      ].join(' ')}
                    >
                      {tr(item.tabLabel)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={[
                'mt-8 border border-[#E2E8F0] rounded-xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start',
                isDark ? 'bg-[#171B24]' : 'bg-[#F8FAFC]',
              ].join(' ')}
            >
              <div className="lg:col-span-5">
                <p className="text-[12px] font-semibold text-[#356AE6]">
                  {tr(selectedRole.tabLabel)}
                </p>
                <h3 className="font-display text-[22px] font-semibold text-[#142A4F] mt-2 leading-snug">
                  {tr(selectedRole.headline)}
                </h3>
                <p className="text-[14px] text-[#64748B] mt-3 leading-relaxed">
                  {tr(selectedRole.description)}
                </p>
                <div className="mt-6">
                  <Button
                    variant="primary"
                    onClick={() => handlePreviewRole(selectedRole.role)}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    {tr(selectedRole.ctaLabel)}
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-6 lg:border-l border-[#E2E8F0]">
                <p className="text-[12px] font-semibold text-[#142A4F] mb-4">
                  {tr('Core capabilities')}
                </p>
                <ul className="divide-y divide-[#E2E8F0]">
                  {selectedRole.capabilities.map((cap, idx) => (
                    <li key={cap} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3">
                      <span className="font-mono-tabular text-[12px] font-semibold text-[#356AE6] mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[14px] text-[#172033] leading-relaxed">{tr(cap)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECURITY, PRIVACY & RESPONSIBLE AI BAND */}
        <section id="security" className="internshield-security-band py-16 sm:py-20 bg-[#142A4F] text-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#93B4FF]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>{tr('Privacy & Responsible AI')}</span>
                </div>
                <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-white tracking-[-0.02em] mt-3 leading-tight text-balance">
                  {tr('Advisory, explainable, and built around student data protection.')}
                </h2>
                <p className="text-[15px] text-[#CBD5E1] mt-4 leading-relaxed">
                  {t.advisoryNotice}{' '}
                  {tr(
                    'InternShield never auto-blacklists an organization or files complaints without explicit human oversight.'
                  )}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="border border-white/[0.12] rounded-xl p-5 bg-white/[0.035]">
                  <ShieldCheck className="h-5 w-5 text-[#93B4FF]" aria-hidden="true" />
                  <h3 className="font-display text-[15px] font-semibold text-white mt-3">
                    {tr('DPDP Act 2023 Alignment')}
                  </h3>
                  <p className="text-[13px] text-[#CBD5E1] mt-1.5 leading-relaxed">
                    {tr(
                      'Informed consent before collection, encrypted storage, automatic 30-day artifact deletion, and on-demand student data erasure.'
                    )}
                  </p>
                </div>

                <div className="border border-white/[0.12] rounded-xl p-5 bg-white/[0.035]">
                  <Lock className="h-5 w-5 text-[#93B4FF]" aria-hidden="true" />
                  <h3 className="font-display text-[15px] font-semibold text-white mt-3">
                    {tr('Static-Only File Analysis')}
                  </h3>
                  <p className="text-[13px] text-[#CBD5E1] mt-1.5 leading-relaxed">
                    {tr(
                      'Uploaded documents are validated and scanned in isolation; APK files, macros, and scripts are never executed.'
                    )}
                  </p>
                </div>

                <div className="border border-white/[0.12] rounded-xl p-5 bg-white/[0.035]">
                  <UserCheck className="h-5 w-5 text-[#93B4FF]" aria-hidden="true" />
                  <h3 className="font-display text-[15px] font-semibold text-white mt-3">
                    {tr('Human Oversight & Appeals')}
                  </h3>
                  <p className="text-[13px] text-[#CBD5E1] mt-1.5 leading-relaxed">
                    {tr(
                      'Community reports require administrator moderation prior to watchlist entry, and watchlisted companies retain a documented appeal workflow.'
                    )}
                  </p>
                </div>

                <div className="border border-white/[0.12] rounded-xl p-5 bg-white/[0.035]">
                  <FileSearch className="h-5 w-5 text-[#93B4FF]" aria-hidden="true" />
                  <h3 className="font-display text-[15px] font-semibold text-white mt-3">
                    {tr('Guided Cybercrime Hand-Off')}
                  </h3>
                  <p className="text-[13px] text-[#CBD5E1] mt-1.5 leading-relaxed">
                    {tr('Generates structured incident summaries with direct links to')}{' '}
                    <a
                      href="https://cybercrime.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#93B4FF] underline underline-offset-2 hover:text-white"
                    >
                      cybercrime.gov.in
                    </a>{' '}
                    {tr('and the 1930 helpline without auto-submitting on your behalf.')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="py-16 sm:py-20 bg-[#F8FAFC]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-[#E2E8F0] rounded-xl px-6 py-10 sm:px-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_12px_32px_-16px_rgba(20,42,79,0.09)]">
              <div className="max-w-xl">
                <h2 className="font-display text-[24px] sm:text-[28px] font-bold text-[#142A4F] tracking-[-0.02em]">
                  {tr('Check an offer or lending app before taking the next step.')}
                </h2>
                <p className="text-[14px] text-[#64748B] mt-2 leading-relaxed">
                  {tr(
                    'Sign in to open the InternShield workspace for students, recruiters, Placement Cells, or administrators.'
                  )}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={handlePrimaryCta}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  {t.heroPrimaryCta}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E2E8F0]">
            <div>
              <Logo size="sm" />
              <p className="text-[13px] text-[#64748B] mt-2 max-w-md">
                {tr('AI-based fraud protection platform for students and early-career job seekers.')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#64748B]">
              <button
                type="button"
                onClick={() => navigate('#how-it-works')}
                className="hover:text-[#142A4F] transition-colors cursor-pointer"
              >
                {t.navHowItWorks}
              </button>
              <button
                type="button"
                onClick={() => navigate('#coverage')}
                className="hover:text-[#142A4F] transition-colors cursor-pointer"
              >
                {t.navCoverage}
              </button>
              <button
                type="button"
                onClick={() => navigate('#institutions')}
                className="hover:text-[#142A4F] transition-colors cursor-pointer"
              >
                {t.navInstitutions}
              </button>
              <button
                type="button"
                onClick={() => navigate('/sign-in')}
                className="hover:text-[#142A4F] transition-colors cursor-pointer"
              >
                {t.navSignIn}
              </button>

              {/* Accessible Language Selector on public pages (SRS 5.1) */}
              <div className="inline-flex items-center gap-1.5 pl-4 border-l border-[#E2E8F0]">
                <Globe className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`cursor-pointer transition-colors ${
                    language === 'en' ? 'font-semibold text-[#142A4F]' : 'hover:text-[#172033]'
                  }`}
                >
                  English
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`cursor-pointer transition-colors ${
                    language === 'hi' ? 'font-semibold text-[#142A4F]' : 'hover:text-[#172033]'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#64748B]">
            <p>{t.advisoryNotice}</p>
            <p className="shrink-0">© {new Date().getFullYear()} InternShield</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
