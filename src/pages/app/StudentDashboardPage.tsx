import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileCheck2,
  FileSearch,
  Flag,
  Search,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Select,
  StatCard,
  StatusBadge,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui';
import { RiskOverviewChart } from '../../components/student/RiskOverviewChart';
import { useAuth } from '../../context/AuthContext';
import { useStudentData } from '../../context/StudentDataContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import type { VerificationType } from '../../types/domain';

const TYPE_LABELS: Record<VerificationType, string> = {
  offer_letter: 'Offer Letter',
  job_posting: 'Job Posting',
  recruiter_message: 'Recruiter Message',
  loan_app: 'Loan / Finance App',
};

const PAGE_SIZE = 5;

export function StudentDashboardPage() {
  const { user } = useAuth();
  const { tr } = useI18n();
  const { verifications } = useStudentData();
  const { mySubmittedReports, campusAlerts } = usePlatformData();
  const { navigate } = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [page, setPage] = useState(1);

  // Compute summary metrics strictly from the student's live records
  const totalVerifications = verifications.length;
  const highRiskCount = verifications.filter(
    (v) => v.riskCategory === 'high' || v.riskCategory === 'critical'
  ).length;
  const pendingCount = verifications.filter(
    (v) => v.status === 'received' || v.status === 'analyzing'
  ).length;
  const scamReportsCount = mySubmittedReports.length;

  const filteredVerifications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return verifications.filter((item) => {
      if (q) {
        const match =
          item.title.toLowerCase().includes(q) ||
          tr(item.title).toLowerCase().includes(q) ||
          item.entityName.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (typeFilter !== 'all' && item.type !== typeFilter) {
        return false;
      }

      if (riskFilter !== 'all') {
        if (riskFilter === 'pending') {
          if (item.status !== 'received' && item.status !== 'analyzing') return false;
        } else if (riskFilter === 'failed') {
          if (item.status !== 'failed') return false;
        } else if (item.riskCategory !== riskFilter) {
          return false;
        }
      }

      return true;
    });
  }, [verifications, searchQuery, typeFilter, riskFilter, tr]);

  const totalPages = Math.max(1, Math.ceil(filteredVerifications.length / PAGE_SIZE));

  useEffect(() => {
    setPage(1);
  }, [searchQuery, typeFilter, riskFilter, verifications.length]);

  const paginatedRows = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredVerifications.slice(start, start + PAGE_SIZE);
  }, [filteredVerifications, page]);

  if (!user) return null;

  const quickActions = [
    {
      label: 'Verify an offer',
      detail: 'Offer letter, posting, or email',
      path: '/app/verify',
      icon: FileSearch,
    },
    {
      label: 'Check a recruiter',
      detail: 'Verified badge & domain lookup',
      path: '/app/verified-recruiters',
      icon: BadgeCheck,
    },
    {
      label: 'Check a loan app',
      detail: 'Permissions & RBI lender check',
      path: '/app/loan-app-check',
      icon: Smartphone,
    },
    {
      label: 'Report a scam',
      detail: 'Warn your campus anonymously',
      path: '/app/community-reports',
      icon: Flag,
    },
  ];

  const hasActiveFilters = Boolean(searchQuery.trim()) || typeFilter !== 'all' || riskFilter !== 'all';
  const startIdx = (page - 1) * PAGE_SIZE + 1;
  const endIdx = Math.min(page * PAGE_SIZE, filteredVerifications.length);

  return (
    <AppLayout
      title={tr('Good evening, {name}', { name: user.name })}
      description={tr('Stay informed. Verify before you trust.')}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: 'Student', to: '/app' },
        { label: 'Overview' },
      ]}
      showSearch
      searchPlaceholder={tr('Jump to student sections...')}
      actions={
        <Button
          variant="accent"
          size="md"
          onClick={() => navigate('/app/verify')}
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          {tr('Verify an opportunity')}
        </Button>
      }
    >
      <div className="space-y-6">
        {/* SUMMARY CARDS */}
        <section aria-label={tr('Verification summary')}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label={tr('Total verifications')}
              value={totalVerifications}
              helperText={tr(
                totalVerifications === 0
                  ? 'No submissions yet'
                  : 'Offers, postings, chats & apps'
              )}
              icon={<FileCheck2 className="h-4 w-4" />}
            />
            <StatCard
              label={tr('High-risk items detected')}
              value={highRiskCount}
              helperText={tr(
                highRiskCount === 0
                  ? 'No high-risk flags recorded'
                  : 'High or Critical risk verdicts'
              )}
              icon={<ShieldAlert className="h-4 w-4" />}
            />
            <StatCard
              label={tr('Pending verifications')}
              value={pendingCount}
              helperText={tr(pendingCount === 0 ? 'All checks completed' : 'Currently analyzing')}
              icon={<Clock className="h-4 w-4" />}
            />
            <StatCard
              label={tr('Scam reports submitted')}
              value={scamReportsCount}
              helperText={tr(
                scamReportsCount === 0
                  ? 'Help protect your campus'
                  : 'Submitted to moderation queue'
              )}
              icon={<Flag className="h-4 w-4" />}
            />
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section aria-label={tr('Quick actions')}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => navigate(action.path)}
                  className="group bg-white border border-[#E2E8F0] hover:border-[#356AE6]/50 rounded-lg p-4 text-left transition-colors duration-150 flex items-center justify-between gap-3 cursor-pointer shadow-[0_1px_2px_0_rgba(20,42,79,0.02)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-9 w-9 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] group-hover:bg-[#EFF6FF] group-hover:border-[#BFDBFE] text-[#142A4F] group-hover:text-[#356AE6] inline-flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#172033] group-hover:text-[#142A4F] truncate">
                        {tr(action.label)}
                      </p>
                      <p className="text-[12px] text-[#64748B] truncate mt-0.5">
                        {tr(action.detail)}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#94A3B8] group-hover:text-[#356AE6] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* RECENT ACTIVITY TABLE */}
        <section aria-label={tr('Recent activity')}>
          <Card>
            <CardHeader className="flex-col sm:flex-row sm:items-center">
              <div>
                <CardTitle>{tr('Recent Activity')}</CardTitle>
                <CardDescription>
                  {tr(
                    'Your latest internship, job offer, recruiter message, and lending-app checks.'
                  )}
                </CardDescription>
              </div>
              {verifications.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/app/history')}
                >
                  {tr('Full History')}
                </Button>
              )}
            </CardHeader>

            {/* Search & Filter Toolbar */}
            {verifications.length > 0 && (
              <div className="px-5 py-3.5 sm:px-6 border-b border-[#E2E8F0] bg-[#F8FAFC]/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="w-full md:w-72">
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={tr('Search submission, company, or ID...')}
                    leftAdornment={<Search className="h-4 w-4" />}
                    aria-label={tr('Search recent verifications')}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="w-full sm:w-44">
                    <Select
                      aria-label={tr('Filter by submission type')}
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                    >
                      <option value="all">{tr('All types')}</option>
                      <option value="offer_letter">{tr('Offer Letter')}</option>
                      <option value="job_posting">{tr('Job Posting')}</option>
                      <option value="recruiter_message">{tr('Recruiter Message')}</option>
                      <option value="loan_app">{tr('Loan / Finance App')}</option>
                    </Select>
                  </div>

                  <div className="w-full sm:w-44">
                    <Select
                      aria-label={tr('Filter by risk category')}
                      value={riskFilter}
                      onChange={(e) => setRiskFilter(e.target.value)}
                    >
                      <option value="all">{tr('All risk levels')}</option>
                      <option value="low">{tr('Low Risk')}</option>
                      <option value="medium">{tr('Medium Risk')}</option>
                      <option value="high">{tr('High Risk')}</option>
                      <option value="critical">{tr('Critical Risk')}</option>
                      <option value="unable_to_determine">{tr('Unable to Determine')}</option>
                      <option value="pending">{tr('Pending Analysis')}</option>
                      <option value="failed">{tr('Analysis Failed')}</option>
                    </Select>
                  </div>

                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSearchQuery('');
                        setTypeFilter('all');
                        setRiskFilter('all');
                      }}
                    >
                      {tr('Reset')}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* Empty State vs Data Rows */}
            {verifications.length === 0 ? (
              <EmptyState
                icon={<FileSearch className="h-5 w-5" />}
                title={tr('No verification activity yet')}
                description={tr(
                  'Upload an offer letter, paste a recruiter message, or check a lending app to generate your first explainable risk report.'
                )}
                action={
                  <Button
                    variant="accent"
                    size="sm"
                    onClick={() => navigate('/app/verify')}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    {tr('Verify an opportunity')}
                  </Button>
                }
              />
            ) : filteredVerifications.length === 0 ? (
              <EmptyState
                icon={<Search className="h-5 w-5" />}
                title={tr('No matching submissions')}
                description={tr(
                  'No verification records match your current search or filter selection.'
                )}
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setTypeFilter('all');
                      setRiskFilter('all');
                    }}
                  >
                    {tr('Clear filters')}
                  </Button>
                }
              />
            ) : (
              <>
                <TableContainer>
                  <TableHeader>
                    <tr>
                      <TableHead>{tr('Submission name')}</TableHead>
                      <TableHead>{tr('Submission type')}</TableHead>
                      <TableHead>{tr('Risk category')}</TableHead>
                      <TableHead>{tr('Submission date')}</TableHead>
                      <TableHead>{tr('Analysis status')}</TableHead>
                      <TableHead align="right">{tr('Report')}</TableHead>
                    </tr>
                  </TableHeader>
                  <TableBody>
                    {paginatedRows.map((item) => (
                      <TableRow
                        key={item.id}
                        onClick={() => navigate(`/app/report?id=${encodeURIComponent(item.id)}`)}
                      >
                        <TableCell>
                          <p className="font-medium text-[#172033] leading-snug">{tr(item.title)}</p>
                          <p className="text-[12px] text-[#64748B] mt-0.5">
                            <span className="font-mono-tabular">{item.id}</span> · {item.entityName}
                          </p>
                        </TableCell>
                        <TableCell className="text-[13px] text-[#64748B] whitespace-nowrap">
                          {tr(TYPE_LABELS[item.type])}
                        </TableCell>
                        <TableCell>
                          {item.riskCategory ? (
                            <StatusBadge status={item.riskCategory} />
                          ) : item.status === 'failed' ? (
                            <span className="text-[12px] text-[#DC2626] font-medium">
                              {tr('Not scored')}
                            </span>
                          ) : (
                            <span className="text-[12px] text-[#64748B]">{tr('Pending score')}</span>
                          )}
                        </TableCell>
                        <TableCell numeric className="text-[13px] text-[#64748B] whitespace-nowrap">
                          {item.submittedDate}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={item.status} />
                        </TableCell>
                        <TableCell align="right">
                          <Button
                            variant="outline"
                            size="sm"
                            leftIcon={<Eye className="h-3.5 w-3.5" />}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/app/report?id=${encodeURIComponent(item.id)}`);
                            }}
                          >
                            {tr('View report')}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </TableContainer>

                {/* Pagination Bar */}
                <div className="px-5 py-3.5 sm:px-6 border-t border-[#E2E8F0] bg-[#F8FAFC]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[12px] text-[#64748B] font-mono-tabular">
                    {tr('Showing {start}–{end} of {total} submissions', {
                      start: startIdx,
                      end: endIdx,
                      total: filteredVerifications.length,
                    })}
                  </p>

                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      leftIcon={<ChevronLeft className="h-3.5 w-3.5" />}
                    >
                      {tr('Previous')}
                    </Button>

                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const pageNum = idx + 1;
                      const active = pageNum === page;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setPage(pageNum)}
                          aria-current={active ? 'page' : undefined}
                          className={[
                            'h-9 min-w-[36px] px-2.5 rounded-md text-[13px] font-mono-tabular font-medium transition-colors cursor-pointer',
                            active
                              ? 'bg-[#142A4F] text-white'
                              : 'bg-white border border-[#E2E8F0] text-[#172033] hover:bg-[#F8FAFC]',
                          ].join(' ')}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      rightIcon={<ChevronRight className="h-3.5 w-3.5" />}
                    >
                      {tr('Next')}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </Card>
        </section>

        {/* RISK OVERVIEW & CAMPUS SAFETY */}
        <section
          aria-label={tr('Risk overview and campus safety')}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          <div className="lg:col-span-7">
            <RiskOverviewChart verifications={verifications} />
          </div>

          <div className="lg:col-span-5">
            <Card className="h-full flex flex-col">
              <CardHeader>
                <div>
                  <CardTitle>{tr('Campus Safety')}</CardTitle>
                  <CardDescription>{tr('Recent scam advisories for students.')}</CardDescription>
                </div>
                <Bell className="h-4 w-4 text-[#64748B] shrink-0 mt-1" aria-hidden="true" />
              </CardHeader>

              <div className="divide-y divide-[#E2E8F0] flex-1">
                {campusAlerts.slice(0, 3).map((alert) => (
                  <div key={alert.id} className="px-5 py-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#64748B]">
                      <span>
                        {tr(alert.category)} · {tr(alert.scope)}
                      </span>
                      <span className="whitespace-nowrap">{alert.date}</span>
                    </div>
                    <p className="text-[14px] font-semibold text-[#172033] leading-snug">
                      {tr(alert.title)}
                    </p>
                    <p className="text-[13px] text-[#64748B] leading-relaxed line-clamp-2">
                      {tr(alert.description)}
                    </p>
                    <div className="pt-1">
                      <StatusBadge status={alert.severity} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-5 py-3.5 border-t border-[#E2E8F0] bg-[#F8FAFC]/60 rounded-b-lg flex items-center justify-between">
                <span className="text-[12px] text-[#64748B]">
                  {tr('Helpline 1930 · cybercrime.gov.in')}
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/app/campus-alerts')}
                  className="text-[13px] font-medium text-[#356AE6] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{tr('View all')}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Card>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
