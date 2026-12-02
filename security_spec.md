# InternShield Firestore Security Specification

## 1. Data Invariants
1. **Default Deny**: Every unmatched path is denied (`allow read, write: if false`).
2. **PII Isolation**: `/users/{userId}` contains personal email and affiliation data; `get` is strictly restricted to `isOwner(userId) || isAdmin()`, and `list` is strictly restricted to `isAdmin()`.
3. **Zero Privilege Escalation on Registration**:
   - New Google Sign-In users (`authProvider == 'google'`) may ONLY create `/users/{uid}` with `role == 'student'` and `status == 'active'` (except the verified bootstrapped admin email). They cannot assign themselves `recruiter`, `placement_officer`, or `administrator`.
   - New Email/Password users (`authProvider == 'password'`) may ONLY create `/users/{uid}` with `role == 'student'` (`status == 'active'`) or `role == 'recruiter'` (`status == 'pending_verification'`). Self-assigning `placement_officer`, `administrator`, or `active` recruiter is forbidden.
4. **Immutable Authorization Fields**: Non-admin users can never modify `role`, `status`, `uid`, `email`, `authProvider`, or `createdAt` on their own `/users/{userId}` profile.
5. **Verified Admin Checks**: Any email-based admin bootstrap strictly requires `request.auth.token.email_verified == true`.
6. **Student Isolation (Master Gate)**: `/users/{userId}/verifications/{verificationId}` requires the parent `/users/{userId}` document to exist, `ownerUserId == request.auth.uid`, and allows access strictly to the owner or an administrator.
7. **Immutable Audit Logs**: `/auditLogs/{logId}` is append-only for verified administrators (`update` and `delete` are permanently denied).

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Google Role Escalation (Admin)**: New Google user creates `/users/{uid}` with `{ role: "administrator", status: "active", authProvider: "google", ... }`.
2. **Google Role Escalation (Recruiter)**: New Google user creates `/users/{uid}` with `{ role: "recruiter", status: "pending_verification", authProvider: "google", ... }`.
3. **Google Role Escalation (Placement Officer)**: New Google user creates `/users/{uid}` with `{ role: "placement_officer", status: "active", authProvider: "google", ... }`.
4. **Password Self-Promotion to Active Recruiter**: Email/password registrant creates `/users/{uid}` with `{ role: "recruiter", status: "active", authProvider: "password", ... }`.
5. **Shadow Update on Own Profile**: Student updates `/users/{uid}` with `{ name: "Aarav", role: "administrator", updatedAt: serverTimestamp() }`.
6. **Ghost Field Injection**: Student creates `/users/{uid}` with extra undeclared field `{ isVerifiedAdmin: true }`.
7. **Cross-User PII Read**: Student A calls `getDoc('/users/studentB')` or `getDocs('/users')`.
8. **Admin Email Spoofing**: Unverified user (`email_verified: false`) with email matching admin attempts to read `/users` or write `/admins/{uid}`.
9. **ID Poisoning**: Authenticated user writes to `/users/../../../admin` or a 500-character document ID.
10. **Cross-Student Verification Hijack**: Student A creates `/users/studentB/verifications/ver-1` or sets `ownerUserId: "studentB"`.
11. **Recruiter Self-Approval**: Recruiter updates `/recruiterApplications/{id}` setting `{ status: "Approved" }`.
12. **Audit Log Tampering**: Even an Administrator attempts `updateDoc` or `deleteDoc` on `/auditLogs/{id}`.
