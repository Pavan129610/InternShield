import { Check } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

export type WorkflowStep = 1 | 2 | 3 | 4 | 5;

const STEPS: { step: WorkflowStep; label: string; shortLabel: string }[] = [
  { step: 1, label: 'Select Type', shortLabel: 'Type' },
  { step: 2, label: 'Enter Information', shortLabel: 'Details' },
  { step: 3, label: 'Review', shortLabel: 'Review' },
  { step: 4, label: 'Analysis', shortLabel: 'Analyze' },
  { step: 5, label: 'Results', shortLabel: 'Results' },
];

interface WorkflowStepperProps {
  currentStep: WorkflowStep;
  onStepClick?: (step: WorkflowStep) => void;
}

export function WorkflowStepper({ currentStep, onStepClick }: WorkflowStepperProps) {
  const { tr } = useI18n();

  return (
    <nav aria-label={tr('Verification workflow progress')} className="w-full">
      <ol className="grid grid-cols-5 gap-2 sm:gap-3">
        {STEPS.map((item) => {
          const isCompleted = currentStep > item.step;
          const isActive = currentStep === item.step;
          const canNavigate =
            Boolean(onStepClick) && isCompleted && currentStep !== 4 && currentStep !== 5;

          const circleClass = isCompleted
            ? 'bg-[#142A4F] border-[#142A4F] text-white'
            : isActive
              ? 'bg-[#356AE6] border-[#356AE6] text-white ring-4 ring-[#356AE6]/15'
              : 'bg-white border-[#CBD5E1] text-[#64748B]';

          const labelClass = isActive
            ? 'text-[#142A4F] font-semibold'
            : isCompleted
              ? 'text-[#172033] font-medium'
              : 'text-[#64748B]';

          return (
            <li key={item.step} className="relative flex flex-col items-center text-center">
              <button
                type="button"
                disabled={!canNavigate}
                onClick={() => canNavigate && onStepClick?.(item.step)}
                aria-current={isActive ? 'step' : undefined}
                className={[
                  'flex flex-col items-center gap-2 w-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] rounded-md py-1',
                  canNavigate ? 'cursor-pointer' : 'cursor-default',
                ].join(' ')}
              >
                <span
                  className={[
                    'h-7 w-7 rounded-full border text-[12px] font-mono-tabular font-semibold inline-flex items-center justify-center transition-colors',
                    circleClass,
                  ].join(' ')}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    item.step
                  )}
                </span>
                <span className={`text-[12px] leading-tight hidden sm:inline ${labelClass}`}>
                  {tr(item.label)}
                </span>
                <span className={`text-[11px] leading-tight sm:hidden ${labelClass}`}>
                  {tr(item.shortLabel)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
