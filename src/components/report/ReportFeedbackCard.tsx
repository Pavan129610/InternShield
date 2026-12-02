import React, { useState } from 'react';
import { CheckCircle2, MessageSquare, MinusCircle, ThumbsDown, ThumbsUp } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  FormField,
  Textarea,
} from '../ui';
import type { ReportFeedbackEntry } from '../../context/StudentDataContext';
import { useI18n } from '../../i18n/I18nContext';

interface ReportFeedbackCardProps {
  existingFeedback?: ReportFeedbackEntry;
  onSubmitFeedback: (entry: ReportFeedbackEntry) => void;
}

const OPTIONS: {
  value: ReportFeedbackEntry['verdict'];
  label: string;
  icon: typeof ThumbsUp;
}[] = [
  { value: 'accurate', label: 'Accurate assessment', icon: ThumbsUp },
  { value: 'partially_accurate', label: 'Partially accurate', icon: MinusCircle },
  { value: 'inaccurate', label: 'Inaccurate / false signal', icon: ThumbsDown },
];

export function ReportFeedbackCard({
  existingFeedback,
  onSubmitFeedback,
}: ReportFeedbackCardProps) {
  const { tr } = useI18n();
  const [selectedVerdict, setSelectedVerdict] = useState<ReportFeedbackEntry['verdict'] | null>(
    existingFeedback?.verdict ?? null
  );
  const [comment, setComment] = useState(existingFeedback?.comment ?? '');
  const [error, setError] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVerdict) {
      setError('Select whether this assessment was accurate, partially accurate, or inaccurate.');
      return;
    }
    setError('');
    const nowLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    onSubmitFeedback({
      verdict: selectedVerdict,
      comment: comment.trim() || undefined,
      submittedAt: nowLabel,
    });
    setJustSubmitted(true);
  };

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>{tr('Submit Assessment Feedback')}</CardTitle>
          <CardDescription>
            {tr('Help improve indicator explanations and false-positive screening (FR-RPT-05).')}
          </CardDescription>
        </div>
        <MessageSquare className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div
            className="flex flex-wrap gap-2.5"
            role="radiogroup"
            aria-label={tr('Assessment accuracy rating')}
          >
            {OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isSelected = selectedVerdict === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setSelectedVerdict(opt.value);
                    if (error) setError('');
                    if (justSubmitted) setJustSubmitted(false);
                  }}
                  className={[
                    'inline-flex items-center gap-2 px-3.5 py-2 rounded-md border text-[13px] font-medium transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-[#142A4F] border-[#142A4F] text-white'
                      : 'bg-white border-[#CBD5E1] text-[#172033] hover:bg-[#F8FAFC]',
                  ].join(' ')}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tr(opt.label)}</span>
                </button>
              );
            })}
          </div>

          <FormField
            id="report-feedback-comment"
            label={tr('Additional Context (Optional)')}
            helperText={tr(
              'Let us know if any finding was unclear or if you verified the entity independently.'
            )}
            error={error ? tr(error) : undefined}
          >
            <Textarea
              id="report-feedback-comment"
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                if (justSubmitted) setJustSubmitted(false);
              }}
              placeholder={tr(
                'Share optional feedback on the accuracy or clarity of these findings...'
              )}
              className="min-h-[84px]"
            />
          </FormField>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div>
              {(justSubmitted || existingFeedback) && (
                <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#047857]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {existingFeedback
                      ? tr('Feedback recorded ({date}) for quality review.', {
                          date: existingFeedback.submittedAt,
                        })
                      : tr('Feedback recorded for quality review.')}
                  </span>
                </p>
              )}
            </div>
            <Button type="submit" variant="primary" size="sm">
              {tr(existingFeedback ? 'Update Feedback' : 'Submit Feedback')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
