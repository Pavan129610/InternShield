import { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui';
import type { StudentVerificationItem } from '../../context/StudentDataContext';
import { useI18n } from '../../i18n/I18nContext';
import {
  buildStructuredFindings,
  type StructuredFinding,
} from '../../utils/riskReportUtils';

interface FindingsSectionProps {
  item: StudentVerificationItem;
  onProvideMoreInfo: () => void;
}

type FilterTab = 'all' | 'risk' | 'positive' | 'unavailable';

function getFindingBadgeConfig(finding: StructuredFinding): {
  classes: string;
  icon: typeof ShieldAlert;
} {
  switch (finding.polarity) {
    case 'negative':
      return {
        classes: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
        icon: ShieldAlert,
      };
    case 'caution':
      return {
        classes: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
        icon: AlertTriangle,
      };
    case 'positive':
      return {
        classes: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
        icon: CheckCircle2,
      };
    case 'unavailable':
      return {
        classes: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
        icon: AlertCircle,
      };
  }
}

export function FindingsSection({ item, onProvideMoreInfo }: FindingsSectionProps) {
  const { language, tr } = useI18n();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const findings = useMemo(
    () => buildStructuredFindings(item, language),
    [item, language]
  );

  const counts = useMemo(() => {
    const risk = findings.filter((f) => f.polarity === 'negative' || f.polarity === 'caution').length;
    const positive = findings.filter((f) => f.polarity === 'positive').length;
    const unavailable = findings.filter((f) => f.polarity === 'unavailable').length;
    return { all: findings.length, risk, positive, unavailable };
  }, [findings]);

  const visibleFindings = useMemo(() => {
    if (activeTab === 'all') return findings;
    if (activeTab === 'risk') {
      return findings.filter((f) => f.polarity === 'negative' || f.polarity === 'caution');
    }
    if (activeTab === 'positive') {
      return findings.filter((f) => f.polarity === 'positive');
    }
    return findings.filter((f) => f.polarity === 'unavailable');
  }, [findings, activeTab]);

  const isUnableToDetermine =
    item.status !== 'failed' && item.riskCategory === 'unable_to_determine';
  const isAnalyzing = item.status === 'analyzing' || item.status === 'received';

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All Findings', count: counts.all },
    { id: 'risk', label: 'Risk & Caution', count: counts.risk },
    { id: 'positive', label: 'Positive Signals', count: counts.positive },
    { id: 'unavailable', label: 'Not Connected', count: counts.unavailable },
  ];

  return (
    <Card>
      <CardHeader className="flex-col sm:flex-row sm:items-center">
        <div>
          <CardTitle>{tr('Detailed Evidence & Findings')}</CardTitle>
          <CardDescription>
            {tr(
              'Both positive and risk indicators evaluated from your submission, explained in plain language.'
            )}
          </CardDescription>
        </div>

        {!isAnalyzing && findings.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label={tr('Filter findings')}
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={[
                    'px-2.5 py-1.5 rounded-md text-[12px] font-medium border transition-colors cursor-pointer',
                    selected
                      ? 'bg-[#142A4F] border-[#142A4F] text-white'
                      : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]',
                  ].join(' ')}
                >
                  {tr(tab.label)}{' '}
                  <span className="font-mono-tabular opacity-80">({tab.count})</span>
                </button>
              );
            })}
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Unable to Determine Banner */}
        {isUnableToDetermine && (
          <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <HelpCircle className="h-5 w-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[14px] font-semibold text-[#92400E]">
                  {tr('Unable to determine — insufficient verifiable evidence')}
                </p>
                <p className="text-[13px] text-[#92400E]/90 mt-1 leading-relaxed">
                  {tr(
                    'InternShield avoids guessing when key identifiers (such as an official offer letter, corporate domain, job URL, or full message text) are missing. Submit additional evidence for a stronger assessment.'
                  )}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={onProvideMoreInfo}
              className="shrink-0 bg-white"
            >
              {tr('Submit More Evidence')}
            </Button>
          </div>
        )}

        {/* Analyzing State */}
        {isAnalyzing && findings.length === 0 ? (
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-[13px] text-[#64748B]">
            {tr('Detailed findings will populate here as soon as analysis finishes.')}
          </div>
        ) : visibleFindings.length === 0 ? (
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-[13px] text-[#64748B]">
            {tr('No findings in this filter category for the current submission.')}
          </div>
        ) : (
          <div className="space-y-3.5">
            {visibleFindings.map((finding) => {
              const badge = getFindingBadgeConfig(finding);
              const StatusIcon = badge.icon;

              return (
                <article
                  key={finding.id}
                  className="rounded-lg border border-[#E2E8F0] bg-white p-4 sm:p-5 space-y-3"
                >
                  {/* Row 1: Finding Title + Non-Color-Only Status Badge */}
                  <div className="flex flex-wrap items-start justify-between gap-2.5">
                    <h3 className="font-display text-[15px] font-semibold text-[#142A4F] leading-snug">
                      {finding.title}
                    </h3>
                    <span
                      className={[
                        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-[12px] font-medium whitespace-nowrap shrink-0',
                        badge.classes,
                      ].join(' ')}
                    >
                      <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{finding.statusLabel}</span>
                    </span>
                  </div>

                  {/* Row 2: Plain-Language Explanation */}
                  <p className="text-[14px] text-[#172033] leading-relaxed">
                    {finding.explanation}
                  </p>

                  {/* Optional Checkable Evidence Snippet */}
                  {finding.evidence && (
                    <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B] mb-1">
                        {tr('Observed Evidence')}
                      </p>
                      <p className="font-mono text-[12px] text-[#334155] leading-relaxed break-words">
                        {finding.evidence}
                      </p>
                    </div>
                  )}

                  {/* Row 3: Why It Matters */}
                  <div className="pt-2.5 border-t border-[#F1F5F9] flex items-start gap-2 text-[13px] text-[#64748B] leading-relaxed">
                    <Info
                      className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p>
                      <span className="font-semibold text-[#475569]">{tr('Why it matters:')} </span>
                      {finding.whyItMatters}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
