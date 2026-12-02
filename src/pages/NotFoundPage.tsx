import { ArrowLeft, Compass, LayoutDashboard } from 'lucide-react';
import { Logo } from '../components/ui/Logo';
import { Button } from '../components/ui/Button';
import { Link, useRouter } from '../router/RouterContext';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';

export function NotFoundPage() {
  const { pathname, navigate } = useRouter();
  const { isAuthenticated } = useAuth();
  const { tr } = useI18n();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033] flex flex-col">
      <header className="h-16 border-b border-[#E2E8F0] bg-white px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link
          to="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] rounded-md"
        >
          <Logo size="sm" />
        </Link>
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(isAuthenticated ? '/app' : '/sign-in')}
        >
          {isAuthenticated ? tr('Open Workspace') : tr('Sign In')}
        </Button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-xl p-8 text-center shadow-[0_1px_2px_0_rgba(20,42,79,0.03)]">
          <div className="h-12 w-12 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#142A4F] inline-flex items-center justify-center mx-auto">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>

          <p className="font-mono-tabular text-[13px] font-semibold text-[#356AE6] mt-5">
            {tr('Error 404')}
          </p>
          <h1 className="font-display text-[24px] font-bold text-[#142A4F] tracking-[-0.02em] mt-1.5">
            {tr('Page not found')}
          </h1>
          <p className="text-[14px] text-[#64748B] mt-2.5 leading-relaxed">
            {tr('The address')}{' '}
            <span className="font-mono text-[12px] text-[#172033] bg-[#F8FAFC] border border-[#E2E8F0] rounded px-1.5 py-0.5 break-all">
              {pathname}
            </span>{' '}
            {tr(
              'does not match an available page in InternShield or is outside your active role workspace.'
            )}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            {isAuthenticated && (
              <Button
                variant="primary"
                fullWidth
                leftIcon={<LayoutDashboard className="h-4 w-4" />}
                onClick={() => navigate('/app')}
              >
                {tr('Go to Workspace')}
              </Button>
            )}
            <Button
              variant={isAuthenticated ? 'outline' : 'primary'}
              fullWidth
              leftIcon={<ArrowLeft className="h-4 w-4" />}
              onClick={() => navigate('/')}
            >
              {tr('Back to Landing Page')}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
