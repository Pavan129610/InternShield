import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  enableNetwork,
  getDoc,
  getDocFromCache,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isFirestoreOfflineError,
  OperationType,
} from '../firebase';
import type { User, UserRole } from '../types/domain';
import {
  computeInitials,
  isPersonalEmailDomain,
  isValidEmail,
  validatePasswordStrength,
} from '../utils/authValidation';

const BOOTSTRAPPED_ADMIN_EMAILS = [
  'kammila.129610@marwadiuniversity.ac.in',
  'pavankammila33@gmail.com',
];

const LEGACY_DEMO_STORAGE_KEYS = [
  'internshield_demo_session_local_v1',
  'internshield_demo_session_tab_v1',
  'internshield_demo_lockouts_v1',
  'internshield_demo_accounts_v1',
];

export interface AuthResult<T = User> {
  ok: boolean;
  data?: T;
  error?: string;
  cancelled?: boolean;
  needsEmailVerification?: boolean;
  requiresProviderSetup?: boolean;
}

export interface StudentRegistrationInput {
  name: string;
  email: string;
  institution: string;
  password: string;
}

export interface RecruiterRegistrationInput {
  name: string;
  workEmail: string;
  organization: string;
  password: string;
}

interface FirestoreUserDoc {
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
  updatedAt?: Timestamp;
}

export function clearLegacyDemoAuthStorage(): void {
  try {
    for (const key of LEGACY_DEMO_STORAGE_KEYS) {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
}

function formatCreatedAt(value?: Timestamp): string {
  if (value && typeof value.toDate === 'function') {
    return value.toDate().toISOString().slice(0, 10);
  }
  return new Date().toISOString().slice(0, 10);
}

function mapDocToUser(data: FirestoreUserDoc, firebaseUser?: FirebaseUser | null): User {
  return {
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
    createdAt: formatCreatedAt(data.createdAt),
    emailVerified: firebaseUser ? firebaseUser.emailVerified : undefined,
    authProvider: data.authProvider,
  };
}

function mapFirebaseAuthError(err: unknown): {
  message: string;
  cancelled?: boolean;
  requiresProviderSetup?: boolean;
} {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code ?? '')
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return { message: 'Invalid email or password. Please verify your credentials and try again.' };
    case 'auth/invalid-email':
      return { message: 'Please enter a valid email address.' };
    case 'auth/user-disabled':
      return { message: 'This account has been disabled. Contact an administrator for assistance.' };
    case 'auth/email-already-in-use':
      return { message: 'An account with this email address already exists. Try signing in instead.' };
    case 'auth/weak-password':
      return { message: 'Password is too weak. Choose a stronger password with at least 8 characters.' };
    case 'auth/too-many-requests':
      return {
        message:
          'Too many failed attempts. Access to this account has been temporarily restricted. Try again later or reset your password.',
      };
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return {
        message: 'Google sign-in was cancelled before completion. You can try again whenever you are ready.',
        cancelled: true,
      };
    case 'auth/popup-blocked':
      return {
        message:
          'Your browser blocked the Google sign-in window. Please allow pop-ups for this site and try again.',
      };
    case 'auth/account-exists-with-different-credential':
      return {
        message:
          'An account already exists with this email using a different sign-in method. Sign in with your original method.',
      };
    case 'auth/operation-not-allowed':
      return {
        message:
          'This sign-in method is not enabled yet in Firebase Authentication. Enable it in Firebase Console → Authentication → Sign-in method.',
        requiresProviderSetup: true,
      };
    case 'auth/unauthorized-domain':
      return {
        message:
          'This domain is not authorized for Firebase sign-in yet. Add this hostname under Firebase Console → Authentication → Settings → Authorized domains.',
        requiresProviderSetup: true,
      };
    case 'auth/network-request-failed':
      return { message: 'Network error while reaching authentication servers. Check your connection and try again.' };
    default:
      if (isFirestoreOfflineError(err)) {
        return {
          message:
            'Unable to reach the cloud database right now. Check your internet connection or network/VPN settings and try again.',
        };
      }
      if (err instanceof Error && err.message.includes('Missing or insufficient permissions')) {
        return {
          message:
            'Your account profile could not be loaded due to database permission rules. Please contact an administrator.',
        };
      }
      return { message: 'Authentication could not be completed. Please try again.' };
  }
}

function clampString(val: string | undefined, maxLen: number): string | undefined {
  if (!val) return undefined;
  const trimmed = val.trim();
  return trimmed ? trimmed.slice(0, maxLen) : undefined;
}

interface RegistrationOverride {
  name: string;
  role: 'student' | 'recruiter';
  status: 'active' | 'pending_verification';
  institution?: string;
  organization?: string;
}

const inFlightProfileLoads = new Map<string, Promise<User>>();
const pendingRegistrationOverrides = new Map<string, RegistrationOverride>();

function buildOfflineFallbackUser(
  firebaseUser: FirebaseUser,
  providerHint?: 'password' | 'google',
  override?: RegistrationOverride
): User {
  const normalizedEmail = (firebaseUser.email ?? '').trim().toLowerCase();
  const inferredProvider: 'password' | 'google' =
    providerHint ??
    (firebaseUser.providerData.some((p) => p.providerId === 'google.com') ? 'google' : 'password');

  const displayName =
    clampString(
      override?.name ??
        firebaseUser.displayName ??
        normalizedEmail.split('@')[0] ??
        'InternShield User',
      120
    ) ?? 'InternShield User';

  // Least-privilege offline fallback until Firestore syncs the authoritative profile
  const role: UserRole = inferredProvider === 'password' && override ? override.role : 'student';
  const status: User['status'] =
    inferredProvider === 'password' && override ? override.status : 'active';

  return {
    id: firebaseUser.uid,
    name: displayName,
    email: normalizedEmail,
    role,
    status,
    institution: clampString(override?.institution, 160),
    organization: clampString(override?.organization, 160),
    language: 'en',
    initials: computeInitials(displayName),
    createdAt: new Date().toISOString().slice(0, 10),
    emailVerified: firebaseUser.emailVerified,
    authProvider: inferredProvider,
  };
}

/**
 * Loads the authoritative Firestore user profile for a Firebase Auth user.
 * Deduplicates concurrent calls (e.g., signInWithPopup + onAuthStateChanged firing simultaneously)
 * so first-time profile creation executes strictly once.
 */
export function loadOrProvisionUserProfile(
  firebaseUser: FirebaseUser,
  options?: {
    providerHint?: 'password' | 'google';
    registrationOverride?: RegistrationOverride;
  }
): Promise<User> {
  const existingInFlight = inFlightProfileLoads.get(firebaseUser.uid);
  if (existingInFlight) {
    return existingInFlight;
  }

  const run = (async (): Promise<User> => {
    const userPath = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);
    const normalizedEmail = (firebaseUser.email ?? '').trim().toLowerCase();
    const override =
      options?.registrationOverride ?? pendingRegistrationOverrides.get(normalizedEmail);

    let snap;
    try {
      snap = await getDoc(userRef);
    } catch (error) {
      if (!isFirestoreOfflineError(error)) {
        handleFirestoreError(error, OperationType.GET, userPath);
      }

      // First try persistent local cache so returning users retain their authoritative role offline
      try {
        const cachedSnap = await getDocFromCache(userRef);
        if (cachedSnap.exists()) {
          return mapDocToUser(cachedSnap.data() as FirestoreUserDoc, firebaseUser);
        }
      } catch {
        // Not cached yet; attempt one brief network recovery before falling back
      }

      try {
        await enableNetwork(db);
        await new Promise((resolve) => setTimeout(resolve, 800));
        snap = await getDoc(userRef);
      } catch (retryError) {
        if (!isFirestoreOfflineError(retryError)) {
          handleFirestoreError(retryError, OperationType.GET, userPath);
        }
        return buildOfflineFallbackUser(firebaseUser, options?.providerHint, override);
      }
    }

    if (snap.exists()) {
      if (override) {
        pendingRegistrationOverrides.delete(normalizedEmail);
      }
      const data = snap.data() as FirestoreUserDoc;
      return mapDocToUser(data, firebaseUser);
    }

    if (override) {
      pendingRegistrationOverrides.delete(normalizedEmail);
    }

    const inferredProvider: 'password' | 'google' =
      options?.providerHint ??
      (firebaseUser.providerData.some((p) => p.providerId === 'google.com') ? 'google' : 'password');

    const isBootstrappedVerifiedAdmin =
      BOOTSTRAPPED_ADMIN_EMAILS.includes(normalizedEmail) && firebaseUser.emailVerified === true;

    const displayName =
      clampString(
        override?.name ??
          firebaseUser.displayName ??
          normalizedEmail.split('@')[0] ??
          'InternShield User',
        120
      ) ?? 'InternShield User';

    // Enforce strict role boundaries:
    // - Google sign-in users ALWAYS receive 'student' (except verified bootstrapped admin)
    // - Email/password self-registrants receive 'student' (active) or 'recruiter' (pending_verification)
    let assignedRole: UserRole = 'student';
    let assignedStatus: User['status'] = 'active';

    if (isBootstrappedVerifiedAdmin && !override) {
      assignedRole = 'administrator';
      assignedStatus = 'active';
    } else if (inferredProvider === 'password' && override) {
      assignedRole = override.role;
      assignedStatus = override.status;
    } else {
      assignedRole = 'student';
      assignedStatus = 'active';
    }

    const payload: Record<string, unknown> = {
      uid: firebaseUser.uid,
      name: displayName,
      email: normalizedEmail,
      role: assignedRole,
      status: assignedStatus,
      language: 'en',
      initials: computeInitials(displayName),
      authProvider: inferredProvider,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const inst = clampString(override?.institution, 160);
    if (inst) payload.institution = inst;

    const org = clampString(override?.organization, 160);
    if (org) payload.organization = org;

    try {
      await setDoc(userRef, payload);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        return buildOfflineFallbackUser(firebaseUser, options?.providerHint, override);
      }
      // If a concurrent tab created the profile milliseconds earlier, hydrate it cleanly
      try {
        const retrySnap = await getDoc(userRef);
        if (retrySnap.exists()) {
          return mapDocToUser(retrySnap.data() as FirestoreUserDoc, firebaseUser);
        }
      } catch {
        // Fall through to structured error reporting below
      }
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }

    if (isBootstrappedVerifiedAdmin) {
      try {
        await setDoc(doc(db, 'admins', firebaseUser.uid), {
          uid: firebaseUser.uid,
          email: normalizedEmail,
          grantedBy: firebaseUser.uid,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Non-blocking; rules recognize isBootstrappedAdmin directly
      }
    }

    return {
      id: firebaseUser.uid,
      name: displayName,
      email: normalizedEmail,
      role: assignedRole,
      status: assignedStatus,
      institution: inst,
      organization: org,
      language: 'en',
      initials: computeInitials(displayName),
      createdAt: new Date().toISOString().slice(0, 10),
      emailVerified: firebaseUser.emailVerified,
      authProvider: inferredProvider,
    };
  })().finally(() => {
    inFlightProfileLoads.delete(firebaseUser.uid);
  });

  inFlightProfileLoads.set(firebaseUser.uid, run);
  return run;
}

export const firebaseAuthService = {
  async signInWithEmail(
    email: string,
    password: string,
    rememberMe: boolean
  ): Promise<AuthResult> {
    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      return { ok: false, error: 'Enter a valid email address.' };
    }
    if (!password) {
      return { ok: false, error: 'Enter your password.' };
    }

    try {
      // Real Firebase session persistence (never saves passwords in browser storage)
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      );

      const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
      const profile = await loadOrProvisionUserProfile(credential.user, {
        providerHint: 'password',
      });

      if (profile.status === 'deactivated') {
        await firebaseSignOut(auth);
        return {
          ok: false,
          error: 'This account has been deactivated by an administrator. Contact support for help.',
        };
      }

      clearLegacyDemoAuthStorage();
      return {
        ok: true,
        data: profile,
        needsEmailVerification: !credential.user.emailVerified,
      };
    } catch (err) {
      const mapped = mapFirebaseAuthError(err);
      return {
        ok: false,
        error: mapped.message,
        cancelled: mapped.cancelled,
        requiresProviderSetup: mapped.requiresProviderSetup,
      };
    }
  },

  async signInWithGoogle(rememberMe: boolean): Promise<AuthResult> {
    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      );

      const credential = await signInWithPopup(auth, googleProvider);
      const profile = await loadOrProvisionUserProfile(credential.user, {
        providerHint: 'google',
      });

      if (profile.status === 'deactivated') {
        await firebaseSignOut(auth);
        return {
          ok: false,
          error: 'This account has been deactivated by an administrator. Contact support for help.',
        };
      }

      clearLegacyDemoAuthStorage();
      return {
        ok: true,
        data: profile,
      };
    } catch (err) {
      const mapped = mapFirebaseAuthError(err);
      return {
        ok: false,
        error: mapped.message,
        cancelled: mapped.cancelled,
        requiresProviderSetup: mapped.requiresProviderSetup,
      };
    }
  },

  async registerStudent(input: StudentRegistrationInput): Promise<AuthResult> {
    const cleanName = input.name.trim();
    const cleanEmail = input.email.trim().toLowerCase();
    const cleanInstitution = input.institution.trim();

    if (cleanName.length < 2) {
      return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
    }
    if (!isValidEmail(cleanEmail)) {
      return { ok: false, error: 'Enter a valid email address.' };
    }
    if (cleanInstitution.length < 2) {
      return { ok: false, error: 'Enter your university or college name.' };
    }
    if (!validatePasswordStrength(input.password).valid) {
      return { ok: false, error: 'Password does not meet all security requirements.' };
    }

    const studentOverride: RegistrationOverride = {
      name: cleanName,
      role: 'student',
      status: 'active',
      institution: cleanInstitution,
    };

    try {
      await setPersistence(auth, browserLocalPersistence);
      pendingRegistrationOverrides.set(cleanEmail, studentOverride);
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, input.password);
      await updateProfile(credential.user, { displayName: cleanName.slice(0, 120) });

      const profile = await loadOrProvisionUserProfile(credential.user, {
        providerHint: 'password',
        registrationOverride: studentOverride,
      });

      // Best-effort verification email
      sendEmailVerification(credential.user).catch(() => {
        // Non-blocking if email delivery is throttled
      });

      clearLegacyDemoAuthStorage();
      return { ok: true, data: profile, needsEmailVerification: true };
    } catch (err) {
      pendingRegistrationOverrides.delete(cleanEmail);
      const mapped = mapFirebaseAuthError(err);
      return {
        ok: false,
        error: mapped.message,
        requiresProviderSetup: mapped.requiresProviderSetup,
      };
    }
  },

  async registerRecruiter(input: RecruiterRegistrationInput): Promise<AuthResult> {
    const cleanName = input.name.trim();
    const cleanEmail = input.workEmail.trim().toLowerCase();
    const cleanOrg = input.organization.trim();

    if (cleanName.length < 2) {
      return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
    }
    if (!isValidEmail(cleanEmail)) {
      return { ok: false, error: 'Enter a valid corporate work email address.' };
    }
    if (isPersonalEmailDomain(cleanEmail)) {
      return {
        ok: false,
        error:
          'Recruiter registration requires an official corporate email domain. Personal email providers (Gmail, Yahoo, Outlook, etc.) are not permitted.',
      };
    }
    if (cleanOrg.length < 2) {
      return { ok: false, error: 'Enter your registered organization name.' };
    }
    if (!validatePasswordStrength(input.password).valid) {
      return { ok: false, error: 'Password does not meet all security requirements.' };
    }

    const recruiterOverride: RegistrationOverride = {
      name: cleanName,
      role: 'recruiter',
      status: 'pending_verification',
      organization: cleanOrg,
    };

    try {
      await setPersistence(auth, browserLocalPersistence);
      pendingRegistrationOverrides.set(cleanEmail, recruiterOverride);
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, input.password);
      await updateProfile(credential.user, { displayName: cleanName.slice(0, 120) });

      const profile = await loadOrProvisionUserProfile(credential.user, {
        providerHint: 'password',
        registrationOverride: recruiterOverride,
      });

      sendEmailVerification(credential.user).catch(() => {
        // Non-blocking
      });

      clearLegacyDemoAuthStorage();
      return { ok: true, data: profile, needsEmailVerification: true };
    } catch (err) {
      pendingRegistrationOverrides.delete(cleanEmail);
      const mapped = mapFirebaseAuthError(err);
      return {
        ok: false,
        error: mapped.message,
        requiresProviderSetup: mapped.requiresProviderSetup,
      };
    }
  },

  async requestPasswordReset(email: string): Promise<AuthResult<{ email: string }>> {
    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      return { ok: false, error: 'Enter a valid email address.' };
    }

    try {
      await sendPasswordResetEmail(auth, normalizedEmail);
      return { ok: true, data: { email: normalizedEmail } };
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code ?? '')
          : '';
      // Avoid enumerating accounts on user-not-found
      if (code === 'auth/user-not-found') {
        return { ok: true, data: { email: normalizedEmail } };
      }
      const mapped = mapFirebaseAuthError(err);
      return {
        ok: false,
        error: mapped.message,
        requiresProviderSetup: mapped.requiresProviderSetup,
      };
    }
  },

  async resendVerificationEmail(): Promise<AuthResult<null>> {
    if (!auth.currentUser) {
      return { ok: false, error: 'You must be signed in to resend a verification email.' };
    }
    try {
      await sendEmailVerification(auth.currentUser);
      return { ok: true, data: null };
    } catch (err) {
      const mapped = mapFirebaseAuthError(err);
      return { ok: false, error: mapped.message };
    }
  },

  async signOut(): Promise<void> {
    clearLegacyDemoAuthStorage();
    await firebaseSignOut(auth);
  },

  /** Admin-only Firestore user listing */
  async listFirestoreUsers(): Promise<User[]> {
    const path = 'users';
    try {
      const snap = await getDocs(collection(db, path));
      return snap.docs.map((d) => mapDocToUser(d.data() as FirestoreUserDoc));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  /** Admin-only Firestore role/status update synced with /admins/{uid} */
  async updateFirestoreUserRole(
    targetUid: string,
    targetEmail: string,
    nextRole: UserRole
  ): Promise<void> {
    const userPath = `users/${targetUid}`;
    try {
      await updateDoc(doc(db, 'users', targetUid), {
        role: nextRole,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }

    const adminGrantPath = `admins/${targetUid}`;
    if (nextRole === 'administrator') {
      try {
        await setDoc(doc(db, 'admins', targetUid), {
          uid: targetUid,
          email: targetEmail.trim().toLowerCase(),
          grantedBy: auth.currentUser?.uid ?? 'admin',
          createdAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, adminGrantPath);
      }
    } else {
      try {
        await deleteDoc(doc(db, 'admins', targetUid));
      } catch {
        // Ignore if grant doc didn't exist
      }
    }
  },

  /** Admin-only Firestore status update */
  async updateFirestoreUserStatus(
    targetUid: string,
    nextStatus: User['status']
  ): Promise<void> {
    const userPath = `users/${targetUid}`;
    try {
      await updateDoc(doc(db, 'users', targetUid), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  },
};
