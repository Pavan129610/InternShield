import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, FileText, Info, Scale } from 'lucide-react';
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
  Select,
  StatusBadge,
  Textarea,
} from '../../components/ui';
import { FileDropzone } from '../../components/verification/FileDropzone';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import {
  formatFileSize,
  type UploadedFileMetadata,
} from '../../utils/verificationValidation';

export function RecruiterAppealsPage() {
  const { user } = useAuth();
  const { searchParams } = useRouter();
  const { companies, appeals, submitWatchlistAppeal } = usePlatformData();
  const { tr } = useI18n();

  const flaggedCompanies = useMemo(
    () => companies.filter((c) => c.verificationStatus === 'flagged'),
    [companies]
  );

  const preselectedId = searchParams.get('company') ?? '';
  const initialCompany =
    flaggedCompanies.find((c) => c.id === preselectedId) ?? flaggedCompanies[0];

  const [selectedCompanyId, setSelectedCompanyId] = useState(initialCompany?.id ?? 'other');
  const [organizationName, setOrganizationName] = useState(
    initialCompany?.name ?? user?.organization ?? ''
  );
  const [officialDomain, setOfficialDomain] = useState(initialCompany?.domain ?? '');
  const [contactEmail, setContactEmail] = useState(user?.email ?? '');
  const [reason, setReason] = useState('Impersonation by unauthorized look-alike domain');
  const [correctiveDetails, setCorrectiveDetails] = useState('');
  const [supportingDoc, setSupportingDoc] = useState<UploadedFileMetadata | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedAppealId, setSubmittedAppealId] = useState<string | null>(null);

  if (!user) return null;

  const handleSelectCompany = (id: string) => {
    setSelectedCompanyId(id);
    const found = flaggedCompanies.find((c) => c.id === id);
    if (found) {
      setOrganizationName(found.name);
      setOfficialDomain(found.domain);
    } else {
      setOrganizationName(user.organization ?? '');
      setOfficialDomain('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!organizationName.trim()) nextErrors.organizationName = 'Enter the organization name.';
    if (!officialDomain.trim()) {
      nextErrors.officialDomain = 'Enter the domain or listing identifier being appealed.';
    }
    if (!contactEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      nextErrors.contactEmail = 'Enter a valid official contact email address.';
    }
    if (!correctiveDetails.trim() || correctiveDetails.trim().length < 20) {
      nextErrors.correctiveDetails =
        'Provide a clear explanation (at least 20 characters) detailing your supporting evidence.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const created = submitWatchlistAppeal({
      companyId: selectedCompanyId !== 'other' ? selectedCompanyId : undefined,
      organizationName,
      officialDomain,
      contactEmail,
      reason,
      correctiveDetails,
      supportingDocument: supportingDoc,
    });

    setSubmittedAppealId(created.id);
    setCorrectiveDetails('');
    setSupportingDoc(null);
  };

  return (
    <AppLayout
      title={tr('Watchlist Appeals')}
      description={tr('Submit supporting evidence to appeal a watchlist flag or clarify look-alike domain impersonation (FR-CMP-05).')}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Recruiter'), to: '/app' },
        { label: tr('Appeals') },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Fair-Process Appeal Review:')}</strong>{' '}
            {tr('Submitting an appeal creates an auditable review case for InternShield Administrators. Watchlist entries are never modified until supporting corporate and domain proof is reviewed.')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Appeal Form */}
          <Card className="lg:col-span-7">
            <CardHeader>
              <div>
                <CardTitle>{tr('Submit Watchlist Appeal')}</CardTitle>
                <CardDescription>
                  {tr('Explain why the flag is inaccurate or provide documentation proving impersonation by an unauthorized party.')}
                </CardDescription>
              </div>
              <Scale className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              {submittedAppealId && (
                <div
                  role="status"
                  className="mb-5 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-[13px] text-[#047857] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">
                      {tr('Appeal {id} logged for review', { id: submittedAppealId })}
                    </p>
                    <p className="text-[12px] mt-0.5">
                      {tr('An administrator will review your explanation and supporting documentation and record a decision in the audit log.')}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <FormField id="apl-target" label={tr('Flagged Watchlist Entry (Demo)')}>
                  <Select
                    id="apl-target"
                    value={selectedCompanyId}
                    onChange={(e) => handleSelectCompany(e.target.value)}
                  >
                    {flaggedCompanies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.domain})
                      </option>
                    ))}
                    <option value="other">{tr('Other organization or domain')}</option>
                  </Select>
                </FormField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    id="apl-org"
                    label={tr('Organization Name')}
                    required
                    error={errors.organizationName ? tr(errors.organizationName) : undefined}
                  >
                    <Input
                      id="apl-org"
                      value={organizationName}
                      onChange={(e) => {
                        setOrganizationName(e.target.value);
                        if (errors.organizationName)
                          setErrors((p) => ({ ...p, organizationName: '' }));
                      }}
                      hasError={Boolean(errors.organizationName)}
                    />
                  </FormField>

                  <FormField
                    id="apl-domain"
                    label={tr('Disputed Domain or Identifier')}
                    required
                    error={errors.officialDomain ? tr(errors.officialDomain) : undefined}
                  >
                    <Input
                      id="apl-domain"
                      value={officialDomain}
                      onChange={(e) => {
                        setOfficialDomain(e.target.value);
                        if (errors.officialDomain)
                          setErrors((p) => ({ ...p, officialDomain: '' }));
                      }}
                      placeholder="e.g. careers-example.com"
                      hasError={Boolean(errors.officialDomain)}
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    id="apl-email"
                    label={tr('Authorized Contact Email')}
                    required
                    error={errors.contactEmail ? tr(errors.contactEmail) : undefined}
                  >
                    <Input
                      id="apl-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => {
                        setContactEmail(e.target.value);
                        if (errors.contactEmail) setErrors((p) => ({ ...p, contactEmail: '' }));
                      }}
                      hasError={Boolean(errors.contactEmail)}
                    />
                  </FormField>

                  <FormField id="apl-reason" label={tr('Appeal Basis')}>
                    <Select
                      id="apl-reason"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    >
                      <option value="Impersonation by unauthorized look-alike domain">
                        {tr('Impersonation by unauthorized look-alike domain')}
                      </option>
                      <option value="Inaccurate community report attribution">
                        {tr('Inaccurate community report attribution')}
                      </option>
                      <option value="Updated corporate registration & DNS records">
                        {tr('Updated corporate registration & DNS records')}
                      </option>
                      <option value="Other clarification">{tr('Other clarification')}</option>
                    </Select>
                  </FormField>
                </div>

                <FormField
                  id="apl-details"
                  label={tr('Explanation & Supporting Context')}
                  required
                  error={errors.correctiveDetails ? tr(errors.correctiveDetails) : undefined}
                >
                  <Textarea
                    id="apl-details"
                    value={correctiveDetails}
                    onChange={(e) => {
                      setCorrectiveDetails(e.target.value);
                      if (errors.correctiveDetails)
                        setErrors((p) => ({ ...p, correctiveDetails: '' }));
                    }}
                    placeholder={tr('Provide clear factual details, official domain records, or corrective actions taken...')}
                  />
                </FormField>

                <FormField
                  id="apl-doc"
                  label={tr('Supporting Documentation (Optional)')}
                  helperText={tr('Upload DNS ownership proof, corporate letterhead clarification, or trademark notice (PDF, JPG, PNG, DOCX, max 10 MB).')}
                >
                  <FileDropzone
                    id="apl-doc"
                    mode="offer_document"
                    file={supportingDoc}
                    onFileChange={setSupportingDoc}
                  />
                </FormField>

                <div className="pt-2 flex items-center justify-end">
                  <Button type="submit" variant="primary">
                    {tr('Submit Watchlist Appeal')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Submitted Appeals Tracker */}
          <Card className="lg:col-span-5">
            <CardHeader>
              <div>
                <CardTitle>{tr('Submitted Appeals')}</CardTitle>
                <CardDescription>
                  {tr('Live status of demonstration appeals awaiting administrator decision.')}
                </CardDescription>
              </div>
              <Clock className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
            </CardHeader>
            <div className="divide-y divide-[#E2E8F0]">
              {appeals.map((appeal) => (
                <div key={appeal.id} className="p-4 sm:p-5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono-tabular text-[11px] text-[#64748B]">
                        {appeal.id} · {tr(appeal.submittedDate)}
                      </p>
                      <p className="text-[14px] font-semibold text-[#142A4F] mt-0.5">
                        {appeal.organizationName}
                      </p>
                    </div>
                    <StatusBadge status="pending" label={tr(appeal.status)} />
                  </div>

                  <p className="text-[12px] font-medium text-[#172033]">{tr(appeal.reason)}</p>
                  <p className="text-[12px] text-[#64748B] leading-relaxed">
                    {tr(appeal.correctiveDetails)}
                  </p>
                  {appeal.supportingDocumentName && (
                    <p className="text-[12px] text-[#475569] inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                      <span>{appeal.supportingDocumentName}</span>
                      {appeal.supportingDocumentSizeBytes && (
                        <span className="font-mono-tabular text-[#64748B]">
                          ({formatFileSize(appeal.supportingDocumentSizeBytes)})
                        </span>
                      )}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
