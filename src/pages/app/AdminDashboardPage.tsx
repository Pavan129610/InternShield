import {
  ArrowRight,
  BadgeCheck,
  Cpu,
  Database,
  FileSearch,
  Flag,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatCard,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import { ROLE_METADATA } from '../../services/authService';

export function AdminDashboardPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const {
    managedUsers,
    applications,
    allCommunityReports,
    watchlistEntries,
    appeals,
    auditLogs,
    erasureRequests,
  } = usePlatformData();
  const { navigate } = useRouter();

  if (!user) return null;

  const pendingApprovals = applications.filter(
    (a) => a.status === 'Submitted' || a.status === 'Under Review'
  ).length;
  const pendingReports = allCommunityReports.filter(
    (r) => r.moderationStatus === 'Pending Moderation' || r.moderationStatus === 'Under Review'
  ).length;
  const activeWatchlist = watchlistEntries.filter((w) => w.status === 'Active').length;
  const openAppeals = appeals.filter(
    (a) => a.status === 'Submitted' || a.status === 'Under Admin Review'
  ).length;
  const pendingErasures = erasureRequests.filter((e) => e.status === 'Pending Review').length;

  const modules = [
    {
      title: tr('Recruiter Approvals & Registry'),
      description: tr(
        'Review corporate incorporation proof, domain records, and verified listings.'
      ),
      metric: tr('{count} pending', { count: pendingApprovals }),
      icon: BadgeCheck,
      to: '/app/recruiter-approvals',
    },
    {
      title: tr('Community Report Moderation'),
      description: tr(
        'Verify student-submitted scam reports before any public advisory publication.'
      ),
      metric: tr('{count} awaiting review', { count: pendingReports }),
      icon: Flag,
      to: '/app/report-moderation',
    },
    {
      title: tr('Scam Watchlist & Appeals'),
      description: tr(
        'Maintain human-moderated advisory watchlist entries and adjudicate appeals.'
      ),
      metric: tr('{active} active · {appeals} open appeal', {
        active: activeWatchlist,
        appeals: openAppeals,
      }),
      icon: ShieldAlert,
      to: '/app/watchlist',
    },
    {
      title: tr('User & Role Management'),
      description: tr(
        'Onboard Placement Cell officers, audit user accounts, and manage RBAC status.'
      ),
      metric: tr('{count} accounts', { count: managedUsers.length }),
      icon: Users,
      to: '/app/user-management',
    },
    {
      title: tr('AI Governance & Thresholds'),
      description: tr(
        'Configure advisory risk thresholds and inspect prototype analyzer transparency.'
      ),
      metric: tr('IS-SIM-1.0 (Simulated)'),
      icon: Cpu,
      to: '/app/ai-governance',
    },
    {
      title: tr('Data Retention & DPDP Controls'),
      description: tr(
        'Manage upload retention windows, auto-purge settings, and erasure requests.'
      ),
      metric: tr('{count} pending erasure', { count: pendingErasures }),
      icon: Database,
      to: '/app/data-retention',
    },
  ];

  return (
    <AppLayout
      title={tr('Administrator Governance Console')}
      description={tr(
        'Human-in-the-loop oversight for recruiter verification, community moderation, advisory governance, and compliance audit logs.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Administrator') },
      ]}
      showSearch={false}
      actions={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<FileSearch className="h-4 w-4" />}
            onClick={() => navigate('/app/audit-logs')}
          >
            {tr('Audit Logs')}
          </Button>
          <Button
            variant="accent"
            size="sm"
            onClick={() => navigate('/app/recruiter-approvals')}
          >
            {tr('Review Approvals')}
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Human-in-the-Loop Governance Notice */}
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3.5 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Scale className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">
              {tr('Human-in-the-Loop & Advisory-Only Policy:')}
            </strong>{' '}
            {tr(
              'InternShield never automatically blacklists, blocks, or reports any organization based on an automated risk score. All sensitive administrative actions require explicit confirmation and are permanently recorded in the Audit Log.'
            )}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label={tr('Pending Recruiter Approvals')}
            value={pendingApprovals}
            helperText={tr('Documentary verification queue')}
            icon={<BadgeCheck className="h-4 w-4 text-[#356AE6]" />}
          />
          <StatCard
            label={tr('Pending Report Moderation')}
            value={pendingReports}
            helperText={tr('Gated before public publication')}
            icon={<Flag className="h-4 w-4 text-[#D97706]" />}
          />
          <StatCard
            label={tr('Active Watchlist Entries')}
            value={activeWatchlist}
            helperText={tr('{count} open recruiter appeal(s)', { count: openAppeals })}
            icon={<ShieldAlert className="h-4 w-4 text-[#DC2626]" />}
          />
          <StatCard
            label={tr('Recorded Audit Events')}
            value={auditLogs.length}
            helperText={tr('Immutable governance trail')}
            icon={<ShieldCheck className="h-4 w-4 text-[#059669]" />}
          />
        </div>

        {/* Governance Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Card
                key={mod.to}
                className="hover:border-[#356AE6]/60 transition-colors flex flex-col justify-between"
              >
                <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="h-10 w-10 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#142A4F] inline-flex items-center justify-center">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono-tabular text-[11px] font-semibold text-[#356AE6] bg-[#EFF6FF] border border-[#BFDBFE] rounded px-2 py-0.5">
                        {mod.metric}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-display text-[15px] font-semibold text-[#142A4F]">
                        {mod.title}
                      </h2>
                      <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#E2E8F0]">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="px-0 text-[#356AE6] hover:bg-transparent hover:underline"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      onClick={() => navigate(mod.to)}
                    >
                      {tr('Open module')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Audit Log Preview */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{tr('Recent Governance Audit Activity')}</CardTitle>
              <CardDescription>
                {tr(
                  'Every sensitive administrative change is logged with actor, role, target, and timestamp.'
                )}
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={() => navigate('/app/audit-logs')}
            >
              {tr('View Full Audit Log')}
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-[#E2E8F0]">
              {auditLogs.slice(0, 5).map((entry) => (
                <div
                  key={entry.id}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tabular text-[11px] font-semibold text-[#64748B]">
                        {entry.id}
                      </span>
                      <span className="text-[13px] font-semibold text-[#142A4F]">
                        {tr(entry.action)}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#64748B] mt-0.5 truncate">
                      {tr('Target:')} <span className="text-[#172033]">{tr(entry.target)}</span> ·{' '}
                      {tr('Actor:')} {entry.actor} ({tr(ROLE_METADATA[entry.actorRole].shortLabel)})
                    </p>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[#64748B] shrink-0">
                    {tr(entry.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
