import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import {
  AuthLayout,
  GoogleBrandMark,
  PasswordInput,
  PasswordStrengthList,
} from '../components/auth/AuthLayout';
import { Button, Card, CardContent, Checkbox, FormField, Input } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { Link, useRouter } from '../router/RouterContext';
import { isValidEmail, validatePasswordStrength } from '../utils/authValidation';
import { useI18n } from '../i18n/I18nContext';

interface FieldErrors {
  name?: string;
  email?: string;
  institution?: string;
  password?: string;
  confirmPassword?: string;
  consent?: string;
}

export function StudentRegisterPage() {
  const { registerStudent, signInWithGoogle } = useAuth();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState('');
  const [infoNotice, setInfoNotice] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const isBusy = isSubmitting || isGoogleLoading;

  useEffect(() => {
    setPassword('');
    setConfirmPassword('');
  }, []);

  const clearFieldError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError('');
    if (infoNotice) setInfoNotice('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBusy) return;
    setServerError('');
    setInfoNotice('');
    setSuccessMessage('');

    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Enter your full name (at least 2 characters).';
    }
    if (!email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (institution.trim().length < 2) {
      nextErrors.institution = 'Enter your university or college name.';
    }
    if (!validatePasswordStrength(password).valid) {
      nextErrors.password = 'Password does not meet all security requirements below.';
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!consent) {
      nextErrors.consent =
        'Confirm age eligibility (18+ or institutional onboarding) and DPDP consent to continue.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await registerStudent({ name, email, institution, password });
      if (!result.ok) {
        setServerError(result.error ?? 'Could not complete student registration.');
        return;
      }

      setPassword('');
      setConfirmPassword('');
      setSuccessMessage('Student account created. A verification email has been sent to your inbox.');
      window.setTimeout(() => {
        navigate('/app');
      }, 450);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    if (isBusy) return;
    setServerError('');
    setInfoNotice('');
    setSuccessMessage('');

    setIsGoogleLoading(true);
    try {
      const result = await signInWithGoogle(true);
      if (!result.ok) {
        if (result.cancelled) {
          setInfoNotice(result.error ?? 'Google sign-in was cancelled.');
        } else {
          setServerError(result.error ?? 'Unable to continue with Google.');
        }
        return;
      }
      setSuccessMessage('Signed in with Google. Redirecting to your Student workspace…');
      window.setTimeout(() => {
        navigate('/app');
      }, 350);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <AuthLayout
      title={tr('Create a Student Account')}
      subtitle={tr(
        'Verify internship offers, job postings, recruiter messages, and lending apps privately.'
      )}
      maxWidth="lg"
      footerLink={
        <div className="space-y-1.5">
          <p>
            {tr('Already have an account?')}{' '}
            <Link to="/sign-in" className="font-medium text-[#356AE6] hover:underline">
              {tr('Sign in')}
            </Link>
          </p>
          <p>
            {tr('Registering an employer?')}{' '}
            <Link to="/register/recruiter" className="font-medium text-[#356AE6] hover:underline">
              {tr('Switch to Recruiter Registration')}
            </Link>
          </p>
        </div>
      }
    >
      <Card elevated>
        <CardContent className="p-6 sm:p-7">
          {serverError && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-3 flex items-start gap-2.5 text-[13px] text-[#B91C1C]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{tr(serverError)}</span>
            </div>
          )}

          {infoNotice && (
            <div
              role="status"
              className="mb-4 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-3 flex items-start gap-2.5 text-[13px] text-[#334155]"
            >
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#356AE6]" aria-hidden="true" />
              <span>{tr(infoNotice)}</span>
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="mb-4 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-3 flex items-start gap-2.5 text-[13px] text-[#047857]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{tr(successMessage)}</span>
            </div>
          )}

          <div className="space-y-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              fullWidth
              loading={isGoogleLoading}
              disabled={isBusy}
              onClick={handleGoogleSignUp}
              leftIcon={<GoogleBrandMark className="h-4 w-4" />}
              className="bg-white border-[#CBD5E1] text-[#172033] hover:bg-[#F8FAFC] font-medium"
            >
              {tr('Continue with Google')}
            </Button>
            <p className="text-[11px] text-[#64748B] text-center">
              {tr('New Google accounts are provisioned with standard Student access.')}
            </p>
          </div>

          <div className="relative my-5 flex items-center" aria-hidden="true">
            <div className="flex-1 border-t border-[#E2E8F0]" />
            <span className="px-3 text-[12px] font-medium text-[#64748B]">
              {tr('or register with email')}
            </span>
            <div className="flex-1 border-t border-[#E2E8F0]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <FormField
              id="stu-name"
              label={tr('Full Name')}
              required
              error={errors.name ? tr(errors.name) : undefined}
            >
              <Input
                id="stu-name"
                autoComplete="name"
                value={name}
                disabled={isBusy}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError('name');
                }}
                hasError={Boolean(errors.name)}
                placeholder={tr('e.g. Priya Deshmukh')}
              />
            </FormField>

            <FormField
              id="stu-email"
              label={tr('Email Address')}
              required
              error={errors.email ? tr(errors.email) : undefined}
              helperText={tr('Use your campus or personal email. A verification email will be sent.')}
            >
              <Input
                id="stu-email"
                type="email"
                autoComplete="email"
                value={email}
                disabled={isBusy}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                hasError={Boolean(errors.email)}
                placeholder={tr('priya.deshmukh@university.ac.in')}
              />
            </FormField>

            <FormField
              id="stu-institution"
              label={tr('Institution / University')}
              required
              error={errors.institution ? tr(errors.institution) : undefined}
            >
              <Input
                id="stu-institution"
                value={institution}
                disabled={isBusy}
                onChange={(e) => {
                  setInstitution(e.target.value);
                  clearFieldError('institution');
                }}
                hasError={Boolean(errors.institution)}
                placeholder={tr('e.g. Marwadi University, Rajkot')}
              />
            </FormField>

            <FormField
              id="stu-password"
              label={tr('Password')}
              required
              error={errors.password ? tr(errors.password) : undefined}
            >
              <PasswordInput
                id="stu-password"
                autoComplete="new-password"
                value={password}
                disabled={isBusy}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError('password');
                }}
                hasError={Boolean(errors.password)}
                placeholder={tr('Create a strong password')}
              />
              <PasswordStrengthList password={password} />
            </FormField>

            <FormField
              id="stu-confirm"
              label={tr('Confirm Password')}
              required
              error={errors.confirmPassword ? tr(errors.confirmPassword) : undefined}
            >
              <PasswordInput
                id="stu-confirm"
                autoComplete="new-password"
                value={confirmPassword}
                disabled={isBusy}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError('confirmPassword');
                }}
                hasError={Boolean(errors.confirmPassword)}
                placeholder={tr('Re-enter your password')}
              />
            </FormField>

            <div className="pt-1">
              <Checkbox
                id="stu-consent"
                checked={consent}
                disabled={isBusy}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  clearFieldError('consent');
                }}
                label={tr('I am 18+ (or onboarded by my institution) and consent to data processing')}
                description={tr(
                  'Aligned with DPDP Act 2023. Verification files are private and auto-deleted after 30 days.'
                )}
              />
              {errors.consent && (
                <p role="alert" className="text-[12px] text-[#DC2626] mt-1.5">
                  {tr(errors.consent)}
                </p>
              )}
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="accent"
                size="lg"
                fullWidth
                loading={isSubmitting}
                disabled={isBusy}
                rightIcon={!isSubmitting ? <ArrowRight className="h-4 w-4" /> : undefined}
              >
                {isSubmitting ? tr('Creating account…') : tr('Create Student Account')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
