import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Globe,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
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
  FormField,
  Input,
  Select,
  Textarea,
} from '../../components/ui';
import { WorkflowStepper, type WorkflowStep } from '../../components/verification/WorkflowStepper';
import { FileDropzone } from '../../components/verification/FileDropzone';
import {
  ANALYSIS_STAGES,
  AnalysisProgressCard,
} from '../../components/verification/AnalysisProgressCard';
import { VerificationResultView } from '../../components/verification/VerificationResultView';
import { useAuth } from '../../context/AuthContext';
import {
  useStudentData,
  type StudentVerificationItem,
} from '../../context/StudentDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';
import {
  aiDetectionService,
  type FeeRequestResponse,
  type SimulationOutcomeOverride,
  type VerificationSubmissionInput,
} from '../../services/aiService';
import type { VerificationType } from '../../types/domain';
import {
  formatFileSize,
  isValidHttpUrl,
  isValidPackageName,
  type UploadedFileMetadata,
} from '../../utils/verificationValidation';

interface VerificationTypeOption {
  type: VerificationType;
  title: string;
  description: string;
  acceptedHint: string;
  icon: typeof FileText;
}

const VERIFICATION_TYPE_OPTIONS: VerificationTypeOption[] = [
  {
    type: 'offer_letter',
    title: 'Internship or job offer',
    description:
      'Check an offer letter PDF, image, or DOCX for upfront fee demands, domain anomalies, and missing corporate clauses.',
    acceptedHint: 'PDF, JPG, PNG, DOCX (max 10 MB)',
    icon: FileText,
  },
  {
    type: 'job_posting',
    title: 'Job or internship posting',
    description:
      'Screen a public job board URL or pasted role description for guaranteed-placement traps and unverified contacts.',
    acceptedHint: 'Posting URL or pasted text',
    icon: Globe,
  },
  {
    type: 'recruiter_message',
    title: 'Recruiter communication',
    description:
      'Evaluate suspicious recruiter emails, WhatsApp or Telegram messages, and chat screenshots for impersonation cues.',
    acceptedHint: 'Email/message text & screenshots',
    icon: Mail,
  },
  {
    type: 'loan_app',
    title: 'Loan or finance app',
    description:
      'Inspect a student lending or credit app before installing it using static package metadata and permission risk checks.',
    acceptedHint: 'App-store URL or package name',
    icon: Smartphone,
  },
];

const TYPE_META: Record<
  VerificationType,
  {
    shortLabel: string;
    titleLabel: string;
    titlePlaceholder: string;
    entityLabel: string;
    entityPlaceholder: string;
  }
> = {
  offer_letter: {
    shortLabel: 'Internship or job offer',
    titleLabel: 'Offer Title or Role',
    titlePlaceholder: 'e.g. Summer Backend Engineering Intern Offer',
    entityLabel: 'Company or Issuing Organization',
    entityPlaceholder: 'e.g. ApexGlobal Cloud Solutions',
  },
  job_posting: {
    shortLabel: 'Job or internship posting',
    titleLabel: 'Role or Posting Title',
    titlePlaceholder: 'e.g. Remote Data Analyst Internship',
    entityLabel: 'Company or Platform Name',
    entityPlaceholder: 'e.g. BrightPath Analytics Hub',
  },
  recruiter_message: {
    shortLabel: 'Recruiter communication',
    titleLabel: 'Message Subject or Summary',
    titlePlaceholder: 'e.g. Urgent Interview Confirmation on WhatsApp',
    entityLabel: 'Organization or Recruiter Name',
    entityPlaceholder: 'e.g. Kinetix Systems Pvt. Ltd.',
  },
  loan_app: {
    shortLabel: 'Loan or finance app',
    titleLabel: 'App Display Name',
    titlePlaceholder: 'e.g. QuickRupee Student Cash',
    entityLabel: 'Developer or NBFC Name',
    entityPlaceholder: 'e.g. QuickRupee FinServe (or Unknown)',
  },
};

const REQUESTED_ITEM_OPTIONS = [
  'Upfront registration or training fee',
  'Refundable security deposit',
  'Bank OTP or UPI PIN',
  'Aadhaar, PAN, or bank passbook copy',
];

const SAMPLE_FILLS: Record<
  VerificationType,
  {
    title: string;
    entityName: string;
    postingUrl?: string;
    senderDetails?: string;
    appStoreUrlOrPackage?: string;
    textContent: string;
    feeRequestResponse: FeeRequestResponse;
    requestedItems: string[];
  }
> = {
  offer_letter: {
    title: 'Software Engineering Intern Offer Letter',
    entityName: 'ApexGlobal Cloud Solutions',
    textContent:
      'Congratulations! You are selected for a remote Software Intern role (₹35,000/month). To confirm your laptop dispatch within 24 hours, transfer a refundable security deposit of ₹2,500 via UPI and reply to hr@apexglobal-careers-india.com.',
    feeRequestResponse: 'yes',
    requestedItems: ['Refundable security deposit'],
  },
  job_posting: {
    title: 'Remote Data Analyst Stipend Listing',
    entityName: 'BrightPath Analytics Hub',
    postingUrl: 'https://careers.brightpath-demo.example/intern-analyst',
    textContent:
      'Apply immediately for 100% guaranteed placement upon completing our ₹4,999 onboarding training module. Send resumes to hiring.brightpathanalytics@gmail.com or DM on Telegram for limited seats.',
    feeRequestResponse: 'yes',
    requestedItems: ['Upfront registration or training fee'],
  },
  recruiter_message: {
    title: 'Summer Backend Intern — Interview Invite',
    entityName: 'Kinetix Systems Pvt. Ltd.',
    senderDetails: 'campus.hiring@kinetixlabs.in',
    textContent:
      'Hello Aarav, following our campus pre-placement talk, your technical interview for the Summer Backend Intern role is scheduled on Tuesday at 11:00 AM IST via the official company portal. No payment or document upload is needed.',
    feeRequestResponse: 'no',
    requestedItems: [],
  },
  loan_app: {
    title: 'QuickRupee Instant Student Cash',
    entityName: 'QuickRupee Digital Credit',
    appStoreUrlOrPackage: 'com.quickrupee.fastcash.in',
    textContent:
      'Promises instant ₹15,000 approval in 5 minutes for college students. App requests access to full phone contacts, SMS inbox, call logs, and photo gallery before disclosing NBFC details.',
    feeRequestResponse: 'not_specified',
    requestedItems: [],
  },
};

interface VerifyWorkflowPageProps {
  initialType?: VerificationType;
  initialStep?: 1 | 2;
}

interface FieldErrors {
  title?: string;
  entityName?: string;
  file?: string;
  postingUrl?: string;
  textContent?: string;
  appStoreUrlOrPackage?: string;
  general?: string;
  consent?: string;
}

export function VerifyWorkflowPage({
  initialType,
  initialStep = 1,
}: VerifyWorkflowPageProps) {
  const { user } = useAuth();
  const { language, tr } = useI18n();
  const { saveAnalysisResult } = useStudentData();
  const { navigate } = useRouter();

  const [step, setStep] = useState<WorkflowStep>(initialType ? initialStep : 1);
  const [selectedType, setSelectedType] = useState<VerificationType | null>(initialType ?? null);

  // Step 2 inputs
  const [title, setTitle] = useState('');
  const [entityName, setEntityName] = useState('');
  const [postingUrl, setPostingUrl] = useState('');
  const [senderDetails, setSenderDetails] = useState('');
  const [textContent, setTextContent] = useState('');
  const [appStoreUrlOrPackage, setAppStoreUrlOrPackage] = useState('');
  const [uploadedFile, setUploadedFile] = useState<UploadedFileMetadata | null>(null);
  const [feeRequestResponse, setFeeRequestResponse] =
    useState<FeeRequestResponse>('not_specified');
  const [requestedItems, setRequestedItems] = useState<string[]>([]);
  const [simulationOutcome, setSimulationOutcome] =
    useState<SimulationOutcomeOverride>('auto');

  // Step 3 consent
  const [consentAccepted, setConsentAccepted] = useState(false);

  // Validation & execution state
  const [errors, setErrors] = useState<FieldErrors>({});
  const [analysisStageIdx, setAnalysisStageIdx] = useState(0);
  const [savedResult, setSavedResult] = useState<StudentVerificationItem | null>(null);
  const analysisRunIdRef = useRef(0);

  // Clean up any in-flight analysis timer on unmount
  useEffect(() => {
    return () => {
      analysisRunIdRef.current += 1;
    };
  }, []);

  if (!user) return null;

  const isLoanEntry = initialType === 'loan_app';
  const activeType: VerificationType = selectedType ?? 'offer_letter';
  const meta = TYPE_META[activeType];

  const resetFormFields = (keepType: boolean) => {
    setTitle('');
    setEntityName('');
    setPostingUrl('');
    setSenderDetails('');
    setTextContent('');
    setAppStoreUrlOrPackage('');
    setUploadedFile(null);
    setFeeRequestResponse('not_specified');
    setRequestedItems([]);
    setSimulationOutcome('auto');
    setConsentAccepted(false);
    setErrors({});
    setSavedResult(null);
    if (!keepType) {
      setSelectedType(null);
      setStep(1);
    }
  };

  const handleSelectType = (type: VerificationType) => {
    if (selectedType && selectedType !== type) {
      // Clear type-specific fields when switching categories
      setPostingUrl('');
      setSenderDetails('');
      setAppStoreUrlOrPackage('');
      setUploadedFile(null);
      setErrors({});
    }
    setSelectedType(type);
  };

  const handleLoadSample = () => {
    const sample = SAMPLE_FILLS[activeType];
    setTitle(sample.title);
    setEntityName(sample.entityName);
    setPostingUrl(sample.postingUrl ?? '');
    setSenderDetails(sample.senderDetails ?? '');
    setAppStoreUrlOrPackage(sample.appStoreUrlOrPackage ?? '');
    setTextContent(sample.textContent);
    setFeeRequestResponse(sample.feeRequestResponse);
    setRequestedItems(sample.requestedItems);
    setErrors({});
  };

  const toggleRequestedItem = (item: string) => {
    setRequestedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const validateStep2 = (): boolean => {
    const nextErrors: FieldErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Enter a short title to identify this verification.';
    }
    if (!entityName.trim()) {
      nextErrors.entityName = 'Enter the company, recruiter, or app name.';
    }

    if (activeType === 'offer_letter') {
      if (!uploadedFile && !textContent.trim()) {
        nextErrors.general =
          'Upload an offer letter file (PDF, JPG, PNG, or DOCX) or paste the offer text to continue.';
      }
    } else if (activeType === 'job_posting') {
      const hasUrl = Boolean(postingUrl.trim());
      const hasText = Boolean(textContent.trim());
      if (!hasUrl && !hasText) {
        nextErrors.general = 'Enter a job posting URL or paste the posting text to continue.';
      } else if (hasUrl && !isValidHttpUrl(postingUrl)) {
        nextErrors.postingUrl = 'Enter a valid URL starting with http:// or https://.';
      }
    } else if (activeType === 'recruiter_message') {
      if (!textContent.trim() && !uploadedFile) {
        nextErrors.general =
          'Paste the recruiter email/message text or upload a chat screenshot to continue.';
      }
    } else if (activeType === 'loan_app') {
      const raw = appStoreUrlOrPackage.trim();
      if (!raw) {
        nextErrors.appStoreUrlOrPackage =
          'Enter an App Store / Play Store URL or Android package name (e.g. com.example.app).';
      } else if (raw.toLowerCase().endsWith('.apk')) {
        nextErrors.appStoreUrlOrPackage =
          'Direct .apk downloads are not accepted or executed. Enter the official store URL or package ID.';
      } else if (!isValidHttpUrl(raw) && !isValidPackageName(raw)) {
        nextErrors.appStoreUrlOrPackage =
          'Enter a valid http(s) store URL or an Android package name (e.g. com.company.app).';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProceedToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;
    setStep(3);
  };

  const runAnalysisPipeline = async (overrideOutcome?: SimulationOutcomeOverride) => {
    if (!selectedType) return;
    const runId = analysisRunIdRef.current + 1;
    analysisRunIdRef.current = runId;

    const effectiveOutcome = overrideOutcome ?? simulationOutcome;

    setStep(4);
    setAnalysisStageIdx(0);

    const input: VerificationSubmissionInput = {
      type: selectedType,
      title: title.trim(),
      entityName: entityName.trim(),
      postingUrl: postingUrl.trim() || undefined,
      senderDetails: senderDetails.trim() || undefined,
      textContent: textContent.trim() || undefined,
      appStoreUrlOrPackage: appStoreUrlOrPackage.trim() || undefined,
      uploadedFile,
      feeRequestResponse,
      requestedItems: feeRequestResponse === 'yes' ? requestedItems : [],
      language,
      simulationOutcome: effectiveOutcome,
    };

    // Step through the 4 clear stages sequentially
    const stageDelays = [520, 580, 620, 520];
    for (let i = 0; i < ANALYSIS_STAGES.length; i += 1) {
      if (analysisRunIdRef.current !== runId) return;
      setAnalysisStageIdx(i);
      await new Promise((resolve) => window.setTimeout(resolve, stageDelays[i]));
    }

    if (analysisRunIdRef.current !== runId) return;

    const analysisResult = await aiDetectionService.analyzeSubmission(input, user.id);
    if (analysisRunIdRef.current !== runId) return;

    const saved = saveAnalysisResult(input, analysisResult);
    setSavedResult(saved);
    setStep(5);
  };

  const handleFinalSubmit = () => {
    if (!consentAccepted) {
      setErrors({
        consent:
          'You must confirm consent to process this submission before running the assessment.',
      });
      return;
    }
    setErrors({});
    void runAnalysisPipeline();
  };

  const handleRetryAnalysis = () => {
    // When retrying from a simulated failure, switch to standard auto analysis so retry succeeds cleanly
    const nextOverride: SimulationOutcomeOverride =
      simulationOutcome === 'simulated_failure' ? 'auto' : simulationOutcome;
    setSimulationOutcome(nextOverride);
    void runAnalysisPipeline(nextOverride);
  };

  const feeResponseLabel: Record<FeeRequestResponse, string> = {
    not_specified: 'Not specified',
    yes: 'Yes — payment, deposit, OTP, or personal documents requested',
    no: 'No — none requested',
  };

  return (
    <AppLayout
      title={tr(isLoanEntry ? 'Loan App Check' : 'Verify Opportunity')}
      description={tr(
        isLoanEntry
          ? 'Evaluate a lending or finance app using static metadata and permission screening before installing it.'
          : 'Follow the step-by-step workflow to screen an offer letter, job posting, recruiter message, or lending app.'
      )}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: 'Student', to: '/app' },
        { label: isLoanEntry ? 'Loan App Check' : 'Verify Opportunity' },
      ]}
      showSearch={false}
    >
      <div className="max-w-4xl space-y-6">
        {/* Stepper Header */}
        <Card padding="md">
          <WorkflowStepper
            currentStep={step}
            onStepClick={(target) => {
              if (target < step && step !== 4 && step !== 5) {
                setErrors({});
                setStep(target);
              }
            }}
          />
        </Card>

        {/* STEP 1: SELECT VERIFICATION TYPE */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Step 1 · Select Verification Type')}</CardTitle>
                <CardDescription>
                  {tr(
                    'Choose what you want InternShield to evaluate. Each type uses tailored input validation and indicator checks.'
                  )}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                role="radiogroup"
                aria-label={tr('Verification type')}
              >
                {VERIFICATION_TYPE_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = selectedType === option.type;

                  return (
                    <button
                      key={option.type}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectType(option.type)}
                      className={[
                        'text-left rounded-lg border p-5 transition-colors duration-150 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356AE6]',
                        isSelected
                          ? 'border-[#356AE6] bg-[#EFF6FF]/50 ring-1 ring-[#356AE6]'
                          : 'border-[#E2E8F0] bg-white hover:border-[#94A3B8] hover:bg-[#F8FAFC]/60',
                      ].join(' ')}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className={[
                              'h-10 w-10 rounded-lg border inline-flex items-center justify-center shrink-0 transition-colors',
                              isSelected
                                ? 'bg-[#142A4F] border-[#142A4F] text-white'
                                : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#142A4F]',
                            ].join(' ')}
                          >
                            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>

                          <span
                            className={[
                              'h-5 w-5 rounded-full border inline-flex items-center justify-center shrink-0 mt-0.5',
                              isSelected
                                ? 'bg-[#356AE6] border-[#356AE6] text-white'
                                : 'bg-white border-[#CBD5E1]',
                            ].join(' ')}
                            aria-hidden="true"
                          >
                            {isSelected && <Check className="h-3 w-3" />}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-[16px] font-semibold text-[#142A4F]">
                            {tr(option.title)}
                          </h3>
                          <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
                            {tr(option.description)}
                          </p>
                        </div>
                      </div>

                      <p className="text-[12px] font-medium text-[#475569] pt-2 border-t border-[#E2E8F0]/80">
                        {tr('Accepts:')} {tr(option.acceptedHint)}
                      </p>
                    </button>
                  );
                })}
              </div>

              {errors.general && (
                <p className="text-[13px] text-[#DC2626] flex items-center gap-1.5" role="alert">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tr(errors.general)}</span>
                </p>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
                <Button variant="outline" onClick={() => navigate('/app')}>
                  {tr('Cancel')}
                </Button>
                <Button
                  variant="accent"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => {
                    if (!selectedType) {
                      setErrors({ general: 'Select a verification type to continue.' });
                      return;
                    }
                    setErrors({});
                    setStep(2);
                  }}
                >
                  {tr('Continue')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* STEP 2: ENTER INFORMATION */}
        {step === 2 && selectedType && (
          <Card>
            <CardHeader className="flex-col sm:flex-row sm:items-center">
              <div>
                <CardTitle>{tr('Step 2 · Enter Information')}</CardTitle>
                <CardDescription>
                  {tr('Selected type:')}{' '}
                  <strong className="text-[#172033]">{tr(meta.shortLabel)}</strong>
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Sparkles className="h-3.5 w-3.5" />}
                onClick={handleLoadSample}
              >
                {tr('Load sample data')}
              </Button>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleProceedToReview} className="space-y-5" noValidate>
                {errors.general && (
                  <div
                    className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C] flex items-start gap-2"
                    role="alert"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{tr(errors.general)}</span>
                  </div>
                )}

                {/* Core Identification Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    id="vw-title"
                    label={tr(meta.titleLabel)}
                    required
                    error={errors.title ? tr(errors.title) : undefined}
                  >
                    <Input
                      id="vw-title"
                      value={title}
                      onChange={(e) => {
                        setTitle(e.target.value);
                        if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
                      }}
                      placeholder={tr(meta.titlePlaceholder)}
                      hasError={Boolean(errors.title)}
                    />
                  </FormField>

                  <FormField
                    id="vw-entity"
                    label={tr(meta.entityLabel)}
                    required
                    error={errors.entityName ? tr(errors.entityName) : undefined}
                  >
                    <Input
                      id="vw-entity"
                      value={entityName}
                      onChange={(e) => {
                        setEntityName(e.target.value);
                        if (errors.entityName)
                          setErrors((prev) => ({ ...prev, entityName: undefined }));
                      }}
                      placeholder={tr(meta.entityPlaceholder)}
                      hasError={Boolean(errors.entityName)}
                    />
                  </FormField>
                </div>

                {/* Type-Specific Inputs: OFFER LETTER */}
                {activeType === 'offer_letter' && (
                  <>
                    <FormField
                      id="vw-offer-file"
                      label={tr('Upload Offer Letter Document')}
                      helperText={tr(
                        'Accepted formats: PDF, JPG, PNG, or DOCX up to 10 MB. Files are inspected statically and never executed.'
                      )}
                    >
                      <FileDropzone
                        id="vw-offer-file"
                        mode="offer_document"
                        file={uploadedFile}
                        onFileChange={(fileMeta) => {
                          setUploadedFile(fileMeta);
                          if (errors.general || errors.file) {
                            setErrors((prev) => ({
                              ...prev,
                              general: undefined,
                              file: undefined,
                            }));
                          }
                        }}
                        error={errors.file}
                      />
                    </FormField>

                    <FormField
                      id="vw-offer-notes"
                      label={tr('Key Offer Clauses or Email Text (Optional if file uploaded)')}
                      helperText={tr(
                        'Paste stipend terms, joining instructions, sender email, or fee clauses for deeper text screening.'
                      )}
                    >
                      <Textarea
                        id="vw-offer-notes"
                        value={textContent}
                        onChange={(e) => {
                          setTextContent(e.target.value);
                          if (errors.general) setErrors((prev) => ({ ...prev, general: undefined }));
                        }}
                        placeholder={tr('Paste key text from the offer letter or accompanying email...')}
                      />
                    </FormField>
                  </>
                )}

                {/* Type-Specific Inputs: JOB POSTING */}
                {activeType === 'job_posting' && (
                  <>
                    <FormField
                      id="vw-posting-url"
                      label={tr('Job or Internship Posting URL')}
                      helperText={tr(
                        'Paste a public listing link (http:// or https://), or leave blank if pasting text below.'
                      )}
                      error={errors.postingUrl ? tr(errors.postingUrl) : undefined}
                    >
                      <Input
                        id="vw-posting-url"
                        type="url"
                        value={postingUrl}
                        onChange={(e) => {
                          setPostingUrl(e.target.value);
                          if (errors.postingUrl || errors.general) {
                            setErrors((prev) => ({
                              ...prev,
                              postingUrl: undefined,
                              general: undefined,
                            }));
                          }
                        }}
                        placeholder="https://example.com/careers/software-intern"
                        hasError={Boolean(errors.postingUrl)}
                      />
                    </FormField>

                    <FormField
                      id="vw-posting-text"
                      label={tr('Pasted Job Posting Text')}
                      helperText={tr(
                        'Include role description, stipend/salary, contact email, and any application fee notes.'
                      )}
                    >
                      <Textarea
                        id="vw-posting-text"
                        value={textContent}
                        onChange={(e) => {
                          setTextContent(e.target.value);
                          if (errors.general) setErrors((prev) => ({ ...prev, general: undefined }));
                        }}
                        placeholder={tr('Paste the full job or internship posting text here...')}
                      />
                    </FormField>
                  </>
                )}

                {/* Type-Specific Inputs: RECRUITER COMMUNICATION */}
                {activeType === 'recruiter_message' && (
                  <>
                    <FormField
                      id="vw-sender"
                      label={tr('Sender Email Address, Phone, or Handle (Optional)')}
                      helperText={tr('Example: hr@company.com, WhatsApp number, or Telegram handle.')}
                    >
                      <Input
                        id="vw-sender"
                        value={senderDetails}
                        onChange={(e) => setSenderDetails(e.target.value)}
                        placeholder={tr('e.g. hiring.manager@company-careers.in')}
                      />
                    </FormField>

                    <FormField
                      id="vw-msg-text"
                      label={tr('Email or Message Text')}
                      helperText={tr(
                        'Paste the full recruiter email, WhatsApp message, or Telegram chat.'
                      )}
                    >
                      <Textarea
                        id="vw-msg-text"
                        value={textContent}
                        onChange={(e) => {
                          setTextContent(e.target.value);
                          if (errors.general) setErrors((prev) => ({ ...prev, general: undefined }));
                        }}
                        placeholder={tr('Paste the recruiter communication text here...')}
                      />
                    </FormField>

                    <FormField
                      id="vw-chat-screenshot"
                      label={tr('Upload Chat or Email Screenshot (Optional)')}
                      helperText={tr('JPG, PNG, or WEBP up to 10 MB.')}
                    >
                      <FileDropzone
                        id="vw-chat-screenshot"
                        mode="chat_screenshot"
                        file={uploadedFile}
                        onFileChange={(fileMeta) => {
                          setUploadedFile(fileMeta);
                          if (errors.general || errors.file) {
                            setErrors((prev) => ({
                              ...prev,
                              general: undefined,
                              file: undefined,
                            }));
                          }
                        }}
                        error={errors.file}
                      />
                    </FormField>
                  </>
                )}

                {/* Type-Specific Inputs: LOAN OR FINANCE APP */}
                {activeType === 'loan_app' && (
                  <>
                    <FormField
                      id="vw-loan-pkg"
                      label={tr('App Store URL or Android Package Name')}
                      required
                      helperText={tr(
                        'Enter a Play Store / App Store link or Android package ID (e.g. com.company.loanapp). APK files are never executed.'
                      )}
                      error={
                        errors.appStoreUrlOrPackage ? tr(errors.appStoreUrlOrPackage) : undefined
                      }
                    >
                      <Input
                        id="vw-loan-pkg"
                        value={appStoreUrlOrPackage}
                        onChange={(e) => {
                          setAppStoreUrlOrPackage(e.target.value);
                          if (errors.appStoreUrlOrPackage) {
                            setErrors((prev) => ({ ...prev, appStoreUrlOrPackage: undefined }));
                          }
                        }}
                        placeholder={tr(
                          'e.g. https://play.google.com/store/apps/details?id=com.example.loan or com.example.loan'
                        )}
                        hasError={Boolean(errors.appStoreUrlOrPackage)}
                      />
                    </FormField>

                    <FormField
                      id="vw-loan-notes"
                      label={tr('Requested Permissions, Interest Terms, or Messages (Optional)')}
                      helperText={tr(
                        'Note whether the app requests contacts, gallery, SMS, or call-log permissions, or lacks an RBI NBFC disclosure.'
                      )}
                    >
                      <Textarea
                        id="vw-loan-notes"
                        value={textContent}
                        onChange={(e) => setTextContent(e.target.value)}
                        placeholder={tr(
                          'Describe any permissions requested, hidden fees, or recovery messages...'
                        )}
                      />
                    </FormField>
                  </>
                )}

                {/* Optional Fee / Deposit / OTP / Personal Documents Question */}
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/80 p-4 space-y-3.5">
                  <div>
                    <p className="text-[14px] font-semibold text-[#172033]">
                      {tr(
                        'Has the recruiter requested an upfront payment, security deposit, OTP or personal documents?'
                      )}{' '}
                      <span className="text-[12px] font-normal text-[#64748B]">
                        ({tr('Optional')})
                      </span>
                    </p>
                    <p className="text-[12px] text-[#64748B] mt-0.5">
                      {tr('Used directly as a high-confidence fraud indicator during risk scoring.')}
                    </p>
                  </div>

                  <div
                    className="flex flex-wrap gap-2"
                    role="radiogroup"
                    aria-label={tr('Payment or document request status')}
                  >
                    {(
                      [
                        { value: 'not_specified', label: 'Not specified' },
                        { value: 'yes', label: 'Yes' },
                        { value: 'no', label: 'No' },
                      ] as const
                    ).map((opt) => {
                      const active = feeRequestResponse === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setFeeRequestResponse(opt.value);
                            if (opt.value !== 'yes') setRequestedItems([]);
                          }}
                          className={[
                            'px-3.5 py-2 rounded-md text-[13px] font-medium border transition-colors cursor-pointer',
                            active
                              ? 'bg-[#142A4F] border-[#142A4F] text-white'
                              : 'bg-white border-[#CBD5E1] text-[#172033] hover:bg-[#F1F5F9]',
                          ].join(' ')}
                        >
                          {tr(opt.label)}
                        </button>
                      );
                    })}
                  </div>

                  {feeRequestResponse === 'yes' && (
                    <div className="pt-2 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {REQUESTED_ITEM_OPTIONS.map((item) => (
                        <Checkbox
                          key={item}
                          id={`req-${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                          checked={requestedItems.includes(item)}
                          onChange={() => toggleRequestedItem(item)}
                          label={tr(item)}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Prototype Outcome Test Control (clearly labeled for evaluation of all 3 states) */}
                <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-semibold text-[#142A4F]">
                      {tr('Prototype Simulation Outcome')}
                    </p>
                    <p className="text-[12px] text-[#64748B]">
                      {tr(
                        'Leave on Standard to score your input, or test insufficient-information and failure handling.'
                      )}
                    </p>
                  </div>
                  <div className="w-full sm:w-64 shrink-0">
                    <Select
                      aria-label={tr('Prototype simulation outcome')}
                      value={simulationOutcome}
                      onChange={(e) =>
                        setSimulationOutcome(e.target.value as SimulationOutcomeOverride)
                      }
                    >
                      <option value="auto">{tr('Standard simulated analysis')}</option>
                      <option value="insufficient_info">
                        {tr('Test: Insufficient information')}
                      </option>
                      <option value="simulated_failure">{tr('Test: Simulated failure')}</option>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
                  <Button
                    variant="outline"
                    leftIcon={<ArrowLeft className="h-4 w-4" />}
                    onClick={() => {
                      setErrors({});
                      setStep(1);
                    }}
                  >
                    {tr('Back')}
                  </Button>
                  <Button
                    type="submit"
                    variant="accent"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    {tr('Review Submission')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* STEP 3: REVIEW */}
        {step === 3 && selectedType && (
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{tr('Step 3 · Review & Confirm')}</CardTitle>
                <CardDescription>
                  {tr(
                    'Verify your details and confirm consent before submitting for prototype analysis.'
                  )}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Summary Grid */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/70 p-5">
                <div>
                  <dt className="text-[12px] font-medium text-[#64748B]">
                    {tr('Verification Type')}
                  </dt>
                  <dd className="text-[14px] font-semibold text-[#172033] mt-0.5">
                    {tr(meta.shortLabel)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-[#64748B]">
                    {tr(meta.titleLabel)}
                  </dt>
                  <dd className="text-[14px] font-semibold text-[#172033] mt-0.5">{title}</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-[#64748B]">
                    {tr(meta.entityLabel)}
                  </dt>
                  <dd className="text-[14px] text-[#172033] mt-0.5">{entityName}</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-[#64748B]">
                    {tr('Upfront payment / OTP / documents')}
                  </dt>
                  <dd className="text-[14px] text-[#172033] mt-0.5">
                    {tr(feeResponseLabel[feeRequestResponse])}
                    {feeRequestResponse === 'yes' && requestedItems.length > 0 && (
                      <span className="block text-[12px] text-[#64748B] mt-0.5">
                        {tr('Items:')} {requestedItems.map((it) => tr(it)).join(', ')}
                      </span>
                    )}
                  </dd>
                </div>

                {uploadedFile && (
                  <div className="sm:col-span-2 pt-3 border-t border-[#E2E8F0]">
                    <dt className="text-[12px] font-medium text-[#64748B]">
                      {tr('Attached File')}
                    </dt>
                    <dd className="text-[14px] text-[#172033] mt-0.5 flex flex-wrap items-center gap-2">
                      <span className="font-medium">{uploadedFile.name}</span>
                      <span className="font-mono-tabular text-[12px] text-[#64748B]">
                        ({formatFileSize(uploadedFile.sizeBytes)})
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12px] text-[#047857]">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {tr('Static metadata only — never executed')}
                      </span>
                    </dd>
                  </div>
                )}

                {postingUrl.trim() && (
                  <div className="sm:col-span-2 pt-3 border-t border-[#E2E8F0]">
                    <dt className="text-[12px] font-medium text-[#64748B]">{tr('Posting URL')}</dt>
                    <dd className="font-mono text-[13px] text-[#142A4F] mt-0.5 break-all">
                      {postingUrl}
                    </dd>
                  </div>
                )}

                {senderDetails.trim() && (
                  <div className="sm:col-span-2 pt-3 border-t border-[#E2E8F0]">
                    <dt className="text-[12px] font-medium text-[#64748B]">
                      {tr('Sender Details')}
                    </dt>
                    <dd className="font-mono text-[13px] text-[#142A4F] mt-0.5">
                      {senderDetails}
                    </dd>
                  </div>
                )}

                {appStoreUrlOrPackage.trim() && (
                  <div className="sm:col-span-2 pt-3 border-t border-[#E2E8F0]">
                    <dt className="text-[12px] font-medium text-[#64748B]">
                      {tr('App Store URL / Package ID')}
                    </dt>
                    <dd className="font-mono text-[13px] text-[#142A4F] mt-0.5 break-all">
                      {appStoreUrlOrPackage}
                    </dd>
                  </div>
                )}

                {textContent.trim() && (
                  <div className="sm:col-span-2 pt-3 border-t border-[#E2E8F0]">
                    <dt className="text-[12px] font-medium text-[#64748B]">
                      {tr('Submitted Text')}
                    </dt>
                    <dd className="text-[13px] text-[#172033] mt-1 bg-white border border-[#E2E8F0] rounded-md p-3 whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
                      {textContent}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Consent Notice */}
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 space-y-3">
                <p className="text-[13px] font-semibold text-[#142A4F]">
                  {tr('Privacy & Prototype Consent Notice (DPDP Act 2023)')}
                </p>
                <p className="text-[12px] text-[#64748B] leading-relaxed">
                  {tr(
                    'Your submission stays private to your Student account and is not shared with your Placement Cell unless you explicitly choose to share the generated report. In this prototype, analysis is simulated locally and does not perform live external WHOIS, MCA registry, or app-store API lookups. Results are advisory only and do not constitute legal advice.'
                  )}
                </p>

                <Checkbox
                  id="vw-consent"
                  checked={consentAccepted}
                  onChange={(e) => {
                    setConsentAccepted(e.target.checked);
                    if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                  }}
                  label={tr(
                    'I consent to process this submission for simulated fraud risk assessment'
                  )}
                  description={tr(
                    'I understand the output is advisory and that uploaded files are inspected statically.'
                  )}
                />

                {errors.consent && (
                  <p className="text-[12px] text-[#DC2626] flex items-center gap-1.5" role="alert">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{tr(errors.consent)}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
                <Button
                  variant="outline"
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  onClick={() => {
                    setErrors({});
                    setStep(2);
                  }}
                >
                  {tr('Edit Details')}
                </Button>
                <Button
                  variant="accent"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={handleFinalSubmit}
                >
                  {tr('Submit for Verification')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* STEP 4: ANALYSIS */}
        {step === 4 && (
          <AnalysisProgressCard
            activeStageIndex={analysisStageIdx}
            submissionTitle={title || tr(meta.shortLabel)}
          />
        )}

        {/* STEP 5: RESULTS */}
        {step === 5 && savedResult && (
          <VerificationResultView
            item={savedResult}
            onOpenFullReport={(id) => navigate(`/app/report?id=${encodeURIComponent(id)}`)}
            onStartNew={() => resetFormFields(false)}
            onEditInputs={() => {
              setErrors({});
              setStep(2);
            }}
            onRetryAnalysis={handleRetryAnalysis}
            onBackToDashboard={() => navigate('/app')}
          />
        )}
      </div>
    </AppLayout>
  );
}
