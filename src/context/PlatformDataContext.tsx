import React, { createContext, useContext, useMemo, useSyncExternalStore } from 'react';
import { useAuth } from './AuthContext';
import {
  mockDataService,
  type AiGovernanceConfig,
  type AnonymizedCampusAnalytics,
  type AppealStatus,
  type ApplicationStatus,
  type CampusSafetyAlert,
  type CampusVettingDecision,
  type CommunityScamCategory,
  type CommunityScamReport,
  type CompanyEvidenceItem,
  type CompanyOpening,
  type CreateCampusAlertInput,
  type DataRetentionConfig,
  type DirectoryCompany,
  type ErasureRequest,
  type ModerationStatus,
  type RecruiterVerificationApplication,
  type RecruiterVerificationInquiry,
  type SubmitCommunityReportInput,
  type SubmitRecruiterApplicationInput,
  type SubmitWatchlistAppealInput,
  type WatchlistAppeal,
  type WatchlistEntry,
} from '../services/mockDataService';
import type {
  AuditLogEntry,
  RiskCategory,
  SharedCampusCase,
  User,
  UserRole,
} from '../types/domain';

export type {
  AiGovernanceConfig,
  AnonymizedCampusAnalytics,
  AppealStatus,
  ApplicationStatus,
  CampusSafetyAlert,
  CampusVettingDecision,
  CommunityScamCategory,
  CommunityScamReport,
  CompanyEvidenceItem,
  CompanyOpening,
  CreateCampusAlertInput,
  DataRetentionConfig,
  DirectoryCompany,
  ErasureRequest,
  ModerationStatus,
  RecruiterVerificationApplication,
  RecruiterVerificationInquiry,
  SubmitCommunityReportInput,
  SubmitRecruiterApplicationInput,
  SubmitWatchlistAppealInput,
  WatchlistAppeal,
  WatchlistEntry,
};

interface PlatformDataContextValue {
  companies: DirectoryCompany[];
  getCompanyById: (id: string) => DirectoryCompany | undefined;
  getRecruiterCompany: (targetUser: User) => DirectoryCompany;
  updateRecruiterCompanyProfile: (
    companyId: string,
    patch: {
      name: string;
      industry: string;
      cin: string;
      headquarters: string;
      website: string;
      domain: string;
      summary: string;
    }
  ) => void;
  publishRecruiterOpening: (
    companyId: string,
    opening: Omit<CompanyOpening, 'id'>
  ) => CompanyOpening;
  deleteRecruiterOpening: (companyId: string, openingId: string) => void;
  recruiterVerificationInquiries: RecruiterVerificationInquiry[];
  applications: RecruiterVerificationApplication[];
  submitRecruiterApplication: (
    input: SubmitRecruiterApplicationInput
  ) => RecruiterVerificationApplication;
  decideRecruiterApplication: (
    appId: string,
    decision: 'Approved' | 'Additional Proof Requested' | 'Rejected',
    reviewerNote?: string
  ) => void;
  appeals: WatchlistAppeal[];
  submitWatchlistAppeal: (input: SubmitWatchlistAppealInput) => WatchlistAppeal;
  decideWatchlistAppeal: (
    appealId: string,
    decision: 'Resolved — Reinstated' | 'Upheld',
    reviewerNote?: string
  ) => void;
  /** Full report queue strictly for Administrator moderation views */
  allCommunityReports: CommunityScamReport[];
  /** Only moderated & confirmed community reports */
  confirmedCommunityReports: CommunityScamReport[];
  /** Confirmed community reports PLUS the signed-in student's own newly submitted pending reports (clearly labeled) */
  communityFeedReports: CommunityScamReport[];
  /** Signed-in student's own submitted reports (including Pending Moderation) */
  mySubmittedReports: CommunityScamReport[];
  getCommunityReportById: (id: string) => CommunityScamReport | undefined;
  submitCommunityReport: (input: SubmitCommunityReportInput) => CommunityScamReport;
  moderateCommunityReport: (reportId: string, status: ModerationStatus) => void;
  campusAlerts: CampusSafetyAlert[];
  createCampusAlert: (input: CreateCampusAlertInput) => CampusSafetyAlert;
  deleteCampusAlert: (alertId: string) => void;
  campusVettingDecisions: Record<string, CampusVettingDecision>;
  setCampusVettingDecision: (
    companyId: string,
    status: CampusVettingDecision['status'],
    note?: string
  ) => void;
  /** Strictly explicitly-shared student cases visible to Placement Cell */
  sharedCampusCases: SharedCampusCase[];
  addExplicitlySharedCase: (payload: {
    reportId: string;
    title: string;
    entityName: string;
    riskCategory: RiskCategory;
    riskScore: number | null;
  }) => void;
  updateSharedCaseStatus: (
    caseId: string,
    status: SharedCampusCase['followUpStatus']
  ) => void;
  /** Live anonymized campus aggregates derived from centralized records (zero student PII) */
  anonymizedCampusAnalytics: AnonymizedCampusAnalytics;
  // Administrator Governance State
  managedUsers: User[];
  updateManagedUserStatus: (userId: string, status: User['status']) => void;
  updateManagedUserRole: (userId: string, role: UserRole) => void;
  onboardManagedUser: (input: {
    name: string;
    email: string;
    role: UserRole;
    institutionOrOrg: string;
    department?: string;
  }) => User;
  watchlistEntries: WatchlistEntry[];
  addWatchlistEntry: (input: {
    entityOrDomain: string;
    type: WatchlistEntry['type'];
    reason: string;
  }) => WatchlistEntry;
  removeWatchlistEntry: (entryId: string) => void;
  aiGovernanceConfig: AiGovernanceConfig;
  updateAiGovernanceConfig: (next: Omit<AiGovernanceConfig, 'updatedAt' | 'updatedBy'>) => void;
  retentionConfig: DataRetentionConfig;
  updateRetentionConfig: (next: Omit<DataRetentionConfig, 'updatedAt' | 'updatedBy'>) => void;
  erasureRequests: ErasureRequest[];
  processErasureRequest: (id: string, status: ErasureRequest['status']) => void;
  auditLogs: AuditLogEntry[];
  appendAuditLog: (action: string, target: string) => void;
  resetDemoData: () => void;
}

const PlatformDataContext = createContext<PlatformDataContextValue | null>(null);

const subscribeStore = (cb: () => void) => mockDataService.subscribe(cb);
const getStoreSnapshot = () => mockDataService.getSnapshot();

export function PlatformDataProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const db = useSyncExternalStore(subscribeStore, getStoreSnapshot, getStoreSnapshot);

  const getCompanyById = (id: string) => db.recruiterProfiles.find((c) => c.id === id);

  const confirmedCommunityReports = useMemo(
    () => db.communityScamReports.filter((r) => r.moderationStatus === 'Confirmed'),
    [db.communityScamReports]
  );

  // Community feed displays all Confirmed reports plus the signed-in student's own newly submitted reports
  // clearly badged as Pending Moderation (other students never see unmoderated submissions).
  const communityFeedReports = useMemo(() => {
    return db.communityScamReports.filter(
      (r) =>
        r.moderationStatus === 'Confirmed' ||
        (Boolean(user) &&
          r.ownerUserId === user?.id &&
          r.moderationStatus !== 'Rejected')
    );
  }, [db.communityScamReports, user]);

  const mySubmittedReports = useMemo(() => {
    if (!user || user.role !== 'student') return [];
    return db.communityScamReports.filter((r) => r.ownerUserId === user.id);
  }, [db.communityScamReports, user]);

  const getCommunityReportById = (id: string): CommunityScamReport | undefined => {
    if (!user || user.role === 'recruiter') return undefined;
    const found = db.communityScamReports.find((r) => r.id === id);
    if (!found) return undefined;
    if (found.moderationStatus === 'Confirmed') return found;
    if (found.ownerUserId === user.id || user.role === 'administrator') return found;
    return undefined;
  };

  const anonymizedCampusAnalytics = useMemo(
    () => mockDataService.getAnonymizedCampusAnalytics(),
    // Recompute whenever underlying verifications or community reports change
    [db.verifications, db.communityScamReports]
  );

  return (
    <PlatformDataContext.Provider
      value={{
        companies: db.recruiterProfiles,
        getCompanyById,
        getRecruiterCompany: (targetUser) => mockDataService.getRecruiterCompany(targetUser),
        updateRecruiterCompanyProfile: (companyId, patch) =>
          mockDataService.updateRecruiterCompanyProfile(user, companyId, patch),
        publishRecruiterOpening: (companyId, opening) =>
          mockDataService.publishRecruiterOpening(user, companyId, opening),
        deleteRecruiterOpening: (companyId, openingId) =>
          mockDataService.deleteRecruiterOpening(companyId, openingId),
        recruiterVerificationInquiries: db.recruiterInquiries,
        applications: db.recruiterVerificationRequests,
        submitRecruiterApplication: (input) =>
          mockDataService.submitRecruiterApplication(user, input),
        decideRecruiterApplication: (appId, decision, reviewerNote) =>
          mockDataService.decideRecruiterApplication(user, appId, decision, reviewerNote),
        appeals: db.appeals,
        submitWatchlistAppeal: (input) => mockDataService.submitWatchlistAppeal(user, input),
        decideWatchlistAppeal: (appealId, decision, reviewerNote) =>
          mockDataService.decideWatchlistAppeal(user, appealId, decision, reviewerNote),
        allCommunityReports: db.communityScamReports,
        confirmedCommunityReports,
        communityFeedReports,
        mySubmittedReports,
        getCommunityReportById,
        submitCommunityReport: (input) => mockDataService.submitCommunityReport(user, input),
        moderateCommunityReport: (reportId, status) =>
          mockDataService.moderateCommunityReport(user, reportId, status),
        campusAlerts: db.campusAlerts,
        createCampusAlert: (input) => mockDataService.createCampusAlert(user, input),
        deleteCampusAlert: (alertId) => mockDataService.deleteCampusAlert(user, alertId),
        campusVettingDecisions: db.campusVettingDecisions,
        setCampusVettingDecision: (companyId, status, note) =>
          mockDataService.setCampusVettingDecision(user, companyId, status, note),
        sharedCampusCases: db.sharedCases,
        addExplicitlySharedCase: (payload) => mockDataService.addExplicitlySharedCase(payload),
        updateSharedCaseStatus: (caseId, status) =>
          mockDataService.updateSharedCaseStatus(caseId, status),
        anonymizedCampusAnalytics,
        managedUsers: db.users,
        updateManagedUserStatus: (userId, status) =>
          mockDataService.updateManagedUserStatus(user, userId, status),
        updateManagedUserRole: (userId, role) =>
          mockDataService.updateManagedUserRole(user, userId, role),
        onboardManagedUser: (input) => mockDataService.onboardManagedUser(user, input),
        watchlistEntries: db.watchlistEntries,
        addWatchlistEntry: (input) => mockDataService.addWatchlistEntry(user, input),
        removeWatchlistEntry: (entryId) => mockDataService.removeWatchlistEntry(user, entryId),
        aiGovernanceConfig: db.aiGovernanceConfig,
        updateAiGovernanceConfig: (next) => mockDataService.updateAiGovernanceConfig(user, next),
        retentionConfig: db.retentionConfig,
        updateRetentionConfig: (next) => mockDataService.updateRetentionConfig(user, next),
        erasureRequests: db.erasureRequests,
        processErasureRequest: (id, status) =>
          mockDataService.processErasureRequest(user, id, status),
        auditLogs: db.auditLogs,
        appendAuditLog: (action, target) => mockDataService.appendAuditLog(user, action, target),
        resetDemoData: () => mockDataService.resetDemoData(),
      }}
    >
      {children}
    </PlatformDataContext.Provider>
  );
}

export function usePlatformData(): PlatformDataContextValue {
  const ctx = useContext(PlatformDataContext);
  if (!ctx) {
    throw new Error('usePlatformData must be used within a PlatformDataProvider');
  }
  return ctx;
}
