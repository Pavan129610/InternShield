import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Plus, ShieldCheck, UserCheck, UserX } from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  ConfirmationDialog,
  DataTable,
  Dialog,
  FormField,
  Input,
  Select,
  StatusBadge,
  type DataTableColumn,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { ROLE_METADATA } from '../../services/authService';
import { firebaseAuthService } from '../../services/firebaseAuthService';
import { mockDataService } from '../../services/mockDataService';
import type { User, UserRole } from '../../types/domain';

interface PendingAction {
  type: 'status' | 'role';
  user: User;
  nextStatus?: User['status'];
  nextRole?: UserRole;
}

type BannerState =
  | { kind: 'status'; name: string; status: User['status'] }
  | { kind: 'role'; name: string; role: UserRole }
  | { kind: 'onboard'; name: string; role: UserRole }
  | null;

export function AdminUserManagementPage() {
  const { user: currentUser } = useAuth();
  const { tr } = useI18n();
  const { managedUsers, updateManagedUserStatus, updateManagedUserRole, onboardManagedUser } =
    usePlatformData();

  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [showOnboardModal, setShowOnboardModal] = useState(false);

  // Onboard form fields
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('placement_officer');
  const [newAffiliation, setNewAffiliation] = useState('');
  const [newDepartment, setNewDepartment] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [banner, setBanner] = useState<BannerState>(null);

  useEffect(() => {
    if (currentUser?.role !== 'administrator') return;
    let active = true;
    firebaseAuthService
      .listFirestoreUsers()
      .then((firestoreUsers) => {
        if (!active) return;
        firestoreUsers.forEach((u) => mockDataService.upsertUser(u));
      })
      .catch(() => {
        // Handled cleanly if Firestore rules deny non-verified admin
      });
    return () => {
      active = false;
    };
  }, [currentUser?.id, currentUser?.role]);

  const filteredUsers = useMemo(() => {
    if (roleFilter === 'all') return managedUsers;
    return managedUsers.filter((u) => u.role === roleFilter);
  }, [managedUsers, roleFilter]);

  if (!currentUser) return null;

  const handleConfirmSensitiveAction = async () => {
    if (!pendingAction) return;
    const isFirebaseUser = !pendingAction.user.id.startsWith('usr-');
    if (pendingAction.type === 'status' && pendingAction.nextStatus) {
      if (isFirebaseUser) {
        try {
          await firebaseAuthService.updateFirestoreUserStatus(
            pendingAction.user.id,
            pendingAction.nextStatus
          );
        } catch {
          setFormError('Unable to update user status in Firestore.');
          setPendingAction(null);
          return;
        }
      }
      updateManagedUserStatus(pendingAction.user.id, pendingAction.nextStatus);
      setBanner({
        kind: 'status',
        name: pendingAction.user.name,
        status: pendingAction.nextStatus,
      });
    } else if (pendingAction.type === 'role' && pendingAction.nextRole) {
      if (isFirebaseUser) {
        try {
          await firebaseAuthService.updateFirestoreUserRole(
            pendingAction.user.id,
            pendingAction.user.email,
            pendingAction.nextRole
          );
        } catch {
          setFormError('Unable to update user role in Firestore.');
          setPendingAction(null);
          return;
        }
      }
      updateManagedUserRole(pendingAction.user.id, pendingAction.nextRole);
      setBanner({
        kind: 'role',
        name: pendingAction.user.name,
        role: pendingAction.nextRole,
      });
    }
    setPendingAction(null);
  };

  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newName.trim() || !newEmail.trim() || !newAffiliation.trim()) {
      setFormError('Full name, email address, and institution/organization are required.');
      return;
    }
    if (!newEmail.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    const created = onboardManagedUser({
      name: newName,
      email: newEmail,
      role: newRole,
      institutionOrOrg: newAffiliation,
      department: newDepartment,
    });
    setShowOnboardModal(false);
    setNewName('');
    setNewEmail('');
    setNewAffiliation('');
    setNewDepartment('');
    setBanner({ kind: 'onboard', name: created.name, role: created.role });
  };

  const columns: DataTableColumn<User>[] = [
    {
      key: 'name',
      header: tr('User Account'),
      sortable: true,
      sortValue: (u) => u.name,
      render: (u) => (
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 rounded-md bg-[#EFF6FF] border border-[#BFDBFE] text-[#142A4F] font-semibold text-[12px] inline-flex items-center justify-center shrink-0">
            {u.initials}
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[#142A4F] truncate">{u.name}</p>
            <p className="text-[12px] text-[#64748B] truncate">{u.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'affiliation',
      header: tr('Institution / Organization'),
      render: (u) => (
        <div>
          <p className="text-[13px] text-[#172033]">
            {u.institution ?? u.organization ?? tr('Not specified')}
          </p>
          {u.department && <p className="text-[11px] text-[#64748B]">{u.department}</p>}
        </div>
      ),
    },
    {
      key: 'role',
      header: tr('Assigned Role'),
      render: (u) => (
        <div className="w-44">
          <Select
            aria-label={tr('Change role for {name}', { name: u.name })}
            value={u.role}
            disabled={u.id === currentUser.id}
            onChange={(e) =>
              setPendingAction({
                type: 'role',
                user: u,
                nextRole: e.target.value as UserRole,
              })
            }
          >
            <option value="student">{tr('Student')}</option>
            <option value="recruiter">{tr('Recruiter')}</option>
            <option value="placement_officer">{tr('Placement Cell Officer')}</option>
            <option value="administrator">{tr('Administrator')}</option>
          </Select>
        </div>
      ),
    },
    {
      key: 'status',
      header: tr('Account Status'),
      render: (u) => (
        <StatusBadge
          status={
            u.status === 'active'
              ? 'completed'
              : u.status === 'pending_verification'
                ? 'pending'
                : 'failed'
          }
          label={tr(
            u.status === 'active'
              ? 'Active'
              : u.status === 'pending_verification'
                ? 'Pending Verification'
                : 'Deactivated'
          )}
        />
      ),
    },
    {
      key: 'actions',
      header: tr('Governance Action'),
      align: 'right',
      render: (u) => {
        if (u.id === currentUser.id) {
          return <span className="text-[12px] text-[#64748B]">{tr('Current Session')}</span>;
        }
        return u.status === 'deactivated' ? (
          <Button
            variant="outline"
            size="sm"
            leftIcon={<UserCheck className="h-3.5 w-3.5 text-[#059669]" />}
            onClick={() =>
              setPendingAction({ type: 'status', user: u, nextStatus: 'active' })
            }
          >
            {tr('Reactivate')}
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            leftIcon={<UserX className="h-3.5 w-3.5 text-[#DC2626]" />}
            onClick={() =>
              setPendingAction({ type: 'status', user: u, nextStatus: 'deactivated' })
            }
          >
            {tr('Deactivate')}
          </Button>
        );
      },
    },
  ];

  const bannerText =
    banner?.kind === 'status'
      ? tr('Updated account status for {name} to "{status}" and recorded in Audit Logs.', {
          name: banner.name,
          status: tr(banner.status),
        })
      : banner?.kind === 'role'
        ? tr('Updated role for {name} to {role} and recorded in Audit Logs.', {
            name: banner.name,
            role: tr(ROLE_METADATA[banner.role].label),
          })
        : banner?.kind === 'onboard'
          ? tr('Account created for {name} ({role}) and recorded in Audit Logs.', {
              name: banner.name,
              role: tr(ROLE_METADATA[banner.role].label),
            })
          : null;

  return (
    <AppLayout
      title={tr('User & Role Management')}
      description={tr(
        'Manage user accounts, assign RBAC roles, and onboard Placement Cell Officers with audit trail tracking.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Administrator'), to: '/app' },
        { label: tr('User Management') },
      ]}
      showSearch={false}
      actions={
        <Button
          variant="accent"
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => setShowOnboardModal(true)}
        >
          {tr('Onboard Account')}
        </Button>
      }
    >
      <div className="space-y-5">
        {bannerText && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#065F46]">
            <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>{bannerText}</span>
          </div>
        )}

        <div className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 flex items-center gap-2.5 text-[12px] text-[#64748B]">
          <ShieldCheck className="h-4 w-4 text-[#356AE6] shrink-0" aria-hidden="true" />
          <span>
            {tr(
              'Role modifications and account deactivations require explicit confirmation and write an entry to the Administrator Audit Log.'
            )}
          </span>
        </div>

        <DataTable
          data={filteredUsers}
          columns={columns}
          rowKey={(u) => u.id}
          searchable
          searchPlaceholder={tr('Search by name, email, or affiliation...')}
          searchFilter={(u, q) =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            (u.institution ?? '').toLowerCase().includes(q) ||
            (u.organization ?? '').toLowerCase().includes(q)
          }
          toolbarExtra={
            <div className="w-48">
              <Select
                aria-label={tr('Filter users by role')}
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as 'all' | UserRole)}
              >
                <option value="all">{tr('All roles ({count})', { count: managedUsers.length })}</option>
                <option value="student">{tr('Students')}</option>
                <option value="recruiter">{tr('Recruiters')}</option>
                <option value="placement_officer">{tr('Placement Cell Officers')}</option>
                <option value="administrator">{tr('Administrators')}</option>
              </Select>
            </div>
          }
        />
      </div>

      {/* Onboard User Modal */}
      <Dialog
        open={showOnboardModal}
        onClose={() => setShowOnboardModal(false)}
        title={tr('Onboard Demo Account')}
        description={tr('Provision an institutional Placement Cell Officer or demonstration account.')}
        size="md"
      >
        <form onSubmit={handleOnboardSubmit} className="space-y-4">
          {formError && (
            <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[12px] text-[#B91C1C]">
              {tr(formError)}
            </div>
          )}

          <FormField label={tr('Full Name')} id="onb-name" required>
            <Input
              id="onb-name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder={tr('e.g., Prof. Kavita Joshi')}
            />
          </FormField>

          <FormField label={tr('Official Email')} id="onb-email" required>
            <Input
              id="onb-email"
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="placement@university.ac.in"
            />
          </FormField>

          <FormField label={tr('Role')} id="onb-role" required>
            <Select
              id="onb-role"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value as UserRole)}
            >
              <option value="placement_officer">{tr('Placement Cell Officer')}</option>
              <option value="recruiter">{tr('Recruiter (Pending Verification)')}</option>
              <option value="student">{tr('Student')}</option>
              <option value="administrator">{tr('Administrator')}</option>
            </Select>
          </FormField>

          <FormField label={tr('Institution or Organization')} id="onb-org" required>
            <Input
              id="onb-org"
              value={newAffiliation}
              onChange={(e) => setNewAffiliation(e.target.value)}
              placeholder={tr('University or Company Name')}
            />
          </FormField>

          <FormField label={tr('Department (Optional)')} id="onb-dept">
            <Input
              id="onb-dept"
              value={newDepartment}
              onChange={(e) => setNewDepartment(e.target.value)}
              placeholder={tr('e.g., Training & Placement Cell')}
            />
          </FormField>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <Button type="button" variant="outline" onClick={() => setShowOnboardModal(false)}>
              {tr('Cancel')}
            </Button>
            <Button type="submit" variant="primary">
              {tr('Create & Log Account')}
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Sensitive Action Confirmation */}
      <ConfirmationDialog
        open={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        onConfirm={handleConfirmSensitiveAction}
        title={
          pendingAction?.type === 'role'
            ? tr('Confirm user role change?')
            : pendingAction?.nextStatus === 'deactivated'
              ? tr('Deactivate user account?')
              : tr('Reactivate user account?')
        }
        description={
          pendingAction?.type === 'role' && pendingAction.nextRole
            ? tr(
                "Change {name}'s role to {role}? This privilege change will be recorded in the Administrator Audit Log.",
                {
                  name: pendingAction.user.name,
                  role: tr(ROLE_METADATA[pendingAction.nextRole].label),
                }
              )
            : tr(
                'Change {name}\'s status to "{status}"? This administrative action will be recorded in the Audit Log.',
                {
                  name: pendingAction?.user.name ?? '',
                  status: pendingAction?.nextStatus ? tr(pendingAction.nextStatus) : '',
                }
              )
        }
        confirmLabel={tr('Confirm & Record')}
        variant={pendingAction?.nextStatus === 'deactivated' ? 'danger' : 'default'}
      />
    </AppLayout>
  );
}
