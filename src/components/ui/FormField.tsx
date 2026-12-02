import React from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required = false,
  helperText,
  error,
  children,
  className = '',
}: FormFieldProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="block text-[13px] font-medium text-[#172033]">
        {label}
        {required && (
          <span className="text-[#DC2626] ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[12px] text-[#DC2626]">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${id}-helper`} className="text-[12px] text-[#64748B]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

const INPUT_BASE =
  'w-full bg-white text-[14px] text-[#172033] placeholder:text-[#94A3B8] border rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#356AE6]/20 disabled:bg-[#F8FAFC] disabled:text-[#94A3B8] disabled:cursor-not-allowed';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  leftAdornment?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ hasError = false, leftAdornment, className = '', ...rest }, ref) => {
    const borderClass = hasError
      ? 'border-[#DC2626] focus:border-[#DC2626]'
      : 'border-[#E2E8F0] hover:border-[#CBD5E1] focus:border-[#356AE6]';

    if (leftAdornment) {
      return (
        <div className="relative flex items-center">
          <span className="pointer-events-none absolute left-3 text-[#64748B] flex items-center">
            {leftAdornment}
          </span>
          <input
            ref={ref}
            aria-invalid={hasError || undefined}
            className={`${INPUT_BASE} ${borderClass} h-10 pl-9 pr-3.5 ${className}`}
            {...rest}
          />
        </div>
      );
    }

    return (
      <input
        ref={ref}
        aria-invalid={hasError || undefined}
        className={`${INPUT_BASE} ${borderClass} h-10 px-3.5 ${className}`}
        {...rest}
      />
    );
  }
);
Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ hasError = false, className = '', ...rest }, ref) => {
    const borderClass = hasError
      ? 'border-[#DC2626] focus:border-[#DC2626]'
      : 'border-[#E2E8F0] hover:border-[#CBD5E1] focus:border-[#356AE6]';

    return (
      <textarea
        ref={ref}
        aria-invalid={hasError || undefined}
        className={`${INPUT_BASE} ${borderClass} px-3.5 py-2.5 min-h-[104px] resize-y ${className}`}
        {...rest}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ hasError = false, className = '', children, ...rest }, ref) => {
    const borderClass = hasError
      ? 'border-[#DC2626] focus:border-[#DC2626]'
      : 'border-[#E2E8F0] hover:border-[#CBD5E1] focus:border-[#356AE6]';

    return (
      <select
        ref={ref}
        aria-invalid={hasError || undefined}
        className={`${INPUT_BASE} ${borderClass} h-10 px-3 pr-8 ${className}`}
        {...rest}
      >
        {children}
      </select>
    );
  }
);
Select.displayName = 'Select';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
}

export function Checkbox({ id, label, description, className = '', ...rest }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={`flex items-start gap-2.5 cursor-pointer select-none ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#356AE6] accent-[#356AE6] focus:ring-2 focus:ring-[#356AE6] focus:ring-offset-1 cursor-pointer"
        {...rest}
      />
      <span className="text-[13px] leading-snug">
        <span className="font-medium text-[#172033] block">{label}</span>
        {description && <span className="text-[#64748B] block mt-0.5">{description}</span>}
      </span>
    </label>
  );
}
