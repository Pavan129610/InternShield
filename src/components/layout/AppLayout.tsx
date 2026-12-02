import React, { useState } from 'react';
import { MailWarning } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { PageHeader, type BreadcrumbItem } from './PageHeader';
import { useAuth } from '../../context/AuthContext';
import { ROLE_METADATA } from '../../services/authService';
import { useI18n } from '../../i18n/I18nContext';

const SIDEBAR_STORAGE_KEY = 'internshield_sidebar_collapsed';

export interface AppLayoutProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
  showSearch?: boolean;
  searchPlaceholder?: string;
  children: React.ReactNode;
}

export function AppLayout({
  title,
  description,
  breadcrumbs,
  actions,
  showSearch = true,
  searchPlaceholder,
  children,
}: AppLayoutProps) {
  const { user, resendVerificationEmail } = useAuth();
  const { tr } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resendState, setResendState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  if (!user) return null;

  const handleToggleCollapse = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore restricted storage
      }
      return next;
    });
  };

  const handleResendVerification = async () => {
    setResendState('sending');
    const res = await resendVerificationEmail();
    setResendState(res.ok ? 'sent' : 'error');
  };

  const defaultBreadcrumbs: BreadcrumbItem[] = breadcrumbs ?? [
    { label: tr(ROLE_METADATA[user.role].label), to: '/app' },
    { label: title },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-[#172033]">
      <Sidebar
        role={user.role}
        collapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleCollapse}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar
          showSearch={showSearch}
          searchPlaceholder={searchPlaceholder}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={handleToggleCollapse}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {user.authProvider === 'password' && user.emailVerified === false && (
          <div
            role="status"
            className="bg-[#FFFBEB] border-b border-[#FDE68A] px-4 sm:px-6 lg:px-8 py-2.5"
          >
            <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#92400E]">
              <span className="inline-flex items-center gap-2">
                <MailWarning className="h-4 w-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>
                  {tr(
                    'Please verify your email address ({email}) using the link we sent to your inbox.',
                    { email: user.email }
                  )}
                </span>
              </span>
              <button
                type="button"
                disabled={resendState === 'sending' || resendState === 'sent'}
                onClick={handleResendVerification}
                className="font-semibold text-[#142A4F] hover:underline disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                {resendState === 'sending'
                  ? tr('Sending…')
                  : resendState === 'sent'
                    ? tr('Verification email sent')
                    : resendState === 'error'
                      ? tr('Unable to resend — try later')
                      : tr('Resend verification email')}
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <PageHeader
            title={title}
            description={description}
            breadcrumbs={defaultBreadcrumbs}
            actions={actions}
          />
          {children}
        </main>

        <footer className="border-t border-[#E2E8F0] bg-white/80">
          <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#64748B]">
            <span>
              <strong className="font-semibold text-[#142A4F]">
                {tr('Firebase Auth & Firestore RBAC:')}
              </strong>{' '}
              {tr(
                'Sign-in sessions and account roles are enforced by Firebase Authentication and Firestore security rules. Sample demonstration datasets are stored locally in your browser.'
              )}
            </span>
            <span className="shrink-0">
              {tr('Passwords, API keys & uploaded files are never saved in browser storage.')}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
