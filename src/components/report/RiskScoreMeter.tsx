import { useTheme } from '../../context/ThemeContext';
import { useI18n } from '../../i18n/I18nContext';
import {
  AlertOctagon,
  AlertTriangle,
  Gauge,
  HelpCircle,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { StatusBadge } from '../ui';
import type { RequestStatus, RiskCategory } from '../../types/domain';
import { getConfidenceSummary } from '../../utils/riskReportUtils';

interface RiskScoreMeterProps {
  score: number | null;
  category: RiskCategory | null;
  status: RequestStatus;
  confidence: number;
  summary: string;
}

const BANDS: {
  id: Exclude<RiskCategory, 'unable_to_determine'>;
  label: string;
  range: string;
  widthPct: number;
  barClass: string;
}[] = [
  { id: 'low', label: 'Low', range: '0–39', widthPct: 40, barClass: 'bg-[#059669]' },
  { id: 'medium', label: 'Medium', range: '40–69', widthPct: 30, barClass: 'bg-[#D97706]' },
  { id: 'high', label: 'High', range: '70–87', widthPct: 18, barClass: 'bg-[#DC2626]' },
  { id: 'critical', label: 'Critical', range: '88–100', widthPct: 12, barClass: 'bg-[#7F1D1D]' },
];

function getStrokeColor(category: RiskCategory | null, status: RequestStatus): string {
  if (status === 'failed') return '#DC2626';
  if (status === 'analyzing' || status === 'received') return '#356AE6';
  switch (category) {
    case 'critical':
      return '#7F1D1D';
    case 'high':
      return '#DC2626';
    case 'medium':
      return '#D97706';
    case 'low':
      return '#059669';
    default:
      return '#64748B';
  }
}

function getCategoryVerdictHeadline(category: RiskCategory | null, status: RequestStatus): string {
  if (status === 'failed') return 'Assessment Failed';
  if (status === 'analyzing' || status === 'received') return 'Assessment In Progress';
  switch (category) {
    case 'critical':
      return 'Critical Risk Detected';
    case 'high':
      return 'High Risk Detected';
    case 'medium':
      return 'Moderate Caution Advised';
    case 'low':
      return 'Low Risk Indicators';
    case 'unable_to_determine':
      return 'Unable to Determine Risk';
    default:
      return 'Pending Assessment';
  }
}

function renderVerdictIcon(category: RiskCategory | null, status: RequestStatus) {
  if (status === 'failed') {
    return <XCircle className="h-5 w-5 text-[#DC2626] shrink-0" aria-hidden="true" />;
  }
  if (status === 'analyzing' || status === 'received') {
    return <Loader2 className="h-5 w-5 text-[#356AE6] animate-spin shrink-0" aria-hidden="true" />;
  }
  switch (category) {
    case 'critical':
      return <AlertOctagon className="h-5 w-5 text-[#7F1D1D] shrink-0" aria-hidden="true" />;
    case 'high':
      return <ShieldAlert className="h-5 w-5 text-[#DC2626] shrink-0" aria-hidden="true" />;
    case 'medium':
      return <AlertTriangle className="h-5 w-5 text-[#D97706] shrink-0" aria-hidden="true" />;
    case 'low':
      return <ShieldCheck className="h-5 w-5 text-[#059669] shrink-0" aria-hidden="true" />;
    default:
      return <HelpCircle className="h-5 w-5 text-[#64748B] shrink-0" aria-hidden="true" />;
  }
}

export function RiskScoreMeter({
  score,
  category,
  status,
  confidence,
  summary,
}: RiskScoreMeterProps) {
  const { resolvedTheme } = useTheme();
  const { language, tr } = useI18n();
  const isDark = resolvedTheme === 'dark';

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const normalizedScore = score !== null ? Math.max(0, Math.min(100, score)) : 0;
  const dashOffset =
    score !== null ? circumference - (normalizedScore / 100) * circumference : circumference;

  const strokeColor = getStrokeColor(category, status);
  const confSummary = getConfidenceSummary(confidence, status, category, language);
  const headline = tr(getCategoryVerdictHeadline(category, status));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left: Circular Score Gauge */}
      <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/80 py-6 px-4">
        <div
          className="relative h-36 w-36 flex items-center justify-center"
          role="img"
          aria-label={
            score !== null
              ? tr('Composite risk score {score} out of 100, {headline}', { score, headline })
              : headline
          }
        >
          <svg className="h-36 w-36 -rotate-90" viewBox="0 0 132 132" aria-hidden="true">
            <circle
              cx="66"
              cy="66"
              r={radius}
              fill="none"
              stroke={isDark ? '#252A36' : '#E2E8F0'}
              strokeWidth="10"
            />
            {score !== null && (
              <circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke={strokeColor}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono-tabular text-[36px] font-bold text-[#142A4F] leading-none tracking-[-0.02em]">
              {score !== null ? score : '—'}
            </span>
            <span className="font-mono-tabular text-[12px] text-[#64748B] mt-1">
              {tr(score !== null ? 'of 100' : 'Not scored')}
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-col items-center gap-1.5 text-center">
          {category ? (
            <StatusBadge status={category} size="md" />
          ) : (
            <StatusBadge status={status} size="md" />
          )}
          <span className="text-[11px] font-medium text-[#64748B] uppercase tracking-[0.06em]">
            {tr('Simulated Risk Score')}
          </span>
        </div>
      </div>

      {/* Right: Verdict Headline, Plain-Language Summary, Horizontal Risk Meter & Confidence */}
      <div className="lg:col-span-8 space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {renderVerdictIcon(category, status)}
            <h2 className="font-display text-[20px] font-semibold text-[#142A4F] tracking-[-0.015em]">
              {headline}
            </h2>
          </div>
          <p className="text-[15px] text-[#172033] leading-relaxed">{tr(summary)}</p>
        </div>

        {/* 4-Tier Horizontal Risk Scale (Non-Color-Only: Position + Range Labels + Active Tier Text) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-medium text-[#475569]">{tr('Risk Severity Scale')}</span>
            <span className="font-mono-tabular text-[#64748B]">
              {score !== null
                ? tr('Score position: {score}/100', { score })
                : tr('Score unavailable')}
            </span>
          </div>

          <div className="relative pt-1">
            <div className="h-2.5 w-full rounded-full overflow-hidden flex gap-0.5 bg-[#E2E8F0]">
              {BANDS.map((band) => {
                const isActiveBand = category === band.id;
                return (
                  <div
                    key={band.id}
                    style={{ width: `${band.widthPct}%` }}
                    className={[
                      'h-full transition-opacity',
                      band.barClass,
                      score !== null && !isActiveBand ? 'opacity-25' : 'opacity-100',
                    ].join(' ')}
                  />
                );
              })}
            </div>

            {score !== null && (
              <div
                className="absolute top-0 -translate-x-1/2 flex flex-col items-center pointer-events-none"
                style={{ left: `${Math.max(2, Math.min(98, score))}%` }}
                aria-hidden="true"
              >
                <span
                  className={`h-4.5 w-1.5 rounded-full shadow-sm ${
                    isDark
                      ? 'bg-[#F8FAFC] ring-2 ring-[#13161D]'
                      : 'bg-[#142A4F] ring-2 ring-white'
                  }`}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2 pt-0.5 text-[11px]">
            {BANDS.map((band) => {
              const isCurrent = category === band.id;
              return (
                <div
                  key={band.id}
                  className={[
                    'rounded px-2 py-1 border',
                    isCurrent
                      ? 'border-[#142A4F] bg-[#F8FAFC] text-[#142A4F] font-semibold'
                      : 'border-transparent text-[#64748B]',
                  ].join(' ')}
                >
                  <span className="block leading-tight">{tr(band.label)}</span>
                  <span className="font-mono-tabular text-[10px] opacity-80">{band.range}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Confidence Indicator */}
        <div className="pt-3 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Gauge className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[13px] font-semibold text-[#172033]">
                {tr('Confidence Indicator:')}{' '}
                <span className="text-[#142A4F]">
                  {confSummary.level}
                  {confSummary.percent > 0 ? ` (${confSummary.percent}%)` : ''}
                </span>
              </p>
              <p className="text-[12px] text-[#64748B] mt-0.5">{confSummary.description}</p>
            </div>
          </div>

          <div
            className="flex items-center gap-1 shrink-0"
            aria-label={tr('Confidence level {level}, {bars} of 4 bars', {
              level: confSummary.level,
              bars: confSummary.segmentsFilled,
            })}
          >
            {[1, 2, 3, 4].map((seg) => (
              <span
                key={seg}
                className={[
                  'h-2 w-6 rounded-sm',
                  seg <= confSummary.segmentsFilled ? 'bg-[#142A4F]' : 'bg-[#E2E8F0]',
                ].join(' ')}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
