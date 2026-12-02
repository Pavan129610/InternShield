import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { AuthLayout, GoogleBrandMark, PasswordInput } from '../components/auth/AuthLayout';
import { Button, Card, CardContent, Checkbox, FormField, Input } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { Link, useRouter } from '../router/RouterContext';
import { canAccessAppRoute } from '../services/authorizationService';
import { ROLE_METADATA } from '../services/authService';
import { isValidEmail } from '../utils/authValidation';
import { useI18n } from '../i18n/I18nContext';
import type { User } from '../types/domain';

export function SignInPage() {
  const { signInWithCredentials, signInWithGoogle, isAuthenticated, user } = useAuth();
  const { navigate, searchParams } = useRouter();
  const { tr } = useI18n();

  const redirectTarget = searchParams.get('redirect');
  const queryEmail = searchParams.get('email') ?? '';

  // Password always initializes strictly blank — never prefilled, saved, or logged.
  const [email, setEmail] = useState(queryEmail);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  const [infoNotice, setInfoNotice] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const isBusy = isEmailLoading || isGoogleLoading;

  useEffect(() => {
    setPassword('');
  }, []);

  useEffect(() => {
    if (queryEmail) {
      setEmail(queryEmail);
    }
  }, [queryEmail]);

  const navigateAfterSignIn = (authenticatedUser: User) => {
    const canVisitRedirect =
      redirectTarget &&
      redirectTarget.startsWith('/app') &&
      canAccessAppRoute(authenticatedUser, redirectTarget);

    navigate(
      canVisitRedirect ? redirectTarget : ROLE_METADATA[authenticatedUser.role].defaultRoute
    );
  };

  useEffect(() => {
    if (isAuthenticated && user && !isBusy && !successMessage) {
      navigateAfterSignIn(user);
    }
  }, [isAuthenticated, user]);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBusy) return;

    setEmailError('');
    setPasswordError('');
    setFormError('');
    setInfoNotice('');
    setSuccessMessage('');

    let hasClientError = false;
    if (!email.trim()) {
      setEmailError('Email address is required.');
      hasClientError = true;
    } else if (!isValidEmail(email)) {
      setEmailError('Enter a valid email address.');
      hasClientError = true;
    }

    if (!password) {
      setPasswordError('Password is required.');
      hasClientError = true;
    }

    if (hasClientError) return;

    setIsEmailLoading(true);
    try {
      const result = await signInWithCredentials(email, password, rememberMe);
      if (!result.ok || !result.data) {
        setFormError(result.error ?? 'Unable to sign in. Check your credentials and try again.');
        return;
      }

      // Clear password from component state immediately on success
      setPassword('');
      setSuccessMessage(
        tr('Signed in as {name}. Redirecting to your workspace…', { name: result.data.name })
      );
      window.setTimeout(() => {
        if (result.data) {
          navigateAfterSignIn(result.data);
        }
      }, 350);
    } finally {
      setIsEmailLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (isBusy) return;
    setEmailError('');
    setPasswordError('');
    setFormError('');
    setInfoNotice('');
    setSuccessMessage('');

    setIsGoogleLoading(true);
    try {
      const result = await signInWithGoogle(rememberMe);
      if (!result.ok || !result.data) {
        if (result.cancelled) {
          setInfoNotice(result.error ?? 'Google sign-in was cancelled.');
        } else {
          setFormError(result.error ?? 'Google sign-in could not be completed.');
        }
        return;
      }

      setPassword('');
      setSuccessMessage(
        tr('Signed in with Google as {name}. Redirecting…', { name: result.data.name })
      );
      window.setTimeout(() => {
        if (result.data) {
          navigateAfterSignIn(result.data);
        }
      }, 350);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <AuthLayout
      title={tr('Sign in to InternShield')}
      subtitle={tr('Access your account using email and password or Google Sign-In.')}
      footerLink={
        <div className="space-y-1.5">
          <p>
            {tr('New student?')}{' '}
            <Link to="/register/student" className="font-medium text-[#356AE6] hover:underline">
              {tr('Create student account')}
            </Link>
          </p>
          <p>
            {tr('Hiring for an organization?')}{' '}
            <Link to="/register/recruiter" className="font-medium text-[#356AE6] hover:underline">
              {tr('Register as a recruiter')}
            </Link>
          </p>
        </div>
      }
    >
      <Card elevated>
        <CardContent className="p-6 sm:p-7">
          {formError && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-3 flex items-start gap-2.5 text-[13px] text-[#B91C1C]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{tr(formError)}</span>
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
              <span>{successMessage}</span>
            </div>
          )}

          {/* Official Google OAuth Sign-In */}
          <div className="space-y-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              fullWidth
              loading={isGoogleLoading}
              disabled={isBusy}
              onClick={handleGoogleSignIn}
              leftIcon={<GoogleBrandMark className="h-4 w-4" />}
              className="bg-white border-[#CBD5E1] text-[#172033] hover:bg-[#F8FAFC] font-medium"
            >
              {tr('Continue with Google')}
            </Button>
          </div>

          <div className="relative my-5 flex items-center" aria-hidden="true">
            <div className="flex-1 border-t border-[#E2E8F0]" />
            <span className="px-3 text-[12px] font-medium text-[#64748B]">
              {tr('or sign in with email')}
            </span>
            <div className="flex-1 border-t border-[#E2E8F0]" />
          </div>

          <form onSubmit={handleEmailSubmit} className="space-y-4" noValidate>
            <FormField id="signin-email" label={tr('Email address')} required error={emailError ? tr(emailError) : ''}>
              <Input
                id="signin-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                disabled={isBusy}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                  if (formError) setFormError('');
                  if (infoNotice) setInfoNotice('');
                }}
                hasError={Boolean(emailError)}
                placeholder={tr('you@institution.ac.in')}
              />
            </FormField>

            <FormField id="signin-password" label={tr('Password')} required error={passwordError ? tr(passwordError) : ''}>
              <PasswordInput
                id="signin-password"
                name="password"
                autoComplete="current-password"
                value={password}
                disabled={isBusy}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError('');
                  if (formError) setFormError('');
                  if (infoNotice) setInfoNotice('');
                }}
                hasError={Boolean(passwordError)}
                placeholder={tr('Enter your password')}
              />
            </FormField>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
              <Checkbox
                id="signin-remember"
                checked={rememberMe}
                disabled={isBusy}
                onChange={(e) => setRememberMe(e.target.checked)}
                label={tr('Remember me')}
                description={tr('Keep me signed in on this device')}
              />
              <Link
                to="/forgot-password"
                className="text-[13px] font-medium text-[#356AE6] hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] rounded"
              >
                {tr('Forgot password?')}
              </Link>
            </div>

            <div className="pt-1">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isEmailLoading}
                disabled={isBusy}
                rightIcon={!isEmailLoading ? <ArrowRight className="h-4 w-4" /> : undefined}
              >
                {isEmailLoading ? tr('Signing in…') : tr('Sign In')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
