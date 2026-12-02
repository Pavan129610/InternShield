import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe,
  Info,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  EmptyState,
  Input,
  Select,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import { ROLE_METADATA } from '../../services/authService';
import type { CompanyVerificationStatus } from '../../types/domain';

export function RecruiterDirectoryPage() {
  const { user } = useAuth();
  const { companies, campusVettingDecisions, setCampusVettingDecision } = usePlatformData();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | CompanyVerificationStatus>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('all');

  const industries = useMemo(() => {
    const unique = Array.from(new Set(companies.map((c) => c.industry))).sort();
    return unique;
  }, [companies]);

  const statusCounts = useMemo(
    () => ({
      verified: companies.filter((c) => c.verificationStatus === 'verified').length,
      pending: companies.filter((c) => c.verificationStatus === 'pending').length,
      unverified: companies.filter((c) => c.verificationStatus === 'unverified').length,
      flagged: companies.filter((c) => c.verificationStatus === 'flagged').length,
    }),
    [companies]
  );

  const filteredCompanies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return companies.filter((c) => {
      if (statusFilter !== 'all' && c.verificationStatus !== statusFilter) return false;
      if (industryFilter !== 'all' && c.industry !== industryFilter) return false;
      if (q) {
        const match =
          c.name.toLowerCase().includes(q) ||
          c.industry.toLowerCase().includes(q) ||
          c.domain.toLowerCase().includes(q) ||
          c.cin.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [companies, searchQuery, statusFilter, industryFilter]);

  if (!user) return null;

  const isPlacementOfficer = user.role === 'placement_officer';
  const roleMeta = ROLE_METADATA[user.role];
  const hasFilters =
    Boolean(searchQuery.trim()) || statusFilter !== 'all' || industryFilter !== 'all';

  return (
    <AppLayout
      title={tr(isPlacementOfficer ? 'Recruiter Verification Directory' : 'Verified Recruiter Directory')}
      description={
        isPlacementOfficer
          ? tr('Inspect recruiter verification status, domain evidence, and watchlist flags before approving campus drives.')
          : tr('Search demonstration employers to check verification status, domain records, and available verification evidence.')
      }
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr(roleMeta.label), to: '/app' },
        { label: tr(isPlacementOfficer ? 'Recruiter Verification' : 'Verified Recruiters') },
      ]}
      showSearch={false}
      actions={
        user.role === 'student' ? (
          <Button
            variant="accent"
            size="sm"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/app/verify')}
          >
            {tr('Verify an Offer')}
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-6">
        {/* Transparent Demo Data Notice */}
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Demonstration Recruiter Registry:')}</strong>{' '}
            {tr('All organizations listed below are fictional demonstration records. InternShield never displays a real company as officially verified without completed documentary verification.')}
          </p>
        </div>

        {/* Status Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {(
            [
              { key: 'verified', filterHint: 'Filter by verified', count: statusCounts.verified },
              { key: 'pending', filterHint: 'Filter by pending review', count: statusCounts.pending },
              { key: 'unverified', filterHint: 'Filter by unverified', count: statusCounts.unverified },
              { key: 'flagged', filterHint: 'Filter by flagged', count: statusCounts.flagged },
            ] as const
          ).map((tile) => {
            const active = statusFilter === tile.key;
            return (
              <button
                key={tile.key}
                type="button"
                onClick={() => setStatusFilter(active ? 'all' : tile.key)}
                className={[
                  'rounded-lg border p-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]',
                  active
                    ? 'border-[#356AE6] bg-[#EFF6FF]/60 ring-1 ring-[#356AE6]'
                    : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge status={tile.key} />
                  <span className="font-mono-tabular text-[22px] font-bold text-[#142A4F]">
                    {tile.count}
                  </span>
                </div>
                <p className="text-[12px] text-[#64748B] mt-2">
                  {active ? tr('Showing filtered status') : tr(tile.filterHint)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Toolbar */}
        <Card>
          <div className="p-4 sm:p-5 border-b border-[#E2E8F0] bg-[#F8FAFC]/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="w-full md:w-80">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr('Search company name, domain, CIN, or industry...')}
                leftAdornment={<Search className="h-4 w-4" />}
                aria-label={tr('Search recruiter directory')}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="w-full sm:w-44">
                <Select
                  aria-label={tr('Filter by verification status')}
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as 'all' | CompanyVerificationStatus)
                  }
                >
                  <option value="all">{tr('All statuses')}</option>
                  <option value="verified">{tr('Verified')}</option>
                  <option value="pending">{tr('Pending')}</option>
                  <option value="unverified">{tr('Unverified')}</option>
                  <option value="flagged">{tr('Flagged')}</option>
                </Select>
              </div>

              <div className="w-full sm:w-52">
                <Select
                  aria-label={tr('Filter by industry')}
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                >
                  <option value="all">{tr('All industries')}</option>
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>
                      {tr(ind)}
                    </option>
                  ))}
                </Select>
              </div>

              {hasFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                    setIndustryFilter('all');
                  }}
                >
                  {tr('Reset')}
                </Button>
              )}
            </div>
          </div>

          <CardContent className="p-4 sm:p-5">
            {filteredCompanies.length === 0 ? (
              <EmptyState
                icon={<Building2 className="h-5 w-5" />}
                title={tr('No matching organizations')}
                description={tr('Try adjusting your search keywords, verification status, or industry filter.')}
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setStatusFilter('all');
                      setIndustryFilter('all');
                    }}
                  >
                    {tr('Clear filters')}
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCompanies.map((company) => {
                  const verifiedEvidenceCount = company.verificationEvidence.filter(
                    (e) => e.status === 'verified'
                  ).length;

                  return (
                    <article
                      key={company.id}
                      className="rounded-lg border border-[#E2E8F0] bg-white hover:border-[#356AE6]/50 transition-colors p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={[
                                'h-11 w-11 rounded-lg border font-display text-[15px] font-bold inline-flex items-center justify-center shrink-0',
                                company.verificationStatus === 'flagged'
                                  ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                                  : company.verificationStatus === 'verified'
                                    ? 'bg-[#142A4F] border-[#142A4F] text-white'
                                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#142A4F]',
                              ].join(' ')}
                              aria-hidden="true"
                            >
                              {company.monogram}
                            </span>

                            <div className="min-w-0">
                              <h2 className="font-display text-[16px] font-semibold text-[#142A4F] leading-snug truncate">
                                {company.name}
                              </h2>
                              <p className="text-[12px] text-[#64748B] mt-0.5 truncate">
                                {tr(company.industry)}
                              </p>
                            </div>
                          </div>

                          <StatusBadge status={company.verificationStatus} />
                        </div>

                        <p className="text-[13px] text-[#475569] leading-relaxed line-clamp-2">
                          {tr(company.summary)}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#64748B]">
                          <span className="inline-flex items-center gap-1 font-mono text-[#142A4F]">
                            <Globe className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                            {company.domain}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            {company.verificationStatus === 'flagged' ? (
                              <ShieldAlert
                                className="h-3.5 w-3.5 text-[#DC2626]"
                                aria-hidden="true"
                              />
                            ) : (
                              <CheckCircle2
                                className="h-3.5 w-3.5 text-[#059669]"
                                aria-hidden="true"
                              />
                            )}
                            {tr('{verified} of {total} checks verified', {
                              verified: verifiedEvidenceCount,
                              total: company.verificationEvidence.length,
                            })}
                          </span>
                        </div>
                      </div>

                      {isPlacementOfficer && (
                        <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                              {tr('Campus Drive Vetting')}
                            </p>
                            <p className="text-[12px] font-medium text-[#142A4F] truncate">
                              {tr(campusVettingDecisions[company.id]?.status ?? 'Pending Review')}
                            </p>
                          </div>
                          <div className="w-full sm:w-48 shrink-0">
                            <Select
                              aria-label={tr('Campus vetting status for {name}', { name: company.name })}
                              value={campusVettingDecisions[company.id]?.status ?? 'Pending Review'}
                              onChange={(e) =>
                                setCampusVettingDecision(
                                  company.id,
                                  e.target.value as
                                    | 'Approved for Campus Drive'
                                    | 'Pending Review'
                                    | 'Declined'
                                )
                              }
                            >
                              <option value="Pending Review">{tr('Pending Review')}</option>
                              <option value="Approved for Campus Drive">
                                {tr('Approved for Campus Drive')}
                              </option>
                              <option value="Declined">{tr('Declined')}</option>
                            </Select>
                          </div>
                        </div>
                      )}

                      <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                        <span className="text-[11px] font-mono-tabular text-[#64748B]">
                          {tr('Demo Record · Updated {date}', { date: tr(company.lastCheckedAt) })}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                          onClick={() => navigate(`/app/company/${encodeURIComponent(company.id)}`)}
                        >
                          {tr('Company Profile')}
                        </Button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
