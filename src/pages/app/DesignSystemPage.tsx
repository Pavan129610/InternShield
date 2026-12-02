import { useState } from 'react';
import { Bell, FileCheck2, Inbox, ShieldAlert, ShieldCheck } from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  ConfirmationDialog,
  DataTable,
  EmptyState,
  FormField,
  Input,
  LoadingState,
  Logo,
  Select,
  StatCard,
  StatusBadge,
  type DataTableColumn,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import { ROLE_METADATA } from '../../services/authService';

interface SampleRow {
  id: string;
  entity: string;
  category: string;
  score: number;
  status: 'low' | 'medium' | 'high' | 'critical';
}

const SAMPLE_ROWS: SampleRow[] = [
  { id: 'REQ-8419', entity: 'ApexGlobal Cloud Solutions', category: 'Offer Letter', score: 84, status: 'high' },
  { id: 'REQ-8424', entity: 'QuickRupee Instant Cash', category: 'Loan App', score: 91, status: 'critical' },
  { id: 'REQ-8402', entity: 'Kinetix Systems Pvt. Ltd.', category: 'Recruiter Email', score: 12, status: 'low' },
];

export function DesignSystemPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [dangerConfirmOpen, setDangerConfirmOpen] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);

  if (!user) return null;
  const roleMeta = ROLE_METADATA[user.role];

  const columns: DataTableColumn<SampleRow>[] = [
    {
      key: 'id',
      header: tr('ID'),
      numeric: true,
      render: (r) => <span className="text-[13px] text-[#64748B]">{r.id}</span>,
    },
    {
      key: 'entity',
      header: tr('Entity'),
      sortable: true,
      sortValue: (r) => r.entity,
      render: (r) => <span className="font-medium text-[#172033]">{r.entity}</span>,
    },
    {
      key: 'category',
      header: tr('Type'),
      render: (r) => <span className="text-[13px] text-[#64748B]">{tr(r.category)}</span>,
    },
    {
      key: 'score',
      header: tr('Risk Score'),
      align: 'right',
      numeric: true,
      sortable: true,
      sortValue: (r) => r.score,
      render: (r) => <span>{r.score}/100</span>,
    },
    {
      key: 'status',
      header: tr('Verdict'),
      render: (r) => <StatusBadge status={r.status} />,
    },
  ];

  return (
    <AppLayout
      title={tr('UI Components')}
      description={tr(
        'Shared InternShield design system components powering all four role workspaces.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: roleMeta.label, to: '/app' },
        { label: 'UI Components' },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        {/* StatCard Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label={tr('Verifications Completed')}
            value="1,248"
            helperText={tr('Past 30 days')}
            trend={{ value: '+14%', direction: 'up', positive: true }}
            icon={<FileCheck2 className="h-4 w-4" />}
          />
          <StatCard
            label={tr('Verified Recruiters')}
            value="86"
            helperText={tr('Active badges')}
            icon={<ShieldCheck className="h-4 w-4" />}
          />
          <StatCard
            label={tr('High / Critical Flags')}
            value="94"
            helperText={tr('7.5% of submissions')}
            trend={{ value: '-3%', direction: 'down', positive: true }}
            icon={<ShieldAlert className="h-4 w-4" />}
          />
          <StatCard
            label={tr('Active Advisories')}
            value="4"
            helperText={tr('Across 3 campuses')}
            icon={<Bell className="h-4 w-4" />}
          />
        </div>

        {/* DataTable Component */}
        <DataTable
          data={SAMPLE_ROWS}
          columns={columns}
          rowKey={(r) => r.id}
          loading={tableLoading}
          searchable
          searchPlaceholder={tr('Search sample rows...')}
          searchFilter={(r, q) =>
            r.entity.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q) ||
            tr(r.category).toLowerCase().includes(q) ||
            r.id.toLowerCase().includes(q)
          }
          toolbarExtra={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setTableLoading(true);
                window.setTimeout(() => setTableLoading(false), 850);
              }}
            >
              {tr('Simulate Loading')}
            </Button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Logo, Buttons & StatusBadges */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Brand Identity, Buttons & StatusBadge')}</CardTitle>
                <CardDescription>
                  {tr('Accessible controls and color + icon + text semantic indicators.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center gap-5 pb-4 border-b border-[#E2E8F0]">
                <Logo size="md" />
                <Logo size="md" variant="mark" />
                <div className="px-3 py-1.5 rounded-lg bg-[#142A4F]">
                  <Logo size="sm" tone="white" />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button variant="primary" size="sm">{tr('Primary')}</Button>
                <Button variant="accent" size="sm">{tr('Accent')}</Button>
                <Button variant="secondary" size="sm">{tr('Secondary')}</Button>
                <Button variant="outline" size="sm">{tr('Outline')}</Button>
                <Button variant="ghost" size="sm">{tr('Ghost')}</Button>
                <Button variant="danger" size="sm">{tr('Danger')}</Button>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E2E8F0]">
                <StatusBadge status="low" />
                <StatusBadge status="medium" />
                <StatusBadge status="high" />
                <StatusBadge status="critical" />
                <StatusBadge status="unable_to_determine" />
                <StatusBadge status="verified" />
                <StatusBadge status="pending" />
                <StatusBadge status="flagged" />
                <StatusBadge status="analyzing" />
              </div>
            </CardContent>
          </Card>

          {/* Form Fields & ConfirmationDialog */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Form Fields & ConfirmationDialog')}</CardTitle>
                <CardDescription>
                  {tr('Validated inputs and standard/destructive confirmation prompts.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                id="ds-domain"
                label={tr('Organization Domain')}
                helperText={tr('Checked against WHOIS registration age and SPF/DKIM records.')}
              >
                <Input id="ds-domain" defaultValue="kinetixlabs.in" />
              </FormField>

              <FormField id="ds-type" label={tr('Verification Type')}>
                <Select id="ds-type" defaultValue="offer">
                  <option value="offer">{tr('Offer Letter')}</option>
                  <option value="loan">{tr('Loan / Finance App')}</option>
                </Select>
              </FormField>

              <Checkbox
                id="ds-checkbox"
                defaultChecked
                label={tr('Explicit consent recorded per DPDP Act, 2023')}
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
                  {tr('Standard Confirmation')}
                </Button>
                <Button variant="danger" size="sm" onClick={() => setDangerConfirmOpen(true)}>
                  {tr('Destructive Confirmation')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* LoadingState */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('LoadingState')}</CardTitle>
                <CardDescription>
                  {tr('Inline spinner and geometry-matched table skeleton.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <LoadingState variant="inline" label={tr('Checking domain records...')} />
              <LoadingState variant="table" rows={3} columns={3} />
            </CardContent>
          </Card>

          {/* EmptyState */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('EmptyState')}</CardTitle>
                <CardDescription>
                  {tr('Clear guidance and primary next action when no items exist.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <EmptyState
                icon={<Inbox className="h-5 w-5" />}
                title={tr('No verification history yet')}
                description={tr(
                  'Submit an internship offer, recruiter communication, or lending app to generate your first explainable risk report.'
                )}
                action={<Button size="sm">{tr('Verify Opportunity')}</Button>}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmationDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setConfirmOpen(false)}
        title={tr('Approve Recruiter Verification?')}
        description={tr(
          'Approving this organization grants the Verified Recruiter badge across their published openings until the renewal date.'
        )}
        confirmLabel={tr('Approve Recruiter')}
      />

      <ConfirmationDialog
        open={dangerConfirmOpen}
        onClose={() => setDangerConfirmOpen(false)}
        onConfirm={() => setDangerConfirmOpen(false)}
        title={tr('Delete Uploaded Artifact?')}
        description={tr(
          'This permanently removes the uploaded document from encrypted storage in accordance with your DPDP deletion request.'
        )}
        confirmLabel={tr('Delete Permanently')}
        variant="danger"
      />
    </AppLayout>
  );
}
