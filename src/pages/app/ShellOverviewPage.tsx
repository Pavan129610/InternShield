import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Compass,
  FolderClock,
  Layers,
  LayoutGrid,
  ShieldCheck,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  ConfirmationDialog,
  DataTable,
  LoadingState,
  StatCard,
  StatusBadge,
  type DataTableColumn,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../router/RouterContext';
import { ROLE_SIDEBAR_ITEMS, type NavItemConfig } from '../../config/navigation';
import { ROLE_METADATA } from '../../services/authService';
import { authorizedDataService } from '../../services/authorizedDataService';

export function ShellOverviewPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();

  const [simulateLoading, setSimulateLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const authorizedMetrics = useMemo(() => {
    if (!user) return [];

    if (user.role === 'student') {
      const ownRequests = authorizedDataService.getOwnStudentRequests(user);
      const alerts = authorizedDataService.getCampusAlerts(user);
      return [
        {
          label: 'Your Verifications',
          value: ownRequests.length,
          helperText: 'Scoped strictly to your account',
          icon: <ShieldCheck className="h-4 w-4" />,
        },
        {
          label: 'High / Critical Flags',
          value: ownRequests.filter(
            (r) => r.riskCategory === 'high' || r.riskCategory === 'critical'
          ).length,
          helperText: 'Private to you unless shared',
          icon: <LayoutGrid className="h-4 w-4" />,
        },
        {
          label: 'Campus & National Alerts',
          value: alerts.length,
          helperText: 'Read-only active scam patterns',
          icon: <Layers className="h-4 w-4" />,
        },
        {
          label: 'Account Mode',
          value: user.isDemoAccount ? 'Demo' : 'Local',
          helperText: user.institution ?? 'Student Account',
          icon: <FolderClock className="h-4 w-4" />,
        },
      ];
    }

    if (user.role === 'recruiter') {
      const company = authorizedDataService.getRecruiterCompanyRecord(user);
      return [
        {
          label: 'Verification Status',
          value: user.status === 'pending_verification' ? 'Pending' : 'Verified',
          helperText: company?.domain ?? 'Corporate domain',
          icon: <ShieldCheck className="h-4 w-4" />,
        },
        {
          label: 'Published Openings',
          value: company?.openingsCount ?? 0,
          helperText: 'Visible with badge once verified',
          icon: <Building2 className="h-4 w-4" />,
        },
        {
          label: 'Student Reports Access',
          value: 'Blocked',
          helperText: 'Enforced by RBAC authorization',
          icon: <Layers className="h-4 w-4" />,
        },
        {
          label: 'Account Mode',
          value: user.isDemoAccount ? 'Demo' : 'Local',
          helperText: user.organization ?? 'Recruiter Account',
          icon: <FolderClock className="h-4 w-4" />,
        },
      ];
    }

    if (user.role === 'placement_officer') {
      const insights = authorizedDataService.getPlacementCampusInsights(user);
      const sharedCases = authorizedDataService.getPlacementSharedCases(user);
      return [
        {
          label: 'Campus Checks (30d)',
          value: insights.totalChecks30d,
          helperText: 'Strictly anonymized aggregate',
          icon: <ShieldCheck className="h-4 w-4" />,
        },
        {
          label: 'High-Risk Offers',
          value: insights.highOrCriticalCount,
          helperText: insights.topCategory,
          icon: <LayoutGrid className="h-4 w-4" />,
        },
        {
          label: 'Explicitly Shared Cases',
          value: sharedCases.length,
          helperText: 'Only student-consented reports',
          icon: <Layers className="h-4 w-4" />,
        },
        {
          label: 'Institution',
          value: 'Onboarded',
          helperText: insights.institution,
          icon: <Building2 className="h-4 w-4" />,
        },
      ];
    }

    const orgs = authorizedDataService.getAdminOrganizationRegistry(user);
    const logs = authorizedDataService.getAdminAuditLogs(user);
    return [
      {
        label: 'Pending Recruiter Reviews',
        value: orgs.filter((o) => o.verificationStatus === 'pending').length,
        helperText: 'Administrator-only approval queue',
        icon: <ShieldCheck className="h-4 w-4" />,
      },
      {
        label: 'Watchlist Entities',
        value: orgs.filter((o) => o.verificationStatus === 'flagged').length,
        helperText: 'Human-moderated entries',
        icon: <LayoutGrid className="h-4 w-4" />,
      },
      {
        label: 'Audit Trail Entries',
        value: logs.length,
        helperText: 'Admin-only governance visibility',
        icon: <FolderClock className="h-4 w-4" />,
      },
      {
        label: 'Auth Notice',
        value: 'Demo',
        helperText: 'Production MFA not connected yet',
        icon: <Layers className="h-4 w-4" />,
      },
    ];
  }, [user]);

  if (!user) return null;

  const roleMeta = ROLE_METADATA[user.role];
  const roleRoutes = ROLE_SIDEBAR_ITEMS[user.role];
  const primaryNextRoute = roleRoutes[1] ?? roleRoutes[0];

  const triggerLoadingPreview = () => {
    setSimulateLoading(true);
    window.setTimeout(() => setSimulateLoading(false), 900);
  };

  const columns: DataTableColumn<NavItemConfig>[] = [
    {
      key: 'label',
      header: 'Workspace Section',
      sortable: true,
      sortValue: (row) => row.label,
      render: (row) => {
        const Icon = row.icon;
        return (
          <div className="flex items-center gap-2.5">
            <Icon className="h-4 w-4 text-[#64748B] shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#172033]">{row.label}</p>
              <p className="font-mono text-[11px] text-[#64748B]">{row.path}</p>
            </div>
          </div>
        );
      },
    },
    {
      key: 'description',
      header: 'Authorized Scope',
      render: (row) => (
        <p className="text-[13px] text-[#64748B] max-w-md leading-snug">{row.description}</p>
      ),
    },
    {
      key: 'srsReference',
      header: 'Requirement Ref',
      render: (row) => (
        <span className="font-mono text-[12px] text-[#475569] whitespace-nowrap">
          {row.srsReference}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Access',
      align: 'right',
      render: () => <StatusBadge status="completed" label="Authorized" />,
    },
  ];

  return (
    <AppLayout
      title="Overview"
      description={`Signed in as ${user.name} (${roleMeta.label}${user.isDemoAccount ? ' · Prototype Demo Account' : ''}).`}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: roleMeta.label, to: '/app' },
        { label: 'Overview' },
      ]}
      showSearch
      searchPlaceholder={`Search ${roleMeta.shortLabel.toLowerCase()} sections...`}
      actions={
        <>
          {user.status === 'pending_verification' && <StatusBadge status="pending" size="md" />}
          <Button variant="outline" size="sm" onClick={triggerLoadingPreview}>
            Preview Loading State
          </Button>
          <Button
            variant="accent"
            size="sm"
            onClick={() => navigate(primaryNextRoute.path)}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Open {primaryNextRoute.label}
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {simulateLoading ? (
          <LoadingState variant="cards" cardCount={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {authorizedMetrics.map((metric) => (
              <StatCard
                key={metric.label}
                label={metric.label}
                value={metric.value}
                helperText={metric.helperText}
                icon={metric.icon}
              />
            ))}
          </div>
        )}

        <DataTable
          data={roleRoutes}
          columns={columns}
          rowKey={(row) => row.id}
          loading={simulateLoading}
          searchable
          searchPlaceholder="Filter authorized sidebar routes..."
          searchFilter={(row, q) =>
            row.label.toLowerCase().includes(q) ||
            row.description.toLowerCase().includes(q) ||
            row.srsReference.toLowerCase().includes(q)
          }
          onRowClick={(row) => navigate(row.path)}
          toolbarExtra={
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
                Test Confirmation
              </Button>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Compass className="h-3.5 w-3.5" />}
                onClick={() => navigate('/app/components')}
              >
                UI Components
              </Button>
            </div>
          }
        />
      </div>

      <ConfirmationDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setConfirmOpen(false)}
        title="Confirm Shell Action"
        description="This demonstrates the reusable ConfirmationDialog component used across high-impact actions such as watchlist updates, data deletion, and sign-out."
        confirmLabel="Acknowledge"
        cancelLabel="Cancel"
      />
    </AppLayout>
  );
}
