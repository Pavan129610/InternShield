import React, { useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  MapPin,
  Plus,
  Trash2,
} from 'lucide-react';
import { AppLayout } from '../../components/layout/AppLayout';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmationDialog,
  EmptyState,
  FormField,
  Input,
  Select,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { usePlatformData, type CompanyOpening } from '../../context/PlatformDataContext';
import { useI18n } from '../../i18n/I18nContext';
import { useRouter } from '../../router/RouterContext';

export function RecruiterPublishedOpeningsPage() {
  const { user } = useAuth();
  const { getRecruiterCompany, publishRecruiterOpening, deleteRecruiterOpening } =
    usePlatformData();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  const [title, setTitle] = useState('');
  const [type, setType] = useState<CompanyOpening['type']>('Internship');
  const [location, setLocation] = useState('');
  const [stipend, setStipend] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [publishedMeta, setPublishedMeta] = useState<{ title: string; id: string } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<CompanyOpening | null>(null);

  if (!user) return null;

  const company = getRecruiterCompany(user);
  const isVerified = company.verificationStatus === 'verified';

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPublishedMeta(null);

    if (!title.trim() || !location.trim() || !stipend.trim()) {
      setError('Please enter a role title, location, and stipend or compensation range.');
      return;
    }

    const created = publishRecruiterOpening(company.id, {
      title: title.trim(),
      type,
      location: location.trim(),
      stipend: stipend.trim(),
    });
    setTitle('');
    setLocation('');
    setStipend('');
    setPublishedMeta({ title: created.title, id: created.id });
  };

  return (
    <AppLayout
      title={tr('Published Openings')}
      description={tr('Publish and manage demonstration internship and early-career job openings.')}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr('Recruiter Portal'), to: '/app' },
        { label: tr('Published Openings') },
      ]}
      showSearch={false}
    >
      <div className="space-y-6">
        {/* Badge Honesty Notice */}
        {!isVerified && (
          <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#92400E]">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="font-semibold">{tr('Unverified Organization Status:')}</strong>{' '}
                {tr('You can draft demonstration openings, but they will be labeled')}{' '}
                <strong>{tr('Unverified Listing')}</strong>{' '}
                {tr('without a Verified Recruiter badge until administrator verification is approved.')}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="shrink-0"
              onClick={() => navigate('/app/verification-application')}
            >
              {tr('Verify Organization')}
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Publish Opening Form */}
          <Card className="lg:col-span-5">
            <CardHeader>
              <div>
                <CardTitle>{tr('Publish Demonstration Opening')}</CardTitle>
                <CardDescription>
                  {tr('Zero-fee internship or graduate role listing for {name}.', {
                    name: company.name,
                  })}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePublish} className="space-y-4">
                {publishedMeta && (
                  <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 flex items-center gap-2 text-[12px] text-[#065F46]">
                    <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
                    <span>
                      {tr('Demonstration opening "{title}" published ({id}).', {
                        title: publishedMeta.title,
                        id: publishedMeta.id,
                      })}
                    </span>
                  </div>
                )}
                {error && (
                  <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[12px] text-[#B91C1C]">
                    {tr(error)}
                  </div>
                )}

                <FormField label={tr('Role Title')} id="opn-title" required>
                  <Input
                    id="opn-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={tr('e.g., Security Engineering Summer Intern')}
                  />
                </FormField>

                <FormField label={tr('Opportunity Type')} id="opn-type" required>
                  <Select
                    id="opn-type"
                    value={type}
                    onChange={(e) => setType(e.target.value as CompanyOpening['type'])}
                  >
                    <option value="Internship">{tr('Internship')}</option>
                    <option value="Entry-Level Full-Time">{tr('Entry-Level Full-Time')}</option>
                  </Select>
                </FormField>

                <FormField label={tr('Location & Mode')} id="opn-location" required>
                  <Input
                    id="opn-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={tr('e.g., Bengaluru / Hybrid')}
                  />
                </FormField>

                <FormField
                  label={tr('Stipend / Compensation')}
                  id="opn-stipend"
                  required
                  helperText={tr('InternShield prohibits listings that require upfront candidate fees.')}
                >
                  <Input
                    id="opn-stipend"
                    value={stipend}
                    onChange={(e) => setStipend(e.target.value)}
                    placeholder={tr('e.g., ₹25,000 / month or ₹7.0 LPA')}
                  />
                </FormField>

                <Button
                  type="submit"
                  variant="accent"
                  fullWidth
                  leftIcon={<Plus className="h-4 w-4" />}
                >
                  {tr('Publish Demo Opening')}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Active Openings List */}
          <Card className="lg:col-span-7">
            <CardHeader>
              <div>
                <CardTitle>
                  {tr('Active Demonstration Openings ({count})', { count: company.openings.length })}
                </CardTitle>
                <CardDescription>
                  {tr('Displayed on your organization profile in the InternShield directory.')}
                </CardDescription>
              </div>
              <StatusBadge
                status={company.verificationStatus}
                label={tr(isVerified ? 'Verified Recruiter' : 'No Verified Badge')}
              />
            </CardHeader>
            <CardContent>
              {company.openings.length === 0 ? (
                <EmptyState
                  icon={<Briefcase className="h-5 w-5" />}
                  title={tr('No openings published')}
                  description={tr('Use the form on the left to publish a demonstration internship or graduate role.')}
                />
              ) : (
                <div className="space-y-3">
                  {company.openings.map((opening) => (
                    <div
                      key={opening.id}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-tabular text-[11px] font-semibold text-[#64748B]">
                            {opening.id}
                          </span>
                          <p className="text-[14px] font-semibold text-[#142A4F]">
                            {tr(opening.title)}
                          </p>
                          {isVerified ? (
                            <StatusBadge status="verified" label={tr('Verified Recruiter (Demo)')} />
                          ) : (
                            <StatusBadge status="unverified" label={tr('Unverified Listing')} />
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#64748B]">
                          <span>{tr(opening.type)}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            {tr(opening.location)}
                          </span>
                          <span className="font-mono-tabular font-semibold text-[#142A4F]">
                            {tr(opening.stipend)}
                          </span>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        leftIcon={<Trash2 className="h-3.5 w-3.5 text-[#DC2626]" />}
                        onClick={() => setPendingDelete(opening)}
                      >
                        {tr('Remove')}
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <ConfirmationDialog
          open={Boolean(pendingDelete)}
          onClose={() => setPendingDelete(null)}
          onConfirm={() => {
            if (pendingDelete) {
              deleteRecruiterOpening(company.id, pendingDelete.id);
              setPendingDelete(null);
            }
          }}
          title={tr('Remove demonstration opening?')}
          description={tr('This removes "{title}" from your public organization profile.', {
            title: pendingDelete ? tr(pendingDelete.title) : '',
          })}
          confirmLabel={tr('Remove Opening')}
          variant="danger"
        />
      </div>
    </AppLayout>
  );
}
