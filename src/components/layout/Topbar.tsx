import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  Check,
  ChevronDown,
  ExternalLink,
  Globe,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import { ROLE_METADATA } from '../../services/authService';
import {
  ROLE_SIDEBAR_ITEMS,
  type NotificationItem,
} from '../../config/navigation';
import { AnimatedThemeToggle } from '../ui/AnimatedThemeToggle';
import { ConfirmationDialog } from '../ui/ConfirmationDialog';

export interface TopbarProps {
  showSearch?: boolean;
  searchPlaceholder?: string;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
}

export function Topbar({
  showSearch = true,
  searchPlaceholder = 'Jump to a section...',
  sidebarCollapsed,
  onToggleSidebar,
  onOpenMobileMenu,
}: TopbarProps) {
  const { user, signOut } = useAuth();
  const {
    campusAlerts,
    applications,
    allCommunityReports,
    sharedCampusCases,
    appeals,
  } = usePlatformData();
  const { language, toggleLanguage, tr } = useI18n();
  const { navigate } = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [signOutDialogOpen, setSignOutDialogOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(() => new Set());

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) setSearchOpen(false);
      if (notifRef.current && !notifRef.current.contains(target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const roleNotifications = useMemo<NotificationItem[]>(() => {
    if (!user) return [];
    const items: NotificationItem[] = [];

    if (user.role === 'student') {
      campusAlerts.slice(0, 3).forEach((alert) => {
        const id = `stu-alert-${alert.id}`;
        items.push({
          id,
          title: tr(alert.title),
          detail: `${tr(alert.issuedBy)} · ${tr(alert.description)}`,
          time: alert.date,
          read: readIds.has(id),
          targetPath: '/app/campus-alerts',
          roles: ['student'],
        });
      });
    } else if (user.role === 'recruiter') {
      applications
        .filter((app) => app.submittedByUserId === user.id || app.workEmail.toLowerCase() === user.email.toLowerCase())
        .slice(0, 3)
        .forEach((app) => {
          const id = `rec-app-${app.id}-${app.status}`;
          items.push({
            id,
            title: tr('Verification Application: {status}', { status: tr(app.status) }),
            detail: app.reviewerNote
              ? tr(app.reviewerNote)
              : tr('{company} ({id}) submitted on {date}.', {
                  company: app.companyName,
                  id: app.id,
                  date: app.submittedDate,
                }),
            time: app.submittedDate,
            read: readIds.has(id),
            targetPath: '/app/verification-application',
            roles: ['recruiter'],
          });
        });
      appeals
        .filter((a) => a.submittedByUserId === user.id)
        .slice(0, 2)
        .forEach((appeal) => {
          const id = `rec-appeal-${appeal.id}-${appeal.status}`;
          items.push({
            id,
            title: tr('Appeal {id}: {status}', { id: appeal.id, status: tr(appeal.status) }),
            detail: tr(appeal.reason),
            time: appeal.submittedDate,
            read: readIds.has(id),
            targetPath: '/app/appeals',
            roles: ['recruiter'],
          });
        });
    } else if (user.role === 'placement_officer') {
      sharedCampusCases
        .filter((c) => c.followUpStatus !== 'Resolved')
        .slice(0, 3)
        .forEach((sc) => {
          const id = `plc-case-${sc.caseId}`;
          items.push({
            id,
            title: tr('Shared Case: {title}', { title: tr(sc.title) }),
            detail: tr('Report {reportId} ({entity}) explicitly shared for campus review.', {
              reportId: sc.reportId,
              entity: sc.entityName,
            }),
            time: sc.sharedAt,
            read: readIds.has(id),
            targetPath: '/app/shared-cases',
            roles: ['placement_officer'],
          });
        });
      campusAlerts.slice(0, 2).forEach((alert) => {
        const id = `plc-alert-${alert.id}`;
        items.push({
          id,
          title: tr('Active Alert: {title}', { title: tr(alert.title) }),
          detail: tr(alert.description),
          time: alert.date,
          read: readIds.has(id),
          targetPath: '/app/campus-alerts',
          roles: ['placement_officer'],
        });
      });
    } else if (user.role === 'administrator') {
      applications
        .filter((a) => a.status === 'Submitted' || a.status === 'Under Review')
        .slice(0, 3)
        .forEach((app) => {
          const id = `adm-app-${app.id}`;
          items.push({
            id,
            title: tr('Recruiter Approval Pending: {company}', { company: app.companyName }),
            detail: tr('{id} · {email} awaiting documentary verification.', {
              id: app.id,
              email: app.workEmail,
            }),
            time: app.submittedDate,
            read: readIds.has(id),
            targetPath: '/app/recruiter-approvals',
            roles: ['administrator'],
          });
        });
      allCommunityReports
        .filter((r) => r.moderationStatus === 'Pending Moderation' || r.moderationStatus === 'Under Review')
        .slice(0, 2)
        .forEach((rep) => {
          const id = `adm-rep-${rep.id}`;
          items.push({
            id,
            title: tr('Report Moderation Needed: {entity}', { entity: rep.targetEntity }),
            detail: tr('{category} ({id}) submitted by {reporter}.', {
              category: tr(rep.category),
              id: rep.id,
              reporter: tr(rep.reporterDisplayLabel),
            }),
            time: rep.submittedDate,
            read: readIds.has(id),
            targetPath: '/app/report-moderation',
            roles: ['administrator'],
          });
        });
    }

    return items;
  }, [user, campusAlerts, applications, allCommunityReports, sharedCampusCases, appeals, readIds, language]);

  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const searchResults = useMemo(() => {
    if (!user) return [];
    const q = searchQuery.trim().toLowerCase();
    const items = ROLE_SIDEBAR_ITEMS[user.role];
    if (!q) return items.slice(0, 5);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        tr(item.label).toLowerCase().includes(q) ||
        tr(item.description).toLowerCase().includes(q)
    );
  }, [searchQuery, user, language]);

  if (!user) return null;

  const handleMarkAllRead = () => {
    setReadIds((prev) => {
      const next = new Set(prev);
      roleNotifications.forEach((item) => next.add(item.id));
      return next;
    });
  };

  const handleNotificationClick = (item: NotificationItem) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      next.add(item.id);
      return next;
    });
    setNotifOpen(false);
    navigate(item.targetPath);
  };

  const handleConfirmSignOut = async () => {
    setSignOutDialogOpen(false);
    setProfileOpen(false);
    await signOut();
    navigate('/sign-in', { replace: true });
  };

  return (
    <>
      <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Navigation toggle + contextual search */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label={tr('Open navigation menu')}
            className="lg:hidden h-10 w-10 rounded-lg inline-flex items-center justify-center text-[#142A4F] hover:bg-[#F1F5F9] transition-colors cursor-pointer shrink-0"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarCollapsed ? tr('Expand sidebar') : tr('Collapse sidebar')}
            title={sidebarCollapsed ? tr('Expand sidebar') : tr('Collapse sidebar')}
            className="hidden lg:inline-flex h-9 w-9 rounded-lg items-center justify-center text-[#64748B] hover:text-[#142A4F] hover:bg-[#F1F5F9] transition-colors cursor-pointer shrink-0"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-[18px] w-[18px]" />
            ) : (
              <PanelLeftClose className="h-[18px] w-[18px]" />
            )}
          </button>

          {showSearch && (
            <div ref={searchRef} className="relative w-full max-w-sm">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchResults.length > 0) {
                      e.preventDefault();
                      navigate(searchResults[0].path);
                      setSearchOpen(false);
                      setSearchQuery('');
                    }
                    if (e.key === 'Escape') setSearchOpen(false);
                  }}
                  placeholder={tr(searchPlaceholder)}
                  aria-label={tr('Search workspace navigation')}
                  className="w-full h-9 pl-9 pr-3 bg-[#F8FAFC] text-[13px] text-[#172033] placeholder:text-[#94A3B8] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#356AE6] focus:ring-2 focus:ring-[#356AE6]/15 transition-colors"
                />
              </div>

              {searchOpen && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E2E8F0] rounded-lg shadow-[0_14px_34px_-12px_rgba(20,42,79,0.18)] py-1.5 z-50">
                  <p className="px-3 py-1 text-[11px] font-semibold text-[#64748B]">
                    {tr('{role} Sections', { role: tr(ROLE_METADATA[user.role].shortLabel) })}
                  </p>
                  {searchResults.length === 0 ? (
                    <p className="px-3 py-3 text-[13px] text-[#64748B]">
                      {tr('No matching sections in this workspace.')}
                    </p>
                  ) : (
                    searchResults.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            navigate(item.path);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="w-full text-left px-3 py-2 hover:bg-[#F8FAFC] flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <Icon className="h-4 w-4 text-[#64748B] shrink-0" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-[#172033] truncate">
                              {tr(item.label)}
                            </p>
                            <p className="text-[11px] text-[#64748B] truncate">{item.srsReference}</p>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Theme toggle, Language switch, Notification indicator, Profile menu */}
        <div className="flex items-center gap-2 shrink-0">
          <AnimatedThemeToggle className="hidden sm:inline-flex" />
          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            title={tr('Switch interface language')}
            className="h-9 px-2.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[13px] font-medium text-[#172033] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
            <span>{language === 'en' ? 'EN' : 'हिन्दी'}</span>
          </button>

          {/* Notification Indicator */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label={
                unreadCount > 0
                  ? tr('Notifications ({count} unread)', { count: unreadCount })
                  : tr('Notifications')
              }
              aria-expanded={notifOpen}
              className="relative h-9 w-9 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#142A4F] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#356AE6] text-white text-[10px] font-mono-tabular font-semibold inline-flex items-center justify-center border-2 border-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div
                role="dialog"
                aria-label={tr('Notifications')}
                className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#E2E8F0] rounded-xl shadow-[0_14px_34px_-12px_rgba(20,42,79,0.18)] overflow-hidden z-50"
              >
                <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                  <p className="font-display text-[14px] font-semibold text-[#172033]">
                    {tr('Notifications')}
                  </p>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      className="text-[12px] font-medium text-[#356AE6] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tr('Mark all read')}</span>
                    </button>
                  )}
                </div>

                <div className="divide-y divide-[#E2E8F0] max-h-80 overflow-y-auto">
                  {roleNotifications.length === 0 ? (
                    <p className="px-4 py-8 text-center text-[13px] text-[#64748B]">
                      {tr('You have no new notifications.')}
                    </p>
                  ) : (
                    roleNotifications.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNotificationClick(item)}
                        className={[
                          'w-full text-left px-4 py-3 hover:bg-[#F8FAFC] transition-colors cursor-pointer block',
                          !item.read ? 'bg-[#EFF6FF]/40' : 'bg-white',
                        ].join(' ')}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p
                            className={`text-[13px] leading-snug ${
                              !item.read ? 'font-semibold text-[#142A4F]' : 'font-medium text-[#172033]'
                            }`}
                          >
                            {item.title}
                          </p>
                          <span className="text-[11px] text-[#64748B] whitespace-nowrap shrink-0">
                            {item.time}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#64748B] mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-expanded={profileOpen}
              aria-haspopup="menu"
              className="h-9 pl-1.5 pr-2.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="h-6 w-6 rounded-md bg-[#142A4F] text-white text-[11px] font-semibold inline-flex items-center justify-center shrink-0">
                {user.initials}
              </span>
              <span className="hidden md:flex flex-col items-start leading-none text-left">
                <span className="text-[13px] font-medium text-[#172033] max-w-[130px] truncate">
                  {user.name}
                </span>
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
            </button>

            {profileOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-72 bg-white border border-[#E2E8F0] rounded-xl shadow-[0_14px_34px_-12px_rgba(20,42,79,0.18)] py-2 z-50"
              >
                <div className="px-4 py-2.5 border-b border-[#E2E8F0]">
                  <p className="text-[14px] font-semibold text-[#172033] truncate">{user.name}</p>
                  <p className="text-[12px] text-[#64748B] truncate">{user.email}</p>
                  <p className="text-[12px] text-[#356AE6] font-medium mt-1">
                    {tr(ROLE_METADATA[user.role].label)}
                    {user.status === 'pending_verification' ? tr(' · Pending Verification') : ''}
                  </p>
                </div>

                {/* Account Actions */}
                <div className="px-2 py-1.5 border-b border-[#E2E8F0] space-y-0.5">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/app/settings');
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-md text-[13px] text-[#172033] hover:bg-[#F8FAFC] flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Settings className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                    <span>{tr('Account Settings')}</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/');
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-md text-[13px] text-[#172033] hover:bg-[#F8FAFC] flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <ExternalLink className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                    <span>{tr('View Public Landing Page')}</span>
                  </button>
                </div>

                <div className="px-2 pt-1.5">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      setSignOutDialogOpen(true);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-md text-[13px] font-medium text-[#DC2626] hover:bg-[#FEF2F2] flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>{tr('Sign Out')}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <ConfirmationDialog
        open={signOutDialogOpen}
        onClose={() => setSignOutDialogOpen(false)}
        onConfirm={handleConfirmSignOut}
        title={tr('Sign out of InternShield?')}
        description={tr(
          'You will be returned to the public landing page. You can sign back into any role workspace at any time.'
        )}
        confirmLabel={tr('Sign Out')}
        cancelLabel={tr('Stay Signed In')}
      />
    </>
  );
}
