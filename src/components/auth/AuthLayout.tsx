import React, { useState } from 'react';
import { ArrowLeft, Check, Eye, EyeOff, Globe } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { AnimatedThemeToggle } from '../ui/AnimatedThemeToggle';
import { Link, useRouter } from '../../router/RouterContext';
import { useI18n } from '../../i18n/I18nContext';
import { validatePasswordStrength } from '../../utils/authValidation';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  maxWidth?: 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  footerLink?: React.ReactNode;
}

const WIDTH_CLASS = {
  md: 'max-w-[440px]',
  lg: 'max-w-[500px]',
  xl: 'max-w-[920px]',
};

export function AuthLayout({
  title,
  subtitle,
  maxWidth = 'md',
  children,
  footerLink,
}: AuthLayoutProps) {
  const { navigate } = useRouter();
  const { language, toggleLanguage, tr } = useI18n();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033] flex flex-col">
      <header className="h-16 px-4 sm:px-6 lg:px-8 max-w-[1200px] w-full mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#64748B] hover:text-[#142A4F] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] rounded-md px-1 py-0.5"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{tr('Back to InternShield')}</span>
        </button>

        <div className="flex items-center gap-3">
          <AnimatedThemeToggle />
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] hover:text-[#142A4F] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] rounded-md px-1.5 py-1"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{language === 'en' ? 'EN / हिन्दी' : 'हिन्दी / EN'}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-10">
        <div className={`w-full ${WIDTH_CLASS[maxWidth]}`}>
          <div className="mb-6 text-center">
            <Link to="/" className="inline-flex justify-center">
              <Logo size="md" />
            </Link>
            <h1 className="font-display text-[24px] sm:text-[26px] font-bold text-[#142A4F] tracking-[-0.025em] mt-5">
              {title}
            </h1>
            <p className="text-[14px] text-[#64748B] mt-1.5 max-w-lg mx-auto leading-relaxed">
              {subtitle}
            </p>
          </div>

          {children}

          {footerLink && (
            <div className="mt-5 text-center text-[13px] text-[#64748B]">{footerLink}</div>
          )}
        </div>
      </main>
    </div>
  );
}

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  hasError?: boolean;
}

export function PasswordInput({ hasError = false, className = '', ...rest }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const { tr } = useI18n();
  const borderClass = hasError
    ? 'border-[#DC2626] focus:border-[#DC2626]'
    : 'border-[#E2E8F0] hover:border-[#CBD5E1] focus:border-[#356AE6]';

  return (
    <div className="relative flex items-center">
      <input
        type={visible ? 'text' : 'password'}
        aria-invalid={hasError || undefined}
        className={`w-full h-10 pl-3.5 pr-11 bg-white text-[14px] text-[#172033] placeholder:text-[#94A3B8] border rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#356AE6]/20 disabled:opacity-60 disabled:cursor-not-allowed ${borderClass} ${className}`}
        {...rest}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        disabled={rest.disabled}
        aria-label={visible ? tr('Hide password') : tr('Show password')}
        aria-pressed={visible}
        className="absolute right-1.5 h-8 w-8 rounded-md inline-flex items-center justify-center text-[#64748B] hover:text-[#172033] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] transition-colors cursor-pointer disabled:opacity-50"
      >
        {visible ? (
          <EyeOff className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Eye className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

export function PasswordStrengthList({ password }: { password: string }) {
  const { checks } = validatePasswordStrength(password);
  const { tr } = useI18n();

  return (
    <ul
      className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-1"
      aria-label={tr('Password requirements')}
    >
      {checks.map((check) => (
        <li
          key={check.label}
          className={`flex items-center gap-1.5 text-[12px] ${
            check.passed ? 'text-[#047857]' : 'text-[#64748B]'
          }`}
        >
          <span
            className={`h-4 w-4 rounded-full inline-flex items-center justify-center border shrink-0 ${
              check.passed
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                : 'bg-[#F8FAFC] border-[#E2E8F0] text-transparent'
            }`}
            aria-hidden="true"
          >
            <Check className="h-2.5 w-2.5" />
          </span>
          <span>{tr(check.label)}</span>
        </li>
      ))}
    </ul>
  );
}

export function GoogleBrandMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}
