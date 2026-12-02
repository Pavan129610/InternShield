import React, { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Globe,
  MapPin,
  Save,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  FormField,
  Input,
  StatusBadge,
  Textarea,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';

export function RecruiterCompanyProfilePage() {
  const { user } = useAuth();
  const { getRecruiterCompany, updateRecruiterCompanyProfile } = usePlatformData();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  const company = user ? getRecruiterCompany(user) : null;

  const [name, setName] = useState(company?.name ?? '');
  const [industry, setIndustry] = useState(company?.industry ?? '');
  const [cin, setCin] = useState(company?.cin === 'Not Submitted' ? '' : (company?.cin ?? ''));
  const [headquarters, setHeadquarters] = useState(company?.headquarters ?? '');
  const [website, setWebsite] = useState(company?.website ?? '');
  const [domain, setDomain] = useState(company?.domain ?? '');
  const [summary, setSummary] = useState(company?.summary ?? '');
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!user || !company) return null;

  const isVerified = company.verificationStatus === 'verified';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedNotice(false);

    if (!name.trim() || !industry.trim() || !domain.trim() || !summary.trim()) {
      setError('Organization name, industry, official email domain, and overview are required.');
      return;
    }

    updateRecruiterCompanyProfile(company.id, {
      name,
      industry,
      cin,
      headquarters: headquarters || 'Not specified',
      website: website || `https://${domain.trim()}`,
      domain,
      summary,
    });
    setSavedNotice(true);
  };

  return (
    <AppLayout
      title={tr('Company Profile')}
      description={tr('Maintain accurate organization details displayed to students and Placement Cells.')}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Recruiter Portal'), to: '/app' },
        { label: tr('Company Profile') },
      ]}
      showSearch={false}
      actions={
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(`/app/company/${encodeURIComponent(company.id)}`)}
        >
          {tr('Preview Public Profile')}
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editable Profile Form */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>{tr('Organization Details')}</CardTitle>
              <CardDescription>
                {tr('Updating profile details does not automatically grant or renew Verified Recruiter status.')}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              {savedNotice && (
                <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#065F46]">
                  <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
                  <span>{tr('Company profile changes saved to your demonstration directory record.')}</span>
                </div>
              )}

              {error && (
                <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                  {tr(error)}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label={tr('Organization Name')} id="org-name" required>
                  <Input
                    id="org-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={tr('e.g., Kinetix Systems Pvt. Ltd.')}
                  />
                </FormField>

                <FormField label={tr('Industry')} id="org-industry" required>
                  <Input
                    id="org-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder={tr('e.g., Cloud & Enterprise Software')}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label={tr('Corporate Email Domain')}
                  id="org-domain"
                  required
                  helperText={tr('Official domain used for recruiter emails (no free webmail).')}
                >
                  <Input
                    id="org-domain"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="company.in"
                  />
                </FormField>

                <FormField label={tr('Official Website URL')} id="org-website">
                  <Input
                    id="org-website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://company.example"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label={tr('CIN / Corporate Registration')} id="org-cin">
                  <Input
                    id="org-cin"
                    value={cin}
                    onChange={(e) => setCin(e.target.value)}
                    placeholder="e.g., U72900GJ2019PTC108421"
                  />
                </FormField>

                <FormField label={tr('Headquarters Location')} id="org-hq">
                  <Input
                    id="org-hq"
                    value={headquarters}
                    onChange={(e) => setHeadquarters(e.target.value)}
                    placeholder={tr('City, State')}
                  />
                </FormField>
              </div>

              <FormField
                label={tr('Organization Overview')}
                id="org-summary"
                required
                helperText={tr('Describe your campus hiring process and zero-fee hiring commitment.')}
              >
                <Textarea
                  id="org-summary"
                  rows={4}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder={tr('Provide a clear summary for students and Placement Cells...')}
                />
              </FormField>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <Button
                  type="submit"
                  variant="primary"
                  leftIcon={<Save className="h-4 w-4" />}
                >
                  {tr('Save Profile Changes')}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Live Directory Card Preview */}
        <div className="lg:col-span-5 space-y-4">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Live Directory Card Preview')}</CardTitle>
                <CardDescription>
                  {tr('How students and Placement Cells see your organization status.')}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={[
                        'h-11 w-11 rounded-lg border font-display text-[15px] font-bold inline-flex items-center justify-center shrink-0',
                        isVerified
                          ? 'bg-[#142A4F] border-[#142A4F] text-white'
                          : 'bg-white border-[#CBD5E1] text-[#142A4F]',
                      ].join(' ')}
                    >
                      {company.monogram}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[15px] font-semibold text-[#142A4F] truncate">
                        {name || company.name}
                      </p>
                      <p className="text-[12px] text-[#64748B] truncate">
                        {tr(industry || company.industry)}
                      </p>
                    </div>
                  </div>
                  <StatusBadge
                    status={company.verificationStatus}
                    label={isVerified ? tr('Verified Recruiter') : undefined}
                  />
                </div>

                <p className="text-[12px] text-[#475569] leading-relaxed">
                  {tr(summary || company.summary)}
                </p>

                <div className="flex flex-wrap gap-3 text-[12px] text-[#64748B] pt-1">
                  <span className="inline-flex items-center gap-1 font-mono text-[#142A4F]">
                    <Globe className="h-3.5 w-3.5 text-[#356AE6]" aria-hidden="true" />
                    {domain || company.domain}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    {tr(headquarters || company.headquarters)}
                  </span>
                </div>
              </div>

              {!isVerified ? (
                <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-3.5 flex items-start gap-2.5 text-[12px] text-[#92400E]">
                  <AlertTriangle className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-2">
                    <p className="leading-relaxed">
                      <strong className="font-semibold">{tr('No Verified Badge Displayed:')}</strong>{' '}
                      {tr('Unverified organizations never display a Verified Recruiter badge. Submit corporate registration proof for administrator approval.')}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate('/app/verification-application')}
                    >
                      {tr('Submit Verification Documents')}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
                  <Building2 className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <strong className="font-semibold">{tr('Verified Demonstration Record:')}</strong>{' '}
                    {tr('Your organization holds an active demonstration Verified Recruiter status valid through {date}.', {
                      date: tr(company.verifiedUntil ?? 'Dec 2026'),
                    })}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
