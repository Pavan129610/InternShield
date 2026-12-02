import { useEffect } from 'react';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { StudentDataProvider } from './context/StudentDataContext';
import { PlatformDataProvider } from './context/PlatformDataContext';
import { RouterProvider, useRouter } from './router/RouterContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingState } from './components/ui';
import { LandingPage } from './pages/LandingPage';
import { SignInPage } from './pages/SignInPage';
import { StudentRegisterPage } from './pages/StudentRegisterPage';
import { RecruiterRegisterPage } from './pages/RecruiterRegisterPage';
import { PasswordRecoveryPage } from './pages/PasswordRecoveryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AccessDeniedPage } from './pages/AccessDeniedPage';
import { StudentDashboardPage } from './pages/app/StudentDashboardPage';
import { StudentReportDetailPage } from './pages/app/StudentReportDetailPage';
import { VerifyWorkflowPage } from './pages/app/VerifyWorkflowPage';
import { RecruiterDirectoryPage } from './pages/app/RecruiterDirectoryPage';
import { CompanyProfilePage } from './pages/app/CompanyProfilePage';
import { RecruiterDashboardPage } from './pages/app/RecruiterDashboardPage';
import { RecruiterCompanyProfilePage } from './pages/app/RecruiterCompanyProfilePage';
import { RecruiterPublishedOpeningsPage } from './pages/app/RecruiterPublishedOpeningsPage';
import { RecruiterVerificationApplicationPage } from './pages/app/RecruiterVerificationApplicationPage';
import { RecruiterAppealsPage } from './pages/app/RecruiterAppealsPage';
import { CommunityReportsPage } from './pages/app/CommunityReportsPage';
import { CommunityReportDetailPage } from './pages/app/CommunityReportDetailPage';
import { CampusAlertsPage } from './pages/app/CampusAlertsPage';
import { PlacementDashboardPage } from './pages/app/PlacementDashboardPage';
import { PlacementCampusInsightsPage } from './pages/app/PlacementCampusInsightsPage';
import { PlacementAdvisoriesPage } from './pages/app/PlacementAdvisoriesPage';
import { PlacementSharedCasesPage } from './pages/app/PlacementSharedCasesPage';
import { AdminDashboardPage } from './pages/app/AdminDashboardPage';
import { AdminUserManagementPage } from './pages/app/AdminUserManagementPage';
import { AdminRecruiterApprovalsPage } from './pages/app/AdminRecruiterApprovalsPage';
import { AdminReportModerationPage } from './pages/app/AdminReportModerationPage';
import { AdminWatchlistPage } from './pages/app/AdminWatchlistPage';
import { AdminAiGovernancePage } from './pages/app/AdminAiGovernancePage';
import { AdminAuditLogsPage } from './pages/app/AdminAuditLogsPage';
import { AdminDataRetentionPage } from './pages/app/AdminDataRetentionPage';
import { WorkspaceModulePage } from './pages/app/WorkspaceModulePage';
import { DesignSystemPage } from './pages/app/DesignSystemPage';
import { findNavItemForRole } from './config/navigation';
import {
  canAccessAppRoute,
  isKnownProtectedAppRoute,
  normalizePath,
} from './services/authorizationService';

function AppRoutes() {
  const { pathname, navigate } = useRouter();
  const { user, isAuthenticated, isAuthLoading } = useAuth();
  const { tr } = useI18n();

  const normalizedPath = normalizePath(pathname);
  const isAppRoute = normalizedPath === '/app' || normalizedPath.startsWith('/app/');

  useEffect(() => {
    if (!isAuthLoading && isAppRoute && !isAuthenticated) {
      navigate(`/sign-in?redirect=${encodeURIComponent(normalizedPath)}`, { replace: true });
    }
  }, [isAuthLoading, isAppRoute, isAuthenticated, normalizedPath, navigate]);

  useEffect(() => {
    if (normalizedPath === '/demo-accounts') {
      navigate('/sign-in', { replace: true });
    }
  }, [normalizedPath, navigate]);

  // Public & Authentication routes
  if (normalizedPath === '/') {
    return <LandingPage />;
  }

  if (normalizedPath === '/sign-in' || normalizedPath === '/demo-accounts') {
    return <SignInPage />;
  }

  if (normalizedPath === '/register/student') {
    return <StudentRegisterPage />;
  }

  if (normalizedPath === '/register/recruiter') {
    return <RecruiterRegisterPage />;
  }

  if (normalizedPath === '/forgot-password') {
    return <PasswordRecoveryPage />;
  }

  // Authenticated & Role-Protected Application Routes
  if (isAppRoute) {
    if (isAuthLoading) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
          <LoadingState
            variant="page"
            label={tr('Verifying your session and authorized workspace...')}
          />
        </div>
      );
    }

    if (!isAuthenticated || !user) {
      return null;
    }

    if (!isKnownProtectedAppRoute(normalizedPath)) {
      return <NotFoundPage />;
    }

    if (!canAccessAppRoute(user, normalizedPath)) {
      return <AccessDeniedPage attemptedPath={normalizedPath} />;
    }

    // Role-specific Overview Dashboards
    if (normalizedPath === '/app') {
      if (user.role === 'student') return <StudentDashboardPage />;
      if (user.role === 'recruiter') return <RecruiterDashboardPage />;
      if (user.role === 'placement_officer') return <PlacementDashboardPage />;
      return <AdminDashboardPage />;
    }

    // Student Verification & Risk Report Routes
    if (normalizedPath === '/app/verify') {
      return <VerifyWorkflowPage key="verify-workflow" />;
    }

    if (normalizedPath === '/app/loan-app-check') {
      return <VerifyWorkflowPage key="loan-app-workflow" initialType="loan_app" initialStep={2} />;
    }

    if (normalizedPath === '/app/report' || normalizedPath.startsWith('/app/report/')) {
      return <StudentReportDetailPage />;
    }

    // Recruiter Directory & Company Profile
    if (
      normalizedPath === '/app/verified-recruiters' ||
      normalizedPath === '/app/recruiter-verification'
    ) {
      return <RecruiterDirectoryPage />;
    }

    if (normalizedPath === '/app/company' || normalizedPath.startsWith('/app/company/')) {
      return <CompanyProfilePage />;
    }

    // Recruiter Portal Routes
    if (normalizedPath === '/app/company-profile') {
      return <RecruiterCompanyProfilePage />;
    }

    if (normalizedPath === '/app/published-openings') {
      return <RecruiterPublishedOpeningsPage />;
    }

    if (normalizedPath === '/app/verification-application') {
      return <RecruiterVerificationApplicationPage />;
    }

    if (normalizedPath === '/app/appeals') {
      return <RecruiterAppealsPage />;
    }

    // Community Safety & Campus Alerts
    if (normalizedPath === '/app/community-reports') {
      return <CommunityReportsPage />;
    }

    if (normalizedPath.startsWith('/app/community-reports/')) {
      return <CommunityReportDetailPage />;
    }

    if (normalizedPath === '/app/campus-alerts') {
      return <CampusAlertsPage />;
    }

    // Placement Cell Portal Routes
    if (normalizedPath === '/app/campus-insights') {
      return <PlacementCampusInsightsPage />;
    }

    if (normalizedPath === '/app/shared-cases') {
      return <PlacementSharedCasesPage />;
    }

    if (normalizedPath === '/app/advisories') {
      return <PlacementAdvisoriesPage />;
    }

    // Administrator Console Routes
    if (normalizedPath === '/app/user-management') {
      return <AdminUserManagementPage />;
    }

    if (normalizedPath === '/app/recruiter-approvals') {
      return <AdminRecruiterApprovalsPage />;
    }

    if (normalizedPath === '/app/report-moderation') {
      return <AdminReportModerationPage />;
    }

    if (normalizedPath === '/app/watchlist') {
      return <AdminWatchlistPage />;
    }

    if (normalizedPath === '/app/ai-governance') {
      return <AdminAiGovernancePage />;
    }

    if (normalizedPath === '/app/audit-logs') {
      return <AdminAuditLogsPage />;
    }

    if (normalizedPath === '/app/data-retention') {
      return <AdminDataRetentionPage />;
    }

    if (normalizedPath === '/app/components') {
      return <DesignSystemPage />;
    }

    const matchingNav = findNavItemForRole(user.role, normalizedPath);
    if (matchingNav) {
      return <WorkspaceModulePage navItem={matchingNav} />;
    }

    return <NotFoundPage />;
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <I18nProvider>
          <AuthProvider>
            <PlatformDataProvider>
              <StudentDataProvider>
                <RouterProvider>
                  <AppRoutes />
                </RouterProvider>
              </StudentDataProvider>
            </PlatformDataProvider>
          </AuthProvider>
        </I18nProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
