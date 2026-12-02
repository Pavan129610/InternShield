import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Flag,
  Info,
  Lock,
  Plus,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  EmptyState,
  FormField,
  Input,
  Select,
  StatusBadge,
  Textarea,
} from '../../components/ui';
import { FileDropzone } from '../../components/verification/FileDropzone';
import { useAuth } from '../../context/AuthContext';
import {
  usePlatformData,
  type CommunityScamCategory,
  type ModerationStatus,
} from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import type { UploadedFileMetadata } from '../../utils/verificationValidation';

const SCAM_CATEGORIES: CommunityScamCategory[] = [
  'Fake internships',
  'Fraudulent job offers',
  'Suspicious recruiters',
  'Predatory loan apps',
  'Other employment-related scams',
];

function renderModerationBadge(
  status: ModerationStatus,
  tr: (en: string, vars?: Record<string, string | number>) => string
) {
  switch (status) {
    case 'Confirmed':
      return <StatusBadge status="completed" label={tr('Moderated · Confirmed')} />;
    case 'Under Review':
      return <StatusBadge status="analyzing" label={tr('Under Review')} />;
    case 'Rejected':
      return <StatusBadge status="failed" label={tr('Not Published')} />;
    default:
      return <StatusBadge status="pending" label={tr('Pending Moderation')} />;
  }
}

export function CommunityReportsPage() {
  const { user } = useAuth();
  const {
    communityFeedReports,
    mySubmittedReports,
    submitCommunityReport,
  } = usePlatformData();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  const [activeTab, setActiveTab] = useState<'feed' | 'submit' | 'mine'>('feed');

  // Feed filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CommunityScamCategory>('all');
  const [scopeFilter, setScopeFilter] = useState<'all' | 'Campus' | 'National'>('all');

  // Report submission form state
  const [title, setTitle] = useState('');
  const [targetEntity, setTargetEntity] = useState('');
  const [category, setCategory] = useState<CommunityScamCategory>('Fake internships');
  const [description, setDescription] = useState('');
  const [evidenceSummary, setEvidenceSummary] = useState('');
  const [supportingFile, setSupportingFile] = useState<UploadedFileMetadata | null>(null);
  const [anonymous, setAnonymous] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedReportId, setSubmittedReportId] = useState<string | null>(null);

  const filteredFeed = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return communityFeedReports.filter((rep) => {
      if (categoryFilter !== 'all' && rep.category !== categoryFilter) return false;
      if (scopeFilter !== 'all' && rep.affectedScope !== scopeFilter) return false;
      if (q) {
        const match =
          rep.title.toLowerCase().includes(q) ||
          rep.targetEntity.toLowerCase().includes(q) ||
          rep.description.toLowerCase().includes(q) ||
          rep.id.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [communityFeedReports, searchQuery, categoryFilter, scopeFilter]);

  if (!user) return null;

  const hasFilters =
    Boolean(searchQuery.trim()) || categoryFilter !== 'all' || scopeFilter !== 'all';

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!title.trim()) nextErrors.title = 'Enter a clear title summarizing the scam incident.';
    if (!targetEntity.trim()) {
      nextErrors.targetEntity = 'Enter the suspected organization, domain, handle, or app name.';
    }
    if (!description.trim() || description.trim().length < 20) {
      nextErrors.description =
        'Provide factual details (at least 20 characters) describing what happened.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const created = submitCommunityReport({
      title,
      targetEntity,
      category,
      description,
      evidenceSummary,
      supportingFile,
      anonymous,
    });

    setSubmittedReportId(created.id);
    setTitle('');
    setTargetEntity('');
    setDescription('');
    setEvidenceSummary('');
    setSupportingFile(null);
    setActiveTab('feed');
  };

  return (
    <AppLayout
      title={tr('Community Scam Reports')}
      description={tr('Browse moderated scam warnings and privately submit suspected internship, job, recruiter, or lending-app scams.')}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Student'), to: '/app' },
        { label: tr('Community Reports') },
      ]}
      showSearch={false}
      actions={
        <Button
          variant="accent"
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => {
            setSubmittedReportId(null);
            setActiveTab('submit');
          }}
        >
          {tr('Report a Scam')}
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Moderation & Privacy Safeguard Notice */}
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Moderation & Privacy Policy:')}</strong>{' '}
            {tr('Unmoderated accusations are never published publicly. All new reports enter a private')}{' '}
            <strong>{tr('Pending Moderation')}</strong>{' '}
            {tr('queue for administrator review. Feed items below are clearly labeled demonstration patterns.')}
          </p>
        </div>

        {/* Section Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3"
          role="tablist"
          aria-label={tr('Community reports sections')}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'feed'}
            onClick={() => setActiveTab('feed')}
            className={[
              'px-3.5 py-2 rounded-md text-[13px] font-medium border transition-colors cursor-pointer',
              activeTab === 'feed'
                ? 'bg-[#142A4F] border-[#142A4F] text-white'
                : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]',
            ].join(' ')}
          >
            {tr('Community Feed')}{' '}
            <span className="font-mono-tabular opacity-80">
              ({communityFeedReports.length})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'submit'}
            onClick={() => setActiveTab('submit')}
            className={[
              'px-3.5 py-2 rounded-md text-[13px] font-medium border transition-colors cursor-pointer',
              activeTab === 'submit'
                ? 'bg-[#142A4F] border-[#142A4F] text-white'
                : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]',
            ].join(' ')}
          >
            {tr('Submit a Scam Report')}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'mine'}
            onClick={() => setActiveTab('mine')}
            className={[
              'px-3.5 py-2 rounded-md text-[13px] font-medium border transition-colors cursor-pointer',
              activeTab === 'mine'
                ? 'bg-[#142A4F] border-[#142A4F] text-white'
                : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]',
            ].join(' ')}
          >
            {tr('My Submitted Reports')}{' '}
            <span className="font-mono-tabular opacity-80">({mySubmittedReports.length})</span>
          </button>
        </div>

        {/* Live Confirmation Banner */}
        {submittedReportId && activeTab === 'feed' && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 flex items-start gap-2.5 text-[13px] text-[#065F46]">
            <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-semibold">
                {tr('Report {id} submitted.', { id: submittedReportId })}
              </strong>{' '}
              {tr('It is now shown at the top of your Community Feed with a')}{' '}
              <strong>{tr('Pending Moderation')}</strong>{' '}
              {tr('badge and queued for Administrator review before becoming visible to other students.')}
            </p>
          </div>
        )}

        {/* TAB 1: COMMUNITY FEED */}
        {activeTab === 'feed' && (
          <Card>
            <div className="p-4 sm:p-5 border-b border-[#E2E8F0] bg-[#F8FAFC]/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="w-full md:w-80">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={tr('Search scam reports, domains, or IDs...')}
                  leftAdornment={<Search className="h-4 w-4" />}
                  aria-label={tr('Search community scam feed')}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="w-full sm:w-56">
                  <Select
                    aria-label={tr('Filter by scam category')}
                    value={categoryFilter}
                    onChange={(e) =>
                      setCategoryFilter(e.target.value as 'all' | CommunityScamCategory)
                    }
                  >
                    <option value="all">{tr('All categories')}</option>
                    {SCAM_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {tr(cat)}
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="w-full sm:w-36">
                  <Select
                    aria-label={tr('Filter by alert scope')}
                    value={scopeFilter}
                    onChange={(e) =>
                      setScopeFilter(e.target.value as 'all' | 'Campus' | 'National')
                    }
                  >
                    <option value="all">{tr('All scopes')}</option>
                    <option value="Campus">{tr('Campus')}</option>
                    <option value="National">{tr('National')}</option>
                  </Select>
                </div>

                {hasFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                      setScopeFilter('all');
                    }}
                  >
                    {tr('Reset')}
                  </Button>
                )}
              </div>
            </div>

            {filteredFeed.length === 0 ? (
              <EmptyState
                icon={<Flag className="h-5 w-5" />}
                title={tr('No matching moderated reports')}
                description={tr('No confirmed demonstration reports match your current search or category filter.')}
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                      setScopeFilter('all');
                    }}
                  >
                    {tr('Clear filters')}
                  </Button>
                }
              />
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {filteredFeed.map((report) => (
                  <article
                    key={report.id}
                    className="p-5 hover:bg-[#F8FAFC]/80 transition-colors flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                  >
                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[12px]">
                        <span className="font-mono-tabular font-semibold text-[#142A4F]">
                          {report.id}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] font-medium">
                          {tr(report.category)}
                        </span>
                        {renderModerationBadge(report.moderationStatus, tr)}
                        {report.anonymous && (
                          <span className="inline-flex items-center gap-1 text-[#64748B]">
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            {tr('Anonymous Reporter')}
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-[16px] font-semibold text-[#142A4F] leading-snug">
                        {tr(report.title)}
                      </h2>

                      <p className="text-[13px] text-[#475569] leading-relaxed line-clamp-2">
                        {tr(report.description)}
                      </p>

                      <p className="text-[12px] text-[#64748B]">
                        {tr('Entity:')}{' '}
                        <span className="font-medium text-[#172033]">{report.targetEntity}</span>{' '}
                        · {tr(report.affectedScope)} · {tr(report.submittedDate)}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center lg:pt-1">
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<Eye className="h-3.5 w-3.5" />}
                        onClick={() =>
                          navigate(`/app/community-reports/${encodeURIComponent(report.id)}`)
                        }
                      >
                        {tr('View Details')}
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* TAB 2: SUBMIT A SCAM REPORT */}
        {activeTab === 'submit' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <Card className="lg:col-span-8">
              <CardHeader>
                <div>
                  <CardTitle>{tr('Report a Suspected Scam')}</CardTitle>
                  <CardDescription>
                    {tr('Submit factual details for administrator moderation. Unmoderated reports are kept private and are never auto-published.')}
                  </CardDescription>
                </div>
                <Flag className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitReport} className="space-y-4" noValidate>
                  <FormField
                    id="cr-title"
                    label={tr('Report Title')}
                    required
                    error={errors.title ? tr(errors.title) : undefined}
                  >
                    <Input
                      id="cr-title"
                      value={title}
                      onChange={(e) => {
                        setTitle(e.target.value);
                        if (errors.title) setErrors((p) => ({ ...p, title: '' }));
                      }}
                      placeholder={tr('e.g. Fake onboarding deposit requested via WhatsApp')}
                      hasError={Boolean(errors.title)}
                    />
                  </FormField>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField id="cr-category" label={tr('Scam Category')} required>
                      <Select
                        id="cr-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as CommunityScamCategory)}
                      >
                        {SCAM_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {tr(cat)}
                          </option>
                        ))}
                      </Select>
                    </FormField>

                    <FormField
                      id="cr-entity"
                      label={tr('Suspected Entity, Domain, Handle, or App')}
                      required
                      error={errors.targetEntity ? tr(errors.targetEntity) : undefined}
                    >
                      <Input
                        id="cr-entity"
                        value={targetEntity}
                        onChange={(e) => {
                          setTargetEntity(e.target.value);
                          if (errors.targetEntity) setErrors((p) => ({ ...p, targetEntity: '' }));
                        }}
                        placeholder="e.g. hr@example-careers-demo.com"
                        hasError={Boolean(errors.targetEntity)}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="cr-description"
                    label={tr('Incident Description')}
                    required
                    helperText={tr('Describe what happened, what payment or documents were requested, and how contact began.')}
                    error={errors.description ? tr(errors.description) : undefined}
                  >
                    <Textarea
                      id="cr-description"
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        if (errors.description) setErrors((p) => ({ ...p, description: '' }));
                      }}
                      placeholder={tr('Provide objective, factual details...')}
                    />
                  </FormField>

                  <FormField
                    id="cr-evidence-notes"
                    label={tr('Supporting Evidence Notes (Optional)')}
                    helperText={tr('Include sender email address, UPI handle pattern, app package name, or job posting link.')}
                  >
                    <Input
                      id="cr-evidence-notes"
                      value={evidenceSummary}
                      onChange={(e) => setEvidenceSummary(e.target.value)}
                      placeholder={tr('e.g. Sent from free Gmail account requesting ₹2,500 deposit')}
                    />
                  </FormField>

                  <FormField
                    id="cr-evidence-file"
                    label={tr('Supporting Evidence Upload (Optional)')}
                    helperText={tr('Attach a redacted offer PDF or chat screenshot (max 10 MB, inspected statically).')}
                  >
                    <FileDropzone
                      id="cr-evidence-file"
                      mode="offer_document"
                      file={supportingFile}
                      onFileChange={setSupportingFile}
                    />
                  </FormField>

                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <Checkbox
                      id="cr-anonymous"
                      checked={anonymous}
                      onChange={(e) => setAnonymous(e.target.checked)}
                      label={tr('Submit anonymously (recommended)')}
                      description={tr('Your name, email, and student ID will never be exposed to other users, recruiters, or your institution (NFR-SEC-06).')}
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-2.5">
                    <Button variant="outline" onClick={() => setActiveTab('feed')}>
                      {tr('Cancel')}
                    </Button>
                    <Button type="submit" variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      {tr('Submit for Moderation')}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-4 space-y-4">
              <Card padding="md" className="space-y-2.5">
                <div className="flex items-center gap-2 text-[#142A4F] font-semibold text-[14px]">
                  <Lock className="h-4 w-4 text-[#356AE6]" aria-hidden="true" />
                  <span>{tr('Anonymous Reporting Protection')}</span>
                </div>
                <p className="text-[12px] text-[#64748B] leading-relaxed">
                  {tr('When anonymous reporting is enabled, reporter metadata is separated from the report content. Recruiters never have access to student reports, and Placement Cell Officers see only anonymized campus aggregates unless you explicitly share a risk report.')}
                </p>
              </Card>

              <Card padding="md" className="space-y-2.5">
                <div className="flex items-center gap-2 text-[#142A4F] font-semibold text-[14px]">
                  <ShieldCheck className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <span>{tr('Before Publication')}</span>
                </div>
                <p className="text-[12px] text-[#64748B] leading-relaxed">
                  {tr('Administrators review supporting evidence before confirming a report. Unmoderated accusations are never displayed publicly against organizations or individuals.')}
                </p>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 3: MY SUBMITTED REPORTS */}
        {activeTab === 'mine' && (
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('My Submitted Reports')}</CardTitle>
                <CardDescription>
                  {tr('Private tracker for reports you submitted, including items awaiting moderation.')}
                </CardDescription>
              </div>
            </CardHeader>

            {submittedReportId && (
              <div className="mx-5 mt-4 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-[13px] text-[#047857] flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">
                    {tr('Report {id} received and queued for moderation', { id: submittedReportId })}
                  </p>
                  <p className="text-[12px] mt-0.5">
                    {tr('It will remain private in your list until an administrator reviews the evidence. Your Student Dashboard report counter has also updated.')}
                  </p>
                </div>
              </div>
            )}

            {mySubmittedReports.length === 0 ? (
              <EmptyState
                icon={<FileText className="h-5 w-5" />}
                title={tr('No reports submitted yet')}
                description={tr('When you report a suspected scam, you can track its moderation status privately here.')}
                action={
                  <Button
                    variant="accent"
                    size="sm"
                    onClick={() => setActiveTab('submit')}
                  >
                    {tr('Report a Scam')}
                  </Button>
                }
              />
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {mySubmittedReports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[12px]">
                        <span className="font-mono-tabular font-semibold text-[#142A4F]">
                          {rep.id}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] font-medium">
                          {tr(rep.category)}
                        </span>
                        {renderModerationBadge(rep.moderationStatus, tr)}
                        {rep.anonymous && (
                          <span className="inline-flex items-center gap-1 text-[#047857] font-medium">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            {tr('Anonymous')}
                          </span>
                        )}
                      </div>
                      <p className="text-[15px] font-semibold text-[#142A4F]">{tr(rep.title)}</p>
                      <p className="text-[12px] text-[#64748B]">
                        {tr('Target: {target} · Submitted {date}', {
                          target: rep.targetEntity,
                          date: tr(rep.submittedDate),
                        })}
                      </p>
                      {rep.moderationStatus === 'Pending Moderation' && (
                        <p className="text-[12px] text-[#B45309] inline-flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {tr('Private to you until administrator moderation completes.')}
                        </p>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Eye className="h-3.5 w-3.5" />}
                      onClick={() =>
                        navigate(`/app/community-reports/${encodeURIComponent(rep.id)}`)
                      }
                      className="shrink-0"
                    >
                      {tr('View Report')}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
