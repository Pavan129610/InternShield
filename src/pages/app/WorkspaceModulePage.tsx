import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Eye,
  Monitor,
  Moon,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmationDialog,
  DataTable,
  EmptyState,
  FormField,
  Input,
  Select,
  StatusBadge,
  type DataTableColumn,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useTheme, type ThemePreference } from '../../context/ThemeContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import {
  useStudentData,
  type StudentVerificationItem,
} from '../../context/StudentDataContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { ROLE_METADATA } from '../../services/authService';
import type { NavItemConfig } from '../../config/navigation';

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
  description: string;
  icon: typeof Sun;
}[] = [
  {
    value: 'light',
    label: 'Light',
    description: 'Clean off-white canvas with deep navy contrast.',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark',
    description: 'Low-glare dark slate surfaces for night sessions.',
    icon: Moon,
  },
  {
    value: 'system',
    label: 'System',
    description: 'Automatically matches your device appearance.',
    icon: Monitor,
  },
];

interface WorkspaceModulePageProps {
  navItem: NavItemConfig;
}

export function WorkspaceModulePage({ navItem }: WorkspaceModulePageProps) {
  const { user } = useAuth();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { language, setLanguage, tr } = useI18n();
  const { navigate } = useRouter();
  const { verifications } = useStudentData();
  const { resetDemoData } = usePlatformData();

  const [savedNotice, setSavedNotice] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [resetDoneNotice, setResetDoneNotice] = useState(false);

  if (!user) return null;

  const roleMeta = ROLE_METADATA[user.role];
  const Icon = navItem.icon;

  // STUDENT: VERIFICATION HISTORY
  if (user.role === 'student' && navItem.path === '/app/history') {
    const columns: DataTableColumn<StudentVerificationItem>[] = [
      {
        key: 'title',
        header: tr('Submission name'),
        sortable: true,
        sortValue: (r) => r.title,
        render: (r) => (
          <div>
            <p className="font-medium text-[#172033]">{tr(r.title)}</p>
            <p className="text-[12px] text-[#64748B]">
              <span className="font-mono-tabular">{r.id}</span> · {r.entityName}
            </p>
          </div>
        ),
      },
      {
        key: 'score',
        header: tr('Score'),
        align: 'right',
        numeric: true,
        sortable: true,
        sortValue: (r) => r.riskScore ?? -1,
        render: (r) => (r.riskScore !== null ? `${r.riskScore}/100` : '—'),
      },
      {
        key: 'risk',
        header: tr('Risk category'),
        render: (r) =>
          r.riskCategory ? (
            <StatusBadge status={r.riskCategory} />
          ) : r.status === 'failed' ? (
            <StatusBadge status="failed" />
          ) : (
            <StatusBadge status={r.status} />
          ),
      },
      {
        key: 'date',
        header: tr('Date'),
        numeric: true,
        render: (r) => <span className="text-[13px] text-[#64748B]">{r.submittedDate}</span>,
      },
      {
        key: 'action',
        header: tr('Report'),
        align: 'right',
        render: (r) => (
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Eye className="h-3.5 w-3.5" />}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/app/report?id=${encodeURIComponent(r.id)}`);
            }}
          >
            {tr('View report')}
          </Button>
        ),
      },
    ];

    return (
      <AppLayout
        title={tr('Verification History')}
        description={tr(navItem.description)}
        breadcrumbs={[
          { label: 'InternShield', to: '/' },
          { label: 'Student', to: '/app' },
          { label: 'Verification History' },
        ]}
        actions={
          <Button variant="accent" size="sm" onClick={() => navigate('/app/verify')}>
            {tr('Verify an opportunity')}
          </Button>
        }
      >
        <DataTable
          data={verifications}
          columns={columns}
          rowKey={(r) => r.id}
          searchable
          searchPlaceholder={tr('Search past verifications...')}
          searchFilter={(r, q) =>
            r.title.toLowerCase().includes(q) ||
            tr(r.title).toLowerCase().includes(q) ||
            r.entityName.toLowerCase().includes(q) ||
            r.id.toLowerCase().includes(q)
          }
          onRowClick={(r) => navigate(`/app/report?id=${encodeURIComponent(r.id)}`)}
          emptyTitle={tr('No verification history yet')}
          emptyDescription={tr('Your completed and pending verification reports will appear here.')}
          emptyAction={
            <Button variant="accent" size="sm" onClick={() => navigate('/app/verify')}>
              {tr('Verify an opportunity')}
            </Button>
          }
        />
      </AppLayout>
    );
  }

  // ALL ROLES: SETTINGS
  if (navItem.path === '/app/settings') {
    const activeThemeLabel = tr(resolvedTheme === 'dark' ? 'Dark' : 'Light');

    return (
      <AppLayout
        title={tr('Settings')}
        description={tr(navItem.description)}
        breadcrumbs={[
          { label: 'InternShield', to: '/' },
          { label: roleMeta.label, to: '/app' },
          { label: 'Settings' },
        ]}
        showSearch={false}
      >
        <div className="max-w-2xl space-y-6">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Account Preferences')}</CardTitle>
                <CardDescription>
                  {tr('Manage display preferences for your {role} workspace.', {
                    role: tr(roleMeta.label),
                  })}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField id="settings-name" label={tr('Full Name')}>
                  <Input id="settings-name" defaultValue={user.name} />
                </FormField>
                <FormField id="settings-email" label={tr('Email Address')}>
                  <Input id="settings-email" defaultValue={user.email} disabled />
                </FormField>
              </div>

              <FormField
                id="settings-language"
                label={tr('Interface & Report Language')}
                helperText={tr('English and Hindi are supported across all interfaces (NFR-USA-05).')}
              >
                <Select
                  id="settings-language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')}
                >
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </Select>
              </FormField>

              <div className="pt-2 flex items-center justify-between gap-4">
                {savedNotice ? (
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#047857]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {tr('Preferences saved')}
                  </span>
                ) : (
                  <span />
                )}
                <Button
                  variant="primary"
                  onClick={() => {
                    setSavedNotice(true);
                    window.setTimeout(() => setSavedNotice(false), 2500);
                  }}
                >
                  {tr('Save Changes')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Appearance & Theme Controls (Exclusively inside Settings) */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Appearance & Theme')}</CardTitle>
                <CardDescription>
                  {tr('Choose how InternShield looks on this device. Changes apply immediately.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div
                role="radiogroup"
                aria-label={tr('Theme preference')}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {THEME_OPTIONS.map((option) => {
                  const OptionIcon = option.icon;
                  const isSelected = theme === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setTheme(option.value)}
                      className={[
                        'text-left rounded-lg border p-3.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]',
                        isSelected
                          ? 'border-[#356AE6] bg-[#EFF6FF]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-[#F1F5F9]',
                      ].join(' ')}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={[
                            'h-8 w-8 rounded-md border inline-flex items-center justify-center',
                            isSelected
                              ? 'border-[#BFDBFE] bg-white text-[#356AE6]'
                              : 'border-[#E2E8F0] bg-white text-[#64748B]',
                          ].join(' ')}
                        >
                          <OptionIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {isSelected && (
                          <span className="text-[11px] font-semibold text-[#356AE6]">
                            {tr('Active')}
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] font-semibold text-[#142A4F] mt-2.5">
                        {tr(option.label)}
                      </p>
                      <p className="text-[12px] text-[#64748B] mt-0.5 leading-snug">
                        {tr(option.description)}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="text-[12px] text-[#64748B]">
                {theme === 'system'
                  ? tr('Following your device appearance (currently {mode} mode).', {
                      mode: activeThemeLabel,
                    })
                  : tr('Currently using {mode} mode. Preference is saved on this browser.', {
                      mode: activeThemeLabel,
                    })}
              </p>
            </CardContent>
          </Card>

          {/* Honest Local Prototype Storage Disclosure & Reset Control */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Prototype Data Storage & Limitations')}</CardTitle>
                <CardDescription>
                  {tr('Transparent summary of how this demonstration stores data.')}
                </CardDescription>
              </div>
              <Database className="h-4 w-4 text-[#356AE6] shrink-0" aria-hidden="true" />
            </CardHeader>
            <CardContent className="space-y-4 text-[13px] text-[#475569] leading-relaxed">
              <p>
                {tr(
                  "InternShield is running with a centralized client-side demonstration data service. No production database or backend server is connected. Changes you make across Student, Recruiter, Placement Cell, and Administrator portals persist across navigation and refreshes in your browser's local storage only."
                )}
              </p>
              <p className="text-[12px] text-[#64748B]">
                <strong className="font-semibold text-[#142A4F]">
                  {tr('Security boundary:')}
                </strong>{' '}
                {tr(
                  'Passwords, API keys, and sensitive uploaded document files are never written to browser storage.'
                )}
              </p>

              <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#E2E8F0]">
                {resetDoneNotice ? (
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#047857]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {tr('Demonstration records restored to initial seed state.')}
                  </span>
                ) : (
                  <span className="text-[12px] text-[#64748B]">
                    {tr('Restore all demo records across every role to their initial state.')}
                  </span>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  onClick={() => setResetConfirmOpen(true)}
                >
                  {tr('Reset Demo Data')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <ConfirmationDialog
          open={resetConfirmOpen}
          onClose={() => setResetConfirmOpen(false)}
          onConfirm={() => {
            resetDemoData();
            setResetConfirmOpen(false);
            setResetDoneNotice(true);
            window.setTimeout(() => setResetDoneNotice(false), 3500);
          }}
          title={tr('Reset demonstration dataset?')}
          description={tr(
            'This restores all local prototype records (verifications, community reports, recruiter approvals, advisories, shared cases, and audit logs) back to their initial seeded state.'
          )}
          confirmLabel={tr('Reset Local Demo Data')}
          variant="danger"
        />
      </AppLayout>
    );
  }

  // Clean shell scaffolds for remaining Recruiter, Placement Cell, and Admin modules
  return (
    <AppLayout
      title={tr(navItem.label)}
      description={tr(navItem.description)}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: roleMeta.label, to: '/app' },
        { label: navItem.label },
      ]}
      showSearch={Boolean(navItem.showSearch)}
      searchPlaceholder={tr('Search {section}...', {
        section: tr(navItem.label).toLowerCase(),
      })}
      actions={<StatusBadge status="info" label={navItem.srsReference} />}
    >
      <Card>
        <EmptyState
          icon={<Icon className="h-5 w-5" />}
          title={tr('{section} Workspace Ready', { section: tr(navItem.label) })}
          description={tr(
            'This route is connected to the {role} navigation shell and scoped for {srs}.',
            { role: tr(roleMeta.label), srs: navItem.srsReference }
          )}
          action={
            <Button
              variant="outline"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
              onClick={() => navigate('/app')}
            >
              {tr('Back to Overview')}
            </Button>
          }
        />
      </Card>
    </AppLayout>
  );
}
