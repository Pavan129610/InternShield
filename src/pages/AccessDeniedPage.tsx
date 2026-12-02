import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Button, Card, EmptyState } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../router/RouterContext';
import { getAllowedRolesForAppRoute } from '../services/authorizationService';
import { ROLE_METADATA } from '../services/authService';
import { useI18n } from '../i18n/I18nContext';

interface AccessDeniedPageProps {
  attemptedPath: string;
}

export function AccessDeniedPage({ attemptedPath }: AccessDeniedPageProps) {
  const { user, signOut } = useAuth();
  const { navigate } = useRouter();
  const { tr } = useI18n();

  if (!user) return null;

  const allowedRoles = getAllowedRolesForAppRoute(attemptedPath);
  const allowedLabels = allowedRoles.map((r) => tr(ROLE_METADATA[r].label)).join(', ');

  return (
    <AppLayout
      title={tr('Access Restricted')}
      description={tr('Role-based access control prevented access to this section.')}
      breadcrumbs={[
        { label: 'InternShield', to: '/' },
        { label: tr(ROLE_METADATA[user.role].label), to: '/app' },
        { label: tr('Access Restricted') },
      ]}
      showSearch={false}
    >
      <Card>
        <EmptyState
          icon={<ShieldAlert className="h-5 w-5 text-[#B91C1C]" />}
          title={tr('You do not have permission to view this page')}
          description={tr(
            'Signed in as {role}. The route "{path}" is restricted to: {allowed}.',
            {
              role: tr(ROLE_METADATA[user.role].label),
              path: attemptedPath,
              allowed: allowedLabels || tr('authorized roles only'),
            }
          )}
          action={
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <Button
                variant="primary"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => navigate('/app')}
              >
                {tr('Return to {role} Overview', {
                  role: tr(ROLE_METADATA[user.role].shortLabel),
                })}
              </Button>
              <Button
                variant="outline"
                onClick={async () => {
                  await signOut();
                  navigate('/sign-in', { replace: true });
                }}
              >
                {tr('Sign Out & Switch Account')}
              </Button>
            </div>
          }
        />
      </Card>
    </AppLayout>
  );
}
