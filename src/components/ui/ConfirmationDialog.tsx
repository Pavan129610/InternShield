import { AlertTriangle, ShieldAlert } from 'lucide-react';
import { Dialog } from './Dialog';
import { Button } from './Button';
import { useI18n } from '../../i18n/I18nContext';

export interface ConfirmationDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'danger';
  loading?: boolean;
}

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'default',
  loading = false,
}: ConfirmationDialogProps) {
  const { tr } = useI18n();
  const isDanger = variant === 'danger';

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {tr(cancelLabel)}
          </Button>
          <Button
            variant={isDanger ? 'danger' : 'primary'}
            onClick={onConfirm}
            loading={loading}
          >
            {tr(confirmLabel)}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-3.5">
        <div
          className={[
            'h-10 w-10 rounded-lg border flex items-center justify-center shrink-0',
            isDanger
              ? 'bg-[#FEF2F2] border-[#FECACA] text-[#DC2626]'
              : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#356AE6]',
          ].join(' ')}
        >
          {isDanger ? (
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        <p className="text-[14px] text-[#64748B] leading-relaxed pt-0.5">{description}</p>
      </div>
    </Dialog>
  );
}
