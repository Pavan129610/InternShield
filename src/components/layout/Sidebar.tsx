import { useEffect } from 'react';
import {
  ExternalLink,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Link, useRouter } from '../../router/RouterContext';
import { ROLE_SIDEBAR_ITEMS } from '../../config/navigation';
import { ROLE_METADATA } from '../../services/authService';
import { useI18n } from '../../i18n/I18nContext';
import type { UserRole } from '../../types/domain';

export interface SidebarProps {
  role: UserRole;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  role,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { pathname } = useRouter();
  const { tr } = useI18n();
  const normalizedPath =
    pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  const navItems = ROLE_SIDEBAR_ITEMS[role];
  const roleMeta = ROLE_METADATA[role];

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen, onCloseMobile]);

  const renderSidebarBody = (isMobile: boolean) => {
    const isCompact = !isMobile && collapsed;

    return (
      <div className="flex flex-col h-full bg-white border-r border-[#E2E8F0] select-none">
        {/* Brand Header */}
        <div
          className={[
            'h-16 border-b border-[#E2E8F0] flex items-center shrink-0',
            isCompact ? 'justify-center px-2' : 'justify-between px-4',
          ].join(' ')}
        >
          <Link
            to="/"
            onClick={isMobile ? onCloseMobile : undefined}
            title={tr('InternShield Landing Page')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] rounded-md"
          >
            <Logo size="sm" variant={isCompact ? 'mark' : 'full'} />
          </Link>

          {isMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label={tr('Close navigation menu')}
              className="h-9 w-9 rounded-lg inline-flex items-center justify-center text-[#64748B] hover:text-[#172033] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Role Section Label */}
        {!isCompact && (
          <div className="px-4 pt-5 pb-2">
            <p className="px-2.5 text-[11px] font-semibold tracking-[0.04em] text-[#64748B]">
              {tr(roleMeta.label)}
            </p>
          </div>
        )}

        {/* Primary Role Navigation */}
        <nav
          aria-label={tr(roleMeta.label)}
          className={[
            'flex-1 overflow-y-auto space-y-1',
            isCompact ? 'px-2.5 pt-4' : 'px-3 pb-4',
          ].join(' ')}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = normalizedPath === item.path;
            const itemLabel = tr(item.label);

            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={isMobile ? onCloseMobile : undefined}
                title={isCompact ? itemLabel : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'flex items-center rounded-lg text-[14px] font-medium transition-colors duration-150 whitespace-nowrap',
                  isCompact ? 'justify-center h-10 w-full px-0' : 'gap-2.5 px-3 py-2',
                  isActive
                    ? 'bg-[#EEF2F7] text-[#142A4F]'
                    : 'text-[#64748B] hover:text-[#172033] hover:bg-[#F8FAFC]',
                ].join(' ')}
              >
                <Icon
                  className={[
                    'h-[18px] w-[18px] shrink-0',
                    isActive ? 'text-[#356AE6]' : 'text-[#64748B]',
                  ].join(' ')}
                  aria-hidden="true"
                />
                {!isCompact && <span className="truncate">{itemLabel}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Utility Links & Desktop Collapse Control */}
        <div
          className={[
            'border-t border-[#E2E8F0] bg-[#F8FAFC]/60 shrink-0',
            isCompact ? 'p-2.5 space-y-1' : 'p-3 space-y-1',
          ].join(' ')}
        >
          <Link
            to="/app/components"
            onClick={isMobile ? onCloseMobile : undefined}
            title={isCompact ? tr('UI Foundation') : undefined}
            aria-current={normalizedPath === '/app/components' ? 'page' : undefined}
            className={[
              'flex items-center rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap',
              isCompact ? 'justify-center h-9 w-full px-0' : 'gap-2.5 px-3 py-2',
              normalizedPath === '/app/components'
                ? 'bg-[#EEF2F7] text-[#142A4F]'
                : 'text-[#64748B] hover:text-[#172033] hover:bg-white',
            ].join(' ')}
          >
            <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!isCompact && <span className="truncate">{tr('UI Components')}</span>}
          </Link>

          <Link
            to="/"
            onClick={isMobile ? onCloseMobile : undefined}
            title={isCompact ? tr('Public Landing Page') : undefined}
            className={[
              'flex items-center rounded-lg text-[13px] font-medium text-[#64748B] hover:text-[#142A4F] hover:bg-white transition-colors whitespace-nowrap',
              isCompact ? 'justify-center h-9 w-full px-0' : 'gap-2.5 px-3 py-2',
            ].join(' ')}
          >
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!isCompact && <span className="truncate">{tr('Public Website')}</span>}
          </Link>

          {!isMobile && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title={isCompact ? tr('Expand sidebar') : tr('Collapse sidebar')}
              aria-label={isCompact ? tr('Expand sidebar') : tr('Collapse sidebar')}
              className={[
                'flex items-center rounded-lg text-[13px] font-medium text-[#64748B] hover:text-[#142A4F] hover:bg-white transition-colors cursor-pointer w-full whitespace-nowrap',
                isCompact ? 'justify-center h-9 px-0' : 'gap-2.5 px-3 py-2',
              ].join(' ')}
            >
              {isCompact ? (
                <PanelLeftOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <>
                  <PanelLeftClose className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{tr('Collapse Sidebar')}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        className={[
          'hidden lg:block shrink-0 h-screen sticky top-0 transition-[width] duration-200 ease-out',
          collapsed ? 'w-[72px]' : 'w-[256px]',
        ].join(' ')}
      >
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile slide-over navigation drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label={tr('Mobile navigation drawer')}
        >
          <div
            className="fixed inset-0 bg-[#142A4F]/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[276px] max-w-[85vw] h-full shadow-[0_20px_50px_-15px_rgba(20,42,79,0.25)]">
            {renderSidebarBody(true)}
          </div>
        </div>
      )}
    </>
  );
}
