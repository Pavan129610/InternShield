import { useState } from 'react';
import { Building2, Check, Copy, ShieldCheck } from 'lucide-react';
import { Button, Checkbox, Dialog } from '../ui';
import type { StudentVerificationItem } from '../../context/StudentDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { ADVISORY_DISCLAIMER, SUBMISSION_TYPE_LABELS } from '../../utils/riskReportUtils';

interface ShareReportModalProps {
  open: boolean;
  onClose: () => void;
  item: StudentVerificationItem;
  alreadyShared: boolean;
  onConfirmSharePlacementCell: () => void;
}

export function ShareReportModal({
  open,
  onClose,
  item,
  alreadyShared,
  onConfirmSharePlacementCell,
}: ShareReportModalProps) {
  const { tr } = useI18n();
  const [consentChecked, setConsentChecked] = useState(false);
  const [copied, setCopied] = useState(false);

  const summaryText = [
    tr('InternShield Risk Assessment Summary (Simulated Prototype)'),
    `${tr('Verification ID:')} ${item.id} (${item.report.id})`,
    `${tr('Submitted Item:')} ${tr(item.title)} — ${item.entityName}`,
    `${tr('Type:')} ${tr(SUBMISSION_TYPE_LABELS[item.type])} | ${tr('Date:')} ${item.submittedDate}`,
    `${tr('Risk Score:')} ${
      item.report.riskScore !== null ? `${item.report.riskScore}/100` : tr('Not scored')
    } | ${tr('Category:')} ${item.riskCategory ?? item.status}`,
    `${tr('Summary:')} ${tr(item.report.summary)}`,
    `${tr('Disclaimer:')} ${tr(ADVISORY_DISCLAIMER)}`,
  ].join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback copy via temporary textarea if clipboard permission is blocked in iframe
      const area = document.createElement('textarea');
      area.value = summaryText;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={tr('Share Risk Assessment Report')}
      description={tr(
        'Reports stay strictly private to your account unless you explicitly share them.'
      )}
      size="md"
      footer={
        <Button variant="outline" size="sm" onClick={onClose}>
          {tr('Close')}
        </Button>
      }
    >
      <div className="space-y-5">
        {/* Option 1: Placement Cell Consent Share (FR-RPT-06) */}
        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
          <div className="flex items-start gap-3">
            <span className="h-9 w-9 rounded-lg bg-white border border-[#E2E8F0] text-[#142A4F] inline-flex items-center justify-center shrink-0">
              <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-[14px] font-semibold text-[#142A4F]">
                {tr('Share with Institution Placement Cell')}
              </h3>
              <p className="text-[12px] text-[#64748B] mt-0.5 leading-relaxed">
                {tr(
                  'Send this advisory summary to your institution’s Placement Cell Officer so they can vet the recruiter or warn other students (FR-RPT-06).'
                )}
              </p>
            </div>
          </div>

          {alreadyShared ? (
            <div className="rounded-md border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-[13px] text-[#047857] flex items-center gap-2 font-medium">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{tr('Shared with your Placement Cell (explicit consent recorded).')}</span>
            </div>
          ) : (
            <>
              <Checkbox
                id="share-pc-consent"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                label={tr('I explicitly consent to share this report with my Placement Cell Officer')}
                description={tr(
                  'Only this report summary is shared; your other verification history remains private.'
                )}
              />
              <Button
                variant="primary"
                size="sm"
                disabled={!consentChecked}
                onClick={() => {
                  onConfirmSharePlacementCell();
                  setConsentChecked(false);
                }}
              >
                {tr('Confirm & Share with Placement Cell')}
              </Button>
            </>
          )}
        </div>

        {/* Option 2: Copy Summary */}
        <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-[14px] font-semibold text-[#142A4F]">
                {tr('Copy Advisory Summary')}
              </h3>
              <p className="text-[12px] text-[#64748B] mt-0.5">
                {tr(
                  'Copy a plain-text summary (including the simulated notice and disclaimer) to share with a mentor or faculty advisor.'
                )}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              leftIcon={copied ? <Check className="h-3.5 w-3.5 text-[#059669]" /> : <Copy className="h-3.5 w-3.5" />}
              onClick={handleCopySummary}
              className="shrink-0"
            >
              {tr(copied ? 'Copied' : 'Copy text')}
            </Button>
          </div>
          <pre className="font-mono text-[11px] text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-3 whitespace-pre-wrap leading-relaxed max-h-36 overflow-y-auto">
            {summaryText}
          </pre>
        </div>
      </div>
    </Dialog>
  );
}
