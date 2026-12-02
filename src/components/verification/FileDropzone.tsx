import React, { useRef, useState } from 'react';
import { AlertCircle, FileText, Image as ImageIcon, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import {
  formatFileSize,
  OFFER_ALLOWED_EXTENSIONS,
  SCREENSHOT_ALLOWED_EXTENSIONS,
  validateUploadedFile,
  type UploadedFileMetadata,
} from '../../utils/verificationValidation';

interface FileDropzoneProps {
  id: string;
  mode: 'offer_document' | 'chat_screenshot';
  file: UploadedFileMetadata | null;
  onFileChange: (metadata: UploadedFileMetadata | null) => void;
  error?: string;
  onValidationError?: (message: string) => void;
}

export function FileDropzone({
  id,
  mode,
  file,
  onFileChange,
  error,
  onValidationError,
}: FileDropzoneProps) {
  const { language, tr } = useI18n();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState('');

  const acceptList =
    mode === 'offer_document'
      ? OFFER_ALLOWED_EXTENSIONS.join(',')
      : SCREENSHOT_ALLOWED_EXTENSIONS.join(',');

  const formatHint = tr(
    mode === 'offer_document'
      ? 'PDF, JPG, PNG, or DOCX · Maximum 10 MB'
      : 'JPG, PNG, or WEBP screenshot · Maximum 10 MB'
  );

  const activeError = error ? tr(error) : localError;

  const processFile = (candidate: File | undefined) => {
    if (!candidate) return;
    const result = validateUploadedFile(candidate, mode, language);
    if (!result.valid || !result.metadata) {
      const msg = result.error ?? tr('Unable to validate the selected file.');
      setLocalError(msg);
      onValidationError?.(msg);
      return;
    }
    setLocalError('');
    onValidationError?.('');
    onFileChange(result.metadata);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    processFile(selected);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    processFile(dropped);
  };

  const handleRemove = () => {
    setLocalError('');
    onValidationError?.('');
    onFileChange(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={acceptList}
        onChange={handleInputChange}
        className="sr-only"
      />

      {file ? (
        <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="h-10 w-10 rounded-lg bg-white border border-[#E2E8F0] text-[#142A4F] inline-flex items-center justify-center shrink-0">
              {mode === 'offer_document' ? (
                <FileText className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <ImageIcon className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-[14px] font-medium text-[#172033] truncate">{file.name}</p>
              <p className="text-[12px] text-[#64748B] flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                <span className="font-mono-tabular">{formatFileSize(file.sizeBytes)}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-[#047857]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {tr('Validated statically (not executed)')}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#E2E8F0] bg-white text-[12px] font-medium text-[#DC2626] hover:bg-[#FEF2F2] hover:border-[#FECACA] transition-colors shrink-0 cursor-pointer"
            aria-label={tr('Remove {name}', { name: file.name })}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tr('Remove')}</span>
          </button>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={[
            'rounded-lg border border-dashed p-6 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]',
            activeError
              ? 'border-[#DC2626] bg-[#FEF2F2]/40'
              : isDragging
                ? 'border-[#356AE6] bg-[#EFF6FF]/60'
                : 'border-[#CBD5E1] bg-[#F8FAFC]/70 hover:border-[#356AE6]/60 hover:bg-[#F8FAFC]',
          ].join(' ')}
        >
          <div className="mx-auto h-10 w-10 rounded-lg bg-white border border-[#E2E8F0] text-[#142A4F] inline-flex items-center justify-center mb-3">
            <Upload className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <p className="text-[14px] font-medium text-[#172033]">
            {tr('Click to choose a file or drag and drop')}
          </p>
          <p className="text-[12px] text-[#64748B] mt-1">{formatHint}</p>
          <p className="text-[11px] text-[#64748B] mt-2">
            {tr('Static inspection only — executable files and APKs are blocked and never executed.')}
          </p>
        </div>
      )}

      {activeError && (
        <p className="text-[12px] text-[#DC2626] flex items-start gap-1.5" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{activeError}</span>
        </p>
      )}
    </div>
  );
}
