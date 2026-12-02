import React from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#142A4F] text-white border border-transparent hover:bg-[#0F2140] active:bg-[#0B1830] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_1px_2px_rgba(20,42,79,0.16)]',
  accent:
    'bg-[#356AE6] text-white border border-transparent hover:bg-[#2958C9] active:bg-[#224BB0] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_3px_rgba(53,106,230,0.22)]',
  secondary:
    'bg-[#EEF2F7] text-[#142A4F] border border-transparent hover:bg-[#E2E8F0] active:bg-[#D5DFEB]',
  outline:
    'bg-white text-[#172033] border border-[#E2E8F0] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] active:bg-[#F1F5F9]',
  ghost:
    'bg-transparent text-[#64748B] border border-transparent hover:text-[#172033] hover:bg-[#F1F5F9]',
  danger:
    'bg-[#DC2626] text-white border border-transparent hover:bg-[#B91C1C] active:bg-[#991B1B]',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[13px] gap-1.5 rounded-md',
  md: 'h-10 px-4.5 text-[14px] gap-2 rounded-lg',
  lg: 'h-11 px-5.5 text-[15px] gap-2 rounded-lg',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className = '',
      children,
      type = 'button',
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={[
          'inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0',
          'transition-colors duration-150 cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC]',
          'disabled:opacity-55 disabled:cursor-not-allowed',
          VARIANT_STYLES[variant],
          SIZE_STYLES[size],
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
        ) : (
          leftIcon && <span className="shrink-0 inline-flex">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!loading && rightIcon && <span className="shrink-0 inline-flex">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
