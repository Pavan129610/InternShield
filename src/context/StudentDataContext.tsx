import React, { createContext, useContext, useMemo, useSyncExternalStore } from 'react';
import { useAuth } from './AuthContext';
import {
  mockDataService,
  type CommunityScamReport,
  type ReportFeedbackEntry,
  type StudentVerificationItem,
} from '../services/mockDataService';
import type {
  AnalysisExecutionResult,
  VerificationSubmissionInput,
} from '../services/aiService';

export type { ReportFeedbackEntry, StudentVerificationItem };

interface StudentDataContextValue {
  /** Strictly scoped to the signed-in student's own verification submissions & reports */
  verifications: StudentVerificationItem[];
  /** Signed-in student's own community scam reports (same records as centralized service) */
  scamReports: CommunityScamReport[];
  getVerificationById: (id: string) => StudentVerificationItem | undefined;
  saveAnalysisResult: (
    input: VerificationSubmissionInput,
    result: AnalysisExecutionResult
  ) => StudentVerificationItem;
  submitReportFeedback: (id: string, feedback: ReportFeedbackEntry) => void;
  markReportShared: (id: string) => void;
}

const StudentDataContext = createContext<StudentDataContextValue | null>(null);

const subscribeStore = (cb: () => void) => mockDataService.subscribe(cb);
const getStoreSnapshot = () => mockDataService.getSnapshot();

export function StudentDataProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const db = useSyncExternalStore(subscribeStore, getStoreSnapshot, getStoreSnapshot);

  // Strict RBAC ownership scoping: a student ONLY ever sees their own submissions and reports
  const verifications = useMemo(() => {
    if (!user || user.role !== 'student') return [];
    return db.verifications.filter((item) => item.ownerUserId === user.id);
  }, [db.verifications, user]);

  const scamReports = useMemo(() => {
    if (!user || user.role !== 'student') return [];
    return db.communityScamReports.filter((item) => item.ownerUserId === user.id);
  }, [db.communityScamReports, user]);

  const getVerificationById = (id: string) => {
    return verifications.find((item) => item.id === id || item.report.id === id);
  };

  const saveAnalysisResult = (
    input: VerificationSubmissionInput,
    result: AnalysisExecutionResult
  ): StudentVerificationItem => {
    const ownerId = user?.id ?? 'usr-stu-001';
    return mockDataService.saveStudentAnalysisResult(ownerId, input, result);
  };

  return (
    <StudentDataContext.Provider
      value={{
        verifications,
        scamReports,
        getVerificationById,
        saveAnalysisResult,
        submitReportFeedback: (id, feedback) => mockDataService.submitReportFeedback(id, feedback),
        markReportShared: (id) => mockDataService.markVerificationShared(id),
      }}
    >
      {children}
    </StudentDataContext.Provider>
  );
}

export function useStudentData(): StudentDataContextValue {
  const ctx = useContext(StudentDataContext);
  if (!ctx) {
    throw new Error('useStudentData must be used within a StudentDataProvider');
  }
  return ctx;
}
