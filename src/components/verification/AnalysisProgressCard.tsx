import { CheckCircle2, Circle, Info, Loader2 } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Card, CardContent } from '../ui';

export const ANALYSIS_STAGES = [
  {
    id: 'validate',
    title: 'Validating submission',
    detail: 'Checking file format, size boundaries, and required submission fields statically.',
  },
  {
    id: 'extract',
    title: 'Extracting information',
    detail: 'Parsing submitted text, sender details, URLs, and document metadata.',
  },
  {
    id: 'indicators',
    title: 'Checking available indicators',
    detail: 'Screening against scam fee phrases, urgency cues, and demo registry entries.',
  },
  {
    id: 'prepare',
    title: 'Preparing risk assessment',
    detail: 'Composing explainable risk indicators, advisory verdict, and next steps.',
  },
] as const;

interface AnalysisProgressCardProps {
  activeStageIndex: number;
  submissionTitle: string;
}

export function AnalysisProgressCard({
  activeStageIndex,
  submissionTitle,
}: AnalysisProgressCardProps) {
  const { tr } = useI18n();
  const progressPercent = Math.min(
    100,
    Math.round(((activeStageIndex + 1) / ANALYSIS_STAGES.length) * 100)
  );

  return (
    <Card>
      <CardContent className="p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-[20px] font-semibold text-[#142A4F] tracking-[-0.015em]">
              {tr('Running Prototype Assessment')}
            </h2>
            <span className="font-mono-tabular text-[13px] font-semibold text-[#356AE6]">
              {progressPercent}%
            </span>
          </div>
          <p className="text-[14px] text-[#64748B]">
            {tr('Evaluating')}{' '}
            <span className="font-medium text-[#172033]">{submissionTitle}</span>
          </p>
          <div className="h-2 bg-[#F1F5F9] rounded-full overflow-hidden pt-0">
            <div
              className="h-full bg-[#356AE6] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <ol className="space-y-3" aria-label={tr('Analysis stages')}>
          {ANALYSIS_STAGES.map((stage, idx) => {
            const isDone = idx < activeStageIndex;
            const isCurrent = idx === activeStageIndex;

            return (
              <li
                key={stage.id}
                className={[
                  'rounded-lg border px-4 py-3.5 flex items-start gap-3 transition-colors',
                  isCurrent
                    ? 'border-[#BFDBFE] bg-[#EFF6FF]/60'
                    : isDone
                      ? 'border-[#E2E8F0] bg-[#F8FAFC]/80'
                      : 'border-[#E2E8F0] bg-white opacity-70',
                ].join(' ')}
              >
                <span className="mt-0.5 shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#059669]" aria-hidden="true" />
                  ) : isCurrent ? (
                    <Loader2
                      className="h-4.5 w-4.5 text-[#356AE6] animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle className="h-4.5 w-4.5 text-[#CBD5E1]" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0">
                  <p
                    className={[
                      'text-[14px] font-semibold',
                      isCurrent ? 'text-[#142A4F]' : 'text-[#172033]',
                    ].join(' ')}
                  >
                    {tr(stage.title)}
                  </p>
                  <p className="text-[12px] text-[#64748B] mt-0.5">{tr(stage.detail)}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#64748B]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-[#172033]">{tr('Prototype simulation notice:')}</strong>{' '}
            {tr(
              'This stage runs local indicator screening only. Real external WHOIS/DNS, MCA company registry, live OCR, and app-store API lookups are not connected in this prototype.'
            )}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
