import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  Info,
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
  type ApplicationStatus,
} from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import {
  formatFileSize,
  isValidHttpUrl,
  type UploadedFileMetadata,
} from '../../utils/verificationValidation';

const FREE_EMAIL_DOMAINS = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];

function mapApplicationBadge(
  status: ApplicationStatus,
  tr: (en: string, vars?: Record<string, string | number>) => string
) {
  if (status === 'Approved') return <StatusBadge status="verified" label={tr('Approved')} />;
  if (status === 'Additional Proof Requested') {
    return <StatusBadge status="medium" label={tr('Additional Proof Requested')} />;
  }
  return <StatusBadge status="pending" label={tr(status)} />;
}

export function RecruiterVerificationApplicationPage() {
  const { user } = useAuth();
  const { applications, submitRecruiterApplication } = usePlatformData();
  const { tr } = useI18n();

  const [companyName, setCompanyName] = useState(user?.organization ?? '');
  const [industry, setIndustry] = useState('Cloud & Enterprise Software');
  const [cinOrRegistration, setCinOrRegistration] = useState('');
  const [headquarters, setHeadquarters] = useState('');
  const [officialWebsite, setOfficialWebsite] = useState('');
  const [workEmail, setWorkEmail] = useState(user?.email ?? '');
  const [supportingDoc, setSupportingDoc] = useState<UploadedFileMetadata | null>(null);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedAppId, setSubmittedAppId] = useState<string | null>(null);

  if (!user) return null;

  const emailDomain = workEmail.trim().split('@')[1]?.toLowerCase() ?? '';
  const isFreeMail = FREE_EMAIL_DOMAINS.includes(emailDomain);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!companyName.trim()) nextErrors.companyName = 'Enter the registered organization name.';
    if (!cinOrRegistration.trim()) {
      nextErrors.cinOrRegistration = 'Enter a CIN, LLPIN, or official business registration ID.';
    }
    if (!headquarters.trim()) nextErrors.headquarters = 'Enter the headquarters city and state.';
    if (!officialWebsite.trim() || !isValidHttpUrl(officialWebsite)) {
      nextErrors.officialWebsite = 'Enter a valid official website starting with https:// or http://.';
    }
    if (!workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      nextErrors.workEmail = 'Enter a valid corporate work email address.';
    } else if (isFreeMail) {
      nextErrors.workEmail =
        'Use an official company domain email rather than a free personal email address.';
    }
    if (!supportingDoc) {
      nextErrors.supportingDoc =
        'Upload corporate registration or incorporation proof (PDF, JPG, PNG, or DOCX, max 10 MB).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !supportingDoc) return;

    const created = submitRecruiterApplication({
      companyName,
      industry,
      cinOrRegistration,
      headquarters,
      officialWebsite,
      workEmail,
      supportingDocument: supportingDoc,
      notes,
    });

    setSubmittedAppId(created.id);
    setCinOrRegistration('');
    setHeadquarters('');
    setOfficialWebsite('');
    setSupportingDoc(null);
    setNotes('');
  };

  return (
    <AppLayout
      title={tr('Verification Application')}
      description={tr('Submit corporate registration details and official domain proof to earn the InternShield Verified Recruiter badge.')}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Recruiter'), to: '/app' },
        { label: tr('Verification Application') },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#1E3A8A]">
          <Info className="h-4 w-4 text-[#356AE6] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">{tr('Prototype Verification Workflow:')}</strong>{' '}
            {tr('Applications submitted here enter a')} <strong>{tr('Pending / Under Review')}</strong>{' '}
            {tr('demonstration status and are never automatically marked as officially verified without administrator approval.')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Application Form */}
          <Card className="lg:col-span-7">
            <CardHeader>
              <div>
                <CardTitle>{tr('Submit Organization Verification')}</CardTitle>
                <CardDescription>
                  {tr('Provide corporate registration metadata, official website, corporate work email, and supporting proof (FR-CMP-01).')}
                </CardDescription>
              </div>
              <ShieldCheck className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              {submittedAppId && (
                <div
                  role="status"
                  className="mb-5 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-[13px] text-[#047857] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">
                      {tr('Application {id} submitted for review', { id: submittedAppId })}
                    </p>
                    <p className="text-[12px] mt-0.5">
                      {tr('Your organization has been listed as Pending Review in the demonstration directory until administrator verification completes.')}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    id="rva-company"
                    label={tr('Organization Legal Name')}
                    required
                    error={errors.companyName ? tr(errors.companyName) : undefined}
                  >
                    <Input
                      id="rva-company"
                      value={companyName}
                      onChange={(e) => {
                        setCompanyName(e.target.value);
                        if (errors.companyName) setErrors((p) => ({ ...p, companyName: '' }));
                      }}
                      placeholder={tr('e.g. NovaGrid Robotics India Pvt. Ltd.')}
                      hasError={Boolean(errors.companyName)}
                    />
                  </FormField>

                  <FormField id="rva-industry" label={tr('Industry Sector')} required>
                    <Select
                      id="rva-industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                    >
                      <option value="Cloud & Enterprise Software">{tr('Cloud & Enterprise Software')}</option>
                      <option value="Financial Technology">{tr('Financial Technology')}</option>
                      <option value="Robotics & Industrial Automation">{tr('Robotics & Industrial Automation')}</option>
                      <option value="HealthTech & Life Sciences">{tr('HealthTech & Life Sciences')}</option>
                      <option value="Data & Analytics">{tr('Data & Analytics')}</option>
                      <option value="Manufacturing & Core Engineering">{tr('Manufacturing & Core Engineering')}</option>
                    </Select>
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    id="rva-cin"
                    label={tr('CIN / Corporate Registration ID')}
                    required
                    error={errors.cinOrRegistration ? tr(errors.cinOrRegistration) : undefined}
                  >
                    <Input
                      id="rva-cin"
                      value={cinOrRegistration}
                      onChange={(e) => {
                        setCinOrRegistration(e.target.value);
                        if (errors.cinOrRegistration)
                          setErrors((p) => ({ ...p, cinOrRegistration: '' }));
                      }}
                      placeholder="e.g. U72900KA2021PTC152088"
                      hasError={Boolean(errors.cinOrRegistration)}
                    />
                  </FormField>

                  <FormField
                    id="rva-hq"
                    label={tr('Headquarters Location')}
                    required
                    error={errors.headquarters ? tr(errors.headquarters) : undefined}
                  >
                    <Input
                      id="rva-hq"
                      value={headquarters}
                      onChange={(e) => {
                        setHeadquarters(e.target.value);
                        if (errors.headquarters) setErrors((p) => ({ ...p, headquarters: '' }));
                      }}
                      placeholder={tr('e.g. Bengaluru, Karnataka')}
                      hasError={Boolean(errors.headquarters)}
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    id="rva-website"
                    label={tr('Official Website')}
                    required
                    error={errors.officialWebsite ? tr(errors.officialWebsite) : undefined}
                  >
                    <Input
                      id="rva-website"
                      type="url"
                      value={officialWebsite}
                      onChange={(e) => {
                        setOfficialWebsite(e.target.value);
                        if (errors.officialWebsite)
                          setErrors((p) => ({ ...p, officialWebsite: '' }));
                      }}
                      placeholder="https://company.example"
                      hasError={Boolean(errors.officialWebsite)}
                    />
                  </FormField>

                  <FormField
                    id="rva-email"
                    label={tr('Official Work Email')}
                    required
                    helperText={tr('Must match your organization’s corporate domain.')}
                    error={errors.workEmail ? tr(errors.workEmail) : undefined}
                  >
                    <Input
                      id="rva-email"
                      type="email"
                      value={workEmail}
                      onChange={(e) => {
                        setWorkEmail(e.target.value);
                        if (errors.workEmail) setErrors((p) => ({ ...p, workEmail: '' }));
                      }}
                      placeholder="hr@company.example"
                      hasError={Boolean(errors.workEmail)}
                    />
                  </FormField>
                </div>

                <FormField
                  id="rva-doc"
                  label={tr('Supporting Corporate Proof')}
                  required
                  helperText={tr('Upload Certificate of Incorporation, GST certificate, or signed domain authorization letter.')}
                >
                  <FileDropzone
                    id="rva-doc"
                    mode="offer_document"
                    file={supportingDoc}
                    onFileChange={(meta) => {
                      setSupportingDoc(meta);
                      if (errors.supportingDoc) setErrors((p) => ({ ...p, supportingDoc: '' }));
                    }}
                    error={errors.supportingDoc}
                  />
                </FormField>

                <FormField id="rva-notes" label={tr('Additional Notes for Reviewer (Optional)')}>
                  <Textarea
                    id="rva-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={tr('Mention upcoming campus hiring seasons or authorized hiring domains...')}
                    className="min-h-[84px]"
                  />
                </FormField>

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <Button type="submit" variant="primary">
                    {tr('Submit Verification Application')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Submission Status Tracker */}
          <div className="lg:col-span-5 space-y-5">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{tr('Submission Status')}</CardTitle>
                  <CardDescription>
                    {tr('Track active and past recruiter verification applications.')}
                  </CardDescription>
                </div>
                <Clock className="h-4 w-4 text-[#64748B] mt-1 shrink-0" aria-hidden="true" />
              </CardHeader>
              <div className="divide-y divide-[#E2E8F0]">
                {applications.map((app) => (
                  <div key={app.id} className="p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono-tabular text-[11px] text-[#64748B]">
                          {app.id} · {tr('Submitted {date}', { date: tr(app.submittedDate) })}
                        </p>
                        <p className="text-[14px] font-semibold text-[#142A4F] mt-0.5">
                          {app.companyName}
                        </p>
                      </div>
                      {mapApplicationBadge(app.status, tr)}
                    </div>

                    <div className="text-[12px] text-[#64748B] space-y-1">
                      <p className="font-mono text-[#475569]">{app.cinOrRegistration}</p>
                      <p>
                        {app.workEmail} · {app.officialWebsite}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-[#172033]">
                        <FileText className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                        <span className="truncate">{app.supportingDocumentName}</span>
                        {app.supportingDocumentSizeBytes && (
                          <span className="font-mono-tabular text-[#64748B]">
                            ({formatFileSize(app.supportingDocumentSizeBytes)})
                          </span>
                        )}
                      </p>
                    </div>

                    {app.reviewerNote && (
                      <p className="text-[12px] text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md px-3 py-2">
                        <strong>{tr('Reviewer note:')}</strong> {tr(app.reviewerNote)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="md">
              <div className="flex items-start gap-2.5 text-[12px] text-[#64748B]">
                <AlertCircle className="h-4 w-4 text-[#142A4F] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  {tr('Verified Recruiter badges are valid for 12 months and require renewal plus zero confirmed upfront-fee violations (FR-CMP-02).')}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
