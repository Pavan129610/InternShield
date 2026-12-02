import React, { useState } from 'react';
import { AlertCircle, ArrowRight, MailCheck } from 'lucide-react';
import { AuthLayout } from '../components/auth/AuthLayout';
import { Button, Card, CardContent, FormField, Input } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { Link, useRouter } from '../router/RouterContext';
import { isValidEmail } from '../utils/authValidation';
import { useI18n } from '../i18n/I18nContext';

export function PasswordRecoveryPage() {
  const { requestPasswordReset } = useAuth();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError('');

    const normalized = email.trim();
    if (!normalized || !isValidEmail(normalized)) {
      setError('Enter the valid email address associated with your account.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await requestPasswordReset(normalized);
      if (!res.ok) {
        setError(res.error ?? 'Could not send password reset email.');
        return;
      }
      setSentToEmail(res.data?.email ?? normalized);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title={tr('Reset Your Password')}
      subtitle={tr(
        'Enter your registered account email and we will send a secure password reset link.'
      )}
      footerLink={
        <p>
          {tr('Remembered your password?')}{' '}
          <Link to="/sign-in" className="font-medium text-[#356AE6] hover:underline">
            {tr('Return to Sign In')}
          </Link>
        </p>
      }
    >
      <Card elevated>
        <CardContent className="p-6 sm:p-7">
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-3 flex items-start gap-2.5 text-[13px] text-[#B91C1C]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{tr(error)}</span>
            </div>
          )}

          {!sentToEmail ? (
            <form onSubmit={handleRequestReset} className="space-y-4" noValidate>
              <FormField
                id="recover-email"
                label={tr('Account Email Address')}
                required
                helperText={tr(
                  'We will email a password reset link if an account exists for this address.'
                )}
              >
                <Input
                  id="recover-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={tr('you@institution.ac.in')}
                />
              </FormField>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isSubmitting}
                disabled={isSubmitting}
                rightIcon={!isSubmitting ? <ArrowRight className="h-4 w-4" /> : undefined}
              >
                {isSubmitting ? tr('Sending reset link…') : tr('Send Password Reset Email')}
              </Button>
            </form>
          ) : (
            <div className="text-center py-2 space-y-4">
              <div className="h-11 w-11 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] inline-flex items-center justify-center mx-auto">
                <MailCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-[18px] font-semibold text-[#142A4F]">
                  {tr('Check your email')}
                </h2>
                <p className="text-[13px] text-[#64748B] mt-1.5 leading-relaxed">
                  {tr(
                    'If an email/password account exists for {email}, a Firebase password reset link has been sent. Check your inbox and spam folder, then follow the link to choose a new password.',
                    { email: sentToEmail }
                  )}
                </p>
              </div>
              <div className="space-y-2.5 pt-1">
                <Button
                  variant="accent"
                  fullWidth
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate(`/sign-in?email=${encodeURIComponent(sentToEmail)}`)}
                >
                  {tr('Return to Sign In')}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  fullWidth
                  onClick={() => {
                    setSentToEmail(null);
                    setError('');
                  }}
                >
                  {tr('Try a different email address')}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
