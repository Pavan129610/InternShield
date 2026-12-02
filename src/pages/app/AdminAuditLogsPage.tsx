import { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import { DataTable, Select, type DataTableColumn } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { ROLE_METADATA } from '../../services/authService';
import type { AuditLogEntry, UserRole } from '../../types/domain';

export function AdminAuditLogsPage() {
  const { user } = useAuth();
  const { auditLogs } = usePlatformData();
  const { tr } = useI18n();
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');

  const filteredLogs = useMemo(() => {
    if (roleFilter === 'all') return auditLogs;
    return auditLogs.filter((l) => l.actorRole === roleFilter);
  }, [auditLogs, roleFilter]);

  if (!user) return null;

  const columns: DataTableColumn<AuditLogEntry>[] = [
    {
      key: 'id',
      header: tr('Log ID'),
      sortable: true,
      sortValue: (row) => row.id,
      render: (row) => (
        <span className="font-mono-tabular text-[12px] font-semibold text-[#142A4F]">
          {row.id}
        </span>
      ),
    },
    {
      key: 'action',
      header: tr('Recorded Governance Action'),
      sortable: true,
      sortValue: (row) => row.action,
      render: (row) => (
        <span className="text-[13px] font-medium text-[#142A4F]">{tr(row.action)}</span>
      ),
    },
    {
      key: 'target',
      header: tr('Target Entity / Policy'),
      render: (row) => <span className="text-[13px] text-[#475569]">{tr(row.target)}</span>,
    },
    {
      key: 'actor',
      header: tr('Actor & Role'),
      render: (row) => (
        <div>
          <p className="text-[13px] font-medium text-[#172033]">{row.actor}</p>
          <p className="text-[11px] text-[#64748B]">{tr(ROLE_METADATA[row.actorRole].label)}</p>
        </div>
      ),
    },
    {
      key: 'timestamp',
      header: tr('Timestamp'),
      align: 'right',
      numeric: true,
      render: (row) => (
        <span className="font-mono-tabular text-[12px] text-[#64748B] whitespace-nowrap">
          {row.timestamp}
        </span>
      ),
    },
  ];

  return (
    <AppLayout
      title={tr('Governance Audit Logs')}
      description={tr(
        'Append-only record of sensitive administrative decisions, recruiter approvals, moderation actions, and policy updates.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: 'Administrator', to: '/app' },
        { label: 'Audit Logs' },
      ]}
      showSearch={false}
    >
      <div className="space-y-5">
        <div className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 flex items-center gap-2.5 text-[12px] text-[#64748B]">
          <ShieldCheck className="h-4 w-4 text-[#356AE6] shrink-0" aria-hidden="true" />
          <span>
            {tr(
              'Showing {count} audit entries. All live administrative actions performed in this console automatically append a new entry here.',
              { count: filteredLogs.length }
            )}
          </span>
        </div>

        <DataTable
          data={filteredLogs}
          columns={columns}
          rowKey={(row) => row.id}
          searchable
          searchPlaceholder={tr('Search log ID, action, actor, or target...')}
          searchFilter={(row, q) =>
            row.id.toLowerCase().includes(q) ||
            row.action.toLowerCase().includes(q) ||
            tr(row.action).toLowerCase().includes(q) ||
            row.actor.toLowerCase().includes(q) ||
            row.target.toLowerCase().includes(q) ||
            tr(row.target).toLowerCase().includes(q)
          }
          toolbarExtra={
            <div className="w-48">
              <Select
                aria-label={tr('Filter audit logs by actor role')}
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as 'all' | UserRole)}
              >
                <option value="all">{tr('All actor roles')}</option>
                <option value="administrator">{tr('Administrators')}</option>
                <option value="placement_officer">{tr('Placement Cell Officers')}</option>
                <option value="recruiter">{tr('Recruiters')}</option>
                <option value="student">{tr('Students')}</option>
              </Select>
            </div>
          }
        />
      </div>
    </AppLayout>
  );
}
