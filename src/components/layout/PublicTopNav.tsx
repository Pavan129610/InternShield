import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';
import { AnimatedThemeToggle } from '../ui/AnimatedThemeToggle';
import { Link, useRouter } from '../../router/RouterContext';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import { useTheme } from '../../context/ThemeContext';

export function PublicTopNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(() =>
    typeof window !== 'undefined' && window.location.hash ? window.location.hash : null
  );
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const { navigate } = useRouter();
  const { isAuthenticated } = useAuth();
  const { t, tr } = useI18n();
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === 'dark';

  const navLinks = [
    { label: t.navHowItWorks, href: '#how-it-works' },
    { label: t.navCoverage, href: '#coverage' },
    { label: t.navInstitutions, href: '#institutions' },
    { label: t.navSecurity, href: '#security' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      if (y < 140) {
        setActiveHref(null);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = ['how-it-works', 'coverage', 'institutions', 'security'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && window.scrollY >= 140) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  const handleAnchor = (href: string) => {
    setMobileMenuOpen(false);
    setActiveHref(href);
    navigate(href);
  };

  const capsuleSurfaceClass = isDark
    ? [
        isScrolled ? 'bg-[#13161D]/92' : 'bg-[#13161D]/78',
        'border border-white/[0.09]',
        isScrolled
          ? 'shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_36px_-10px_rgba(0,0,0,0.68),0_2px_8px_-2px_rgba(0,0,0,0.45)]'
          : 'shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_30px_-10px_rgba(0,0,0,0.55),0_1px_4px_0_rgba(0,0,0,0.35)]',
      ].join(' ')
    : [
        isScrolled ? 'bg-white/88' : 'bg-white/74',
        'border border-[#142A4F]/[0.08]',
        isScrolled
          ? 'shadow-[0_12px_32px_-10px_rgba(20,42,79,0.14),0_2px_6px_-2px_rgba(20,42,79,0.06)]'
          : 'shadow-[0_8px_28px_-10px_rgba(20,42,79,0.09),0_1px_3px_0_rgba(20,42,79,0.04)]',
      ].join(' ');

  const mobilePanelSurfaceClass = isDark
    ? 'bg-[#13161D]/95 border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_18px_40px_-12px_rgba(0,0,0,0.7)]'
    : 'bg-white/94 border border-[#142A4F]/[0.09] shadow-[0_18px_40px_-12px_rgba(20,42,79,0.16)]';

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3.5 pb-1.5 pointer-events-none"
    >
      <div className="max-w-[1160px] mx-auto pointer-events-auto">
        <div
          className={[
            'h-[54px] sm:h-[58px] rounded-full backdrop-blur-md backdrop-saturate-150',
            'px-3 sm:px-4 lg:px-5 flex items-center justify-between gap-2 md:gap-3 lg:gap-8',
            'transition-[background-color,box-shadow,border-color] duration-200',
            capsuleSurfaceClass,
          ].join(' ')}
        >
          {/* Zone 1: Clean single-line brand wordmark */}
          <Link
            to="/"
            onClick={() => {
              setActiveHref(null);
              setMobileMenuOpen(false);
            }}
            className="inline-flex items-center pl-1 pr-2 py-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6] shrink-0"
            aria-label={tr('InternShield Home')}
          >
            <Logo size="sm" />
          </Link>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            aria-label={tr('Primary navigation')}
            className="hidden md:flex items-center justify-center gap-0.5 lg:gap-1.5 min-w-0"
          >
            {navLinks.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleAnchor(item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={[
                    'relative inline-flex items-center justify-center rounded-full',
                    'px-2 lg:px-3.5 py-1.5 text-[12.5px] lg:text-[14px] tracking-[-0.01em]',
                    'whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]',
                    isActive
                      ? isDark
                        ? 'font-semibold text-[#F8FAFC] bg-white/[0.11]'
                        : 'font-semibold text-[#142A4F] bg-[#142A4F]/[0.065]'
                      : isDark
                        ? 'font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.06]'
                        : 'font-medium text-[#475569] hover:text-[#142A4F] hover:bg-[#142A4F]/[0.045]',
                  ].join(' ')}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-[3px] left-1/2 -translate-x-1/2 h-[2px] w-3.5 rounded-full ${
                        isDark ? 'bg-[#60A5FA]' : 'bg-[#356AE6]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Theme switcher + primary action */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3 shrink-0">
            <AnimatedThemeToggle />
            <Button
              variant="primary"
              size="sm"
              className="!rounded-full px-3.5 lg:px-4 shadow-none"
              onClick={() => navigate(isAuthenticated ? '/app' : '/sign-in')}
            >
              {isAuthenticated ? t.navOpenWorkspace : t.navSignIn}
            </Button>
          </div>

          {/* Mobile controls: theme toggle + menu trigger */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <AnimatedThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="public-mobile-navigation"
              aria-label={mobileMenuOpen ? tr('Close navigation menu') : tr('Open navigation menu')}
              className={[
                'h-9 w-9 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer shrink-0',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]',
                isDark
                  ? 'text-[#E2E8F0] hover:bg-white/[0.08]'
                  : 'text-[#142A4F] hover:bg-[#142A4F]/[0.06]',
              ].join(' ')}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <div
            id="public-mobile-navigation"
            className={[
              'md:hidden mt-2 rounded-2xl backdrop-blur-md backdrop-saturate-150 px-3 py-3 space-y-2',
              mobilePanelSurfaceClass,
            ].join(' ')}
          >
            <nav className="flex flex-col space-y-1" aria-label={tr('Mobile navigation')}>
              {navLinks.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleAnchor(item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={[
                      'text-left px-3.5 py-2.5 rounded-xl text-[14px] transition-colors cursor-pointer',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]',
                      isActive
                        ? isDark
                          ? 'font-semibold text-[#F8FAFC] bg-white/[0.11]'
                          : 'font-semibold text-[#142A4F] bg-[#142A4F]/[0.06]'
                        : isDark
                          ? 'font-medium text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-white/[0.06]'
                          : 'font-medium text-[#172033] hover:bg-[#142A4F]/[0.04]',
                    ].join(' ')}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <div
              className={`pt-2 border-t ${
                isDark ? 'border-white/[0.10]' : 'border-[#142A4F]/[0.08]'
              }`}
            >
              <Button
                variant="primary"
                fullWidth
                className="!rounded-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(isAuthenticated ? '/app' : '/sign-in');
                }}
              >
                {isAuthenticated ? t.navOpenWorkspace : t.navSignIn}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
