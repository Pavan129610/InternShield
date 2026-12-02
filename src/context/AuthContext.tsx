import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, type Timestamp } from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isFirestoreOfflineError,
  OperationType,
} from '../firebase';
import {
  clearLegacyDemoAuthStorage,
  firebaseAuthService,
  loadOrProvisionUserProfile,
  type AuthResult,
  type RecruiterRegistrationInput,
  type StudentRegistrationInput,
} from '../services/firebaseAuthService';
import { mockDataService } from '../services/mockDataService';
import type { User, UserRole } from '../types/domain';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  signInWithCredentials: (
    email: string,
    password: string,
    rememberMe: boolean
  ) => Promise<AuthResult>;
  signInWithGoogle: (rememberMe: boolean) => Promise<AuthResult>;
  registerStudent: (input: StudentRegistrationInput) => Promise<AuthResult>;
  registerRecruiter: (input: RecruiterRegistrationInput) => Promise<AuthResult>;
  requestPasswordReset: (email: string) => Promise<AuthResult<{ email: string }>>;
  resendVerificationEmail: () => Promise<AuthResult<null>>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface FirestoreUserSnapshot {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  status: User['status'];
  institution?: string;
  organization?: string;
  department?: string;
  language: 'en' | 'hi';
  initials: string;
  authProvider: 'password' | 'google';
  createdAt?: Timestamp;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    // Purge any stale legacy prototype session/lockout keys on boot
    clearLegacyDemoAuthStorage();

    let unsubscribeProfile: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = null;
      }

      if (!firebaseUser) {
        setUser(null);
        setIsAuthLoading(false);
        return;
      }

      try {
        // Ensure authoritative Firestore profile exists and load initial role/status
        const initialProfile = await loadOrProvisionUserProfile(firebaseUser);
        if (initialProfile.status === 'deactivated') {
          await firebaseAuthService.signOut();
          setUser(null);
          setIsAuthLoading(false);
          return;
        }

        mockDataService.upsertUser(initialProfile);
        setUser(initialProfile);
        setIsAuthLoading(false);

        // Subscribe to real-time Firestore profile changes (e.g., admin role/status updates)
        const userPath = `users/${firebaseUser.uid}`;
        unsubscribeProfile = onSnapshot(
          doc(db, 'users', firebaseUser.uid),
          (snap) => {
            if (!snap.exists()) {
              if (!snap.metadata.fromCache) {
                void loadOrProvisionUserProfile(firebaseUser).catch(() => {
                  // Handled internally or on next snapshot
                });
              }
              return;
            }
            const data = snap.data() as FirestoreUserSnapshot;
            if (data.status === 'deactivated') {
              void firebaseAuthService.signOut();
              setUser(null);
              return;
            }
            const nextUser: User = {
              id: data.uid,
              name: data.name,
              email: data.email,
              role: data.role,
              status: data.status,
              institution: data.institution,
              organization: data.organization,
              department: data.department,
              language: data.language,
              initials: data.initials,
              createdAt:
                data.createdAt && typeof data.createdAt.toDate === 'function'
                  ? data.createdAt.toDate().toISOString().slice(0, 10)
                  : initialProfile.createdAt,
              emailVerified: firebaseUser.emailVerified,
              authProvider: data.authProvider,
            };
            mockDataService.upsertUser(nextUser);
            setUser(nextUser);
          },
          (error) => {
            if (isFirestoreOfflineError(error)) {
              return;
            }
            handleFirestoreError(error, OperationType.GET, userPath);
          }
        );
      } catch (err) {
        console.error('Failed to hydrate authenticated user profile:', err);
        setUser(null);
        setIsAuthLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) {
        unsubscribeProfile();
      }
    };
  }, []);

  const signInWithCredentials = async (
    email: string,
    password: string,
    rememberMe: boolean
  ): Promise<AuthResult> => {
    const result = await firebaseAuthService.signInWithEmail(email, password, rememberMe);
    if (result.ok && result.data) {
      mockDataService.upsertUser(result.data);
      setUser(result.data);
    }
    return result;
  };

  const signInWithGoogle = async (rememberMe: boolean): Promise<AuthResult> => {
    const result = await firebaseAuthService.signInWithGoogle(rememberMe);
    if (result.ok && result.data) {
      mockDataService.upsertUser(result.data);
      setUser(result.data);
    }
    return result;
  };

  const registerStudent = async (input: StudentRegistrationInput): Promise<AuthResult> => {
    const result = await firebaseAuthService.registerStudent(input);
    if (result.ok && result.data) {
      mockDataService.upsertUser(result.data);
      setUser(result.data);
    }
    return result;
  };

  const registerRecruiter = async (input: RecruiterRegistrationInput): Promise<AuthResult> => {
    const result = await firebaseAuthService.registerRecruiter(input);
    if (result.ok && result.data) {
      mockDataService.upsertUser(result.data);
      setUser(result.data);
    }
    return result;
  };

  const requestPasswordReset = async (email: string): Promise<AuthResult<{ email: string }>> => {
    return firebaseAuthService.requestPasswordReset(email);
  };

  const resendVerificationEmail = async (): Promise<AuthResult<null>> => {
    return firebaseAuthService.resendVerificationEmail();
  };

  const signOut = async (): Promise<void> => {
    await firebaseAuthService.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAuthLoading,
        signInWithCredentials,
        signInWithGoogle,
        registerStudent,
        registerRecruiter,
        requestPasswordReset,
        resendVerificationEmail,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
