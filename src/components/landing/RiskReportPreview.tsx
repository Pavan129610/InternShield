import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  FileText,
  Mail,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { HERO_REPORT_PREVIEWS } from '../../services/verificationService';
import { useTheme } from '../../context/ThemeContext';
import { useI18n } from '../../i18n/I18nContext';
import type { RiskCategory, VerificationCheckResult } from '../../types/domain';

type ScenarioKey = 'offer' | 'loan' | 'email';

const SCENARIO_TABS: { key: ScenarioKey; label: string; icon: typeof FileText }[] = [
  { key: 'offer', label: 'Offer Letter', icon: FileText },
  { key: 'loan', label: 'Loan App', icon: Smartphone },
  { key: 'email', label: 'Recruiter Email', icon: Mail },
];

function getScoreBarColor(category: RiskCategory): string {
  switch (category) {
    case 'critical':
      return 'bg-[#991B1B]';
    case 'high':
      return 'bg-[#DC2626]';
    case 'medium':
      return 'bg-[#D97706]';
    case 'low':
      return 'bg-[#059669]';
    default:
      return 'bg-[#64748B]';
  }
}

function getOutcomeIndicator(outcome: VerificationCheckResult['outcome']) {
  if (outcome === 'pass') {
    return <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />;
  }
  if (outcome === 'warning') {
    return <AlertCircle className="h-4 w-4 text-[#D97706] shrink-0" aria-hidden="true" />;
  }
  return <ShieldAlert className="h-4 w-4 text-[#DC2626] shrink-0" aria-hidden="true" />;
}

export function RiskReportPreview() {
  const [scenario, setScenario] = useState<ScenarioKey>('offer');
  const { resolvedTheme } = useTheme();
  const { tr } = useI18n();
  const isDark = resolvedTheme === 'dark';
  const report = HERO_REPORT_PREVIEWS[scenario];

  return (
    <div
      className={[
        'rounded-xl overflow-hidden transition-[box-shadow,border-color] duration-200',
        isDark
          ? 'bg-[#13161D] border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_22px_50px_-18px_rgba(0,0,0,0.75),0_4px_12px_-2px_rgba(0,0,0,0.45)]'
          : 'bg-white border border-[#E2E8F0] shadow-[0_18px_44px_-16px_rgba(20,42,79,0.14),0_2px_6px_-2px_rgba(20,42,79,0.05)]',
      ].join(' ')}
    >
      {/* Interactive Scenario Selector Header */}
      <div
        className={[
          'px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3',
          isDark
            ? 'bg-[#171B24] border-[#252A36]'
            : 'bg-[#F8FAFC] border-[#E2E8F0]',
        ].join(' ')}
      >
        <span className="text-[12px] font-semibold text-[#142A4F] tracking-[-0.01em]">
          {tr('Sample Risk Report')}
        </span>

        <div
          role="tablist"
          aria-label={tr('Sample verification scenarios')}
          className={[
            'inline-flex items-center gap-0.5 p-0.5 rounded-lg border',
            isDark
              ? 'bg-[#0E1117] border-white/[0.07]'
              : 'bg-[#EEF2F7] border-[#E2E8F0]/80',
          ].join(' ')}
        >
          {SCENARIO_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = scenario === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScenario(tab.key)}
                className={[
                  'inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]',
                  active
                    ? isDark
                      ? 'bg-[#212633] text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_2px_rgba(0,0,0,0.4)]'
                      : 'bg-white text-[#142A4F] shadow-[0_1px_2px_rgba(20,42,79,0.09)]'
                    : isDark
                      ? 'text-[#8E98AA] hover:text-[#ECEFF4]'
                      : 'text-[#64748B] hover:text-[#172033]',
                ].join(' ')}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tr(tab.label)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Verdict First (SRS Section 5.1 mandatory order) */}
      <div className="p-5 sm:p-6 border-b border-[#E2E8F0]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[12px] text-[#64748B] flex items-center gap-1.5 flex-wrap">
              <span className="font-mono-tabular">{report.id}</span>
              <span aria-hidden="true">·</span>
              <span>{report.entityName}</span>
              <span aria-hidden="true">·</span>
              <span>{tr(report.submittedAt)}</span>
            </p>
            <h2 className="font-display text-[17px] font-semibold text-[#172033] mt-1.5 tracking-[-0.01em]">
              {tr(report.title)}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <div className="font-mono-tabular text-[26px] font-semibold leading-none text-[#142A4F]">
                {report.riskScore}
                <span className="text-[13px] font-normal text-[#64748B]">/100</span>
              </div>
              <p className="text-[11px] text-[#64748B] mt-1">{tr('Risk Score')}</p>
            </div>
          </div>
        </div>

        {/* Score scale bar + explicit color+text risk indicator */}
        <div className="mt-4 flex items-center gap-3">
          <StatusBadge status={report.riskCategory} size="md" />
          <div
            className={[
              'flex-1 h-2 rounded-full overflow-hidden',
              isDark
                ? 'bg-[#1D222D] ring-1 ring-inset ring-white/[0.06]'
                : 'bg-[#F1F5F9] ring-1 ring-inset ring-[#142A4F]/[0.05]',
            ].join(' ')}
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${getScoreBarColor(report.riskCategory)}`}
              style={{ width: `${report.riskScore ?? 0}%` }}
            />
          </div>
        </div>

        <p className="text-[13px] text-[#172033] leading-relaxed mt-4">{tr(report.summary)}</p>
      </div>

      {/* 2. Verification Signals & Checkable Evidence */}
      <div
        className={[
          'px-5 py-4 sm:px-6 border-b border-[#E2E8F0]',
          isDark ? 'bg-[#171B24]' : 'bg-[#F8FAFC]/70',
        ].join(' ')}
      >
        <p className="text-[12px] font-semibold text-[#142A4F] mb-3">{tr('Automated Checks')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
          {report.verificationChecks.map((item) => (
            <div key={item.check} className="flex items-start gap-2.5 text-[13px]">
              <span className="mt-0.5">{getOutcomeIndicator(item.outcome)}</span>
              <div className="min-w-0">
                <p className="font-medium text-[#172033] leading-snug">{tr(item.check)}</p>
                <p className="text-[12px] text-[#64748B] truncate mt-0.5">{tr(item.detail)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Plain-Language Evidence */}
      <div className="px-5 py-4 sm:px-6 border-b border-[#E2E8F0]">
        <p className="text-[12px] font-semibold text-[#142A4F] mb-2.5">{tr('Key Evidence')}</p>
        <ul className="space-y-3">
          {report.indicators.slice(0, 2).map((indicator) => (
            <li key={indicator.id} className="text-[13px]">
              <p className="font-medium text-[#172033]">{tr(indicator.label)}</p>
              <p
                className={[
                  'font-mono text-[12px] text-[#475569] rounded-md px-3 py-2 mt-1.5 leading-relaxed border',
                  isDark
                    ? 'bg-[#0E1117] border-[#252A36]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0]',
                ].join(' ')}
              >
                {indicator.evidence}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. Recommended Next Steps */}
      <div
        className={[
          'px-5 py-4 sm:px-6',
          isDark ? 'bg-[#171B24]' : 'bg-[#F8FAFC]',
        ].join(' ')}
      >
        <p className="text-[12px] font-semibold text-[#142A4F] mb-2.5">
          {tr('Recommended Next Steps')}
        </p>
        <ul className="space-y-1.5">
          {report.recommendedActions.slice(0, 2).map((action) => (
            <li
              key={action}
              className="flex items-start gap-1.5 text-[13px] text-[#172033] leading-snug"
            >
              <ChevronRight className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{tr(action)}</span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-[#64748B] mt-3.5 pt-3 border-t border-[#E2E8F0]">
          {tr('Advisory risk assessment · Model {version} · Confidence', {
            version: report.modelVersion,
          })}{' '}
          <span className="font-mono-tabular">{Math.round(report.confidence * 100)}%</span>
        </p>
      </div>
    </div>
  );
}
