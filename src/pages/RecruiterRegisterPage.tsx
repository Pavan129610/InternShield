import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  AuthLayout,
  PasswordInput,
  PasswordStrengthList,
} from '../components/auth/AuthLayout';
import { Button, Card, CardContent, FormField, Input } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { Link, useRouter } from '../router/RouterContext';
import {
  isPersonalEmailDomain,
  isValidEmail,
  validatePasswordStrength,
} from '../utils/authValidation';
import { useI18n } from '../i18n/I18nContext';

interface FieldErrors {
  name?: string;
  workEmail?: string;
  organization?: string;
  password?: string;
  confirmPassword?: string;
}

export function RecruiterRegisterPage() {
  const { registerRecruiter } = useAuth();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  const [name, setName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setPassword('');
    setConfirmPassword('');
  }, []);

  const clearFieldError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setServerError('');
    setSuccessMessage('');

    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Enter your full name (at least 2 characters).';
    }
    if (!workEmail.trim()) {
      nextErrors.workEmail = 'Official work email is required.';
    } else if (!isValidEmail(workEmail)) {
      nextErrors.workEmail = 'Enter a valid work email address.';
    } else if (isPersonalEmailDomain(workEmail)) {
      nextErrors.workEmail =
        'Personal free-mail addresses (e.g. Gmail, Outlook, Yahoo) cannot be used for recruiter verification.';
    }
    if (organization.trim().length < 2) {
      nextErrors.organization = 'Enter your registered organization name.';
    }
    if (!validatePasswordStrength(password).valid) {
      nextErrors.password = 'Password does not meet all security requirements below.';
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await registerRecruiter({ name, workEmail, organization, password });
      if (!result.ok) {
        setServerError(result.error ?? 'Could not complete recruiter registration.');
        return;
      }

      setPassword('');
      setConfirmPassword('');
      setSuccessMessage(
        'Recruiter account created in Pending Verification status. Redirecting to your portal…'
      );
      window.setTimeout(() => {
        navigate('/app');
      }, 450);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title={tr('Register as a Recruiter')}
      subtitle={tr(
        'Create an organization account to apply for Verified Recruiter status and publish trusted openings.'
      )}
      maxWidth="lg"
      footerLink={
        <div className="space-y-1.5">
          <p>
            {tr('Already have a recruiter account?')}{' '}
            <Link to="/sign-in" className="font-medium text-[#356AE6] hover:underline">
              {tr('Sign in')}
            </Link>
          </p>
          <p>
            {tr('Looking to verify an internship or loan app?')}{' '}
            <Link to="/register/student" className="font-medium text-[#356AE6] hover:underline">
              {tr('Switch to Student Registration')}
            </Link>
          </p>
        </div>
      }
    >
      <Card elevated>
        <CardContent className="p-6 sm:p-7">
          <div className="mb-5 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-3 flex items-start gap-2.5 text-[12px] text-[#1E3A8A] leading-relaxed">
            <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#356AE6]" aria-hidden="true" />
            <span>
              {tr(
                'New recruiter accounts remain in Pending Verification status until corporate domain and registration details are approved by an administrator (FR-UAM-02).'
              )}
            </span>
          </div>

          {serverError && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-3 flex items-start gap-2.5 text-[13px] text-[#B91C1C]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{tr(serverError)}</span>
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

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <FormField
              id="rec-name"
              label={tr('Full Name')}
              required
              error={errors.name ? tr(errors.name) : undefined}
            >
              <Input
                id="rec-name"
                autoComplete="name"
                value={name}
                disabled={isSubmitting}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError('name');
                }}
                hasError={Boolean(errors.name)}
                placeholder={tr('e.g. Rohan Kulkarni')}
              />
            </FormField>

            <FormField
              id="rec-email"
              label={tr('Official Work Email')}
              required
              error={errors.workEmail ? tr(errors.workEmail) : undefined}
              helperText={tr('Must use your company domain (e.g. name@company.in).')}
            >
              <Input
                id="rec-email"
                type="email"
                autoComplete="email"
                value={workEmail}
                disabled={isSubmitting}
                onChange={(e) => {
                  setWorkEmail(e.target.value);
                  clearFieldError('workEmail');
                }}
                hasError={Boolean(errors.workEmail)}
                placeholder={tr('rohan.kulkarni@company.in')}
              />
            </FormField>

            <FormField
              id="rec-org"
              label={tr('Organization Name')}
              required
              error={errors.organization ? tr(errors.organization) : undefined}
            >
              <Input
                id="rec-org"
                value={organization}
                disabled={isSubmitting}
                onChange={(e) => {
                  setOrganization(e.target.value);
                  clearFieldError('organization');
                }}
                hasError={Boolean(errors.organization)}
                placeholder={tr('e.g. NovaGrid Robotics India Pvt. Ltd.')}
              />
            </FormField>

            <FormField
              id="rec-password"
              label={tr('Password')}
              required
              error={errors.password ? tr(errors.password) : undefined}
            >
              <PasswordInput
                id="rec-password"
                autoComplete="new-password"
                value={password}
                disabled={isSubmitting}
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
              id="rec-confirm"
              label={tr('Confirm Password')}
              required
              error={errors.confirmPassword ? tr(errors.confirmPassword) : undefined}
            >
              <PasswordInput
                id="rec-confirm"
                autoComplete="new-password"
                value={confirmPassword}
                disabled={isSubmitting}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError('confirmPassword');
                }}
                hasError={Boolean(errors.confirmPassword)}
                placeholder={tr('Re-enter your password')}
              />
            </FormField>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isSubmitting}
                disabled={isSubmitting}
                rightIcon={!isSubmitting ? <ArrowRight className="h-4 w-4" /> : undefined}
              >
                {isSubmitting ? tr('Creating account…') : tr('Create Recruiter Account')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
