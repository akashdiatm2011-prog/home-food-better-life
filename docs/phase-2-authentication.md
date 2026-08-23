# Phase 2 — Authentication foundation

## Implemented in this increment

- Firebase email/password registration and sign-in for buyer and vendor roles.
- A Firestore `users/{uid}` profile created alongside new authentication accounts.
- A client-side authentication provider that reacts to Firebase session changes.
- Role-gated buyer and seller routes, including safe logout.
- Firestore rules that prevent a user from changing their own role and constrain vendor/menu writes to the owning account.

The code lives in `apps/web/src/lib/auth.ts` and the reusable components under `apps/web/src/components/`.

## Authentication flow

```mermaid
sequenceDiagram
  participant U as User
  participant W as Web app
  participant A as Firebase Auth
  participant F as Firestore
  U->>W: Register with email/password and role
  W->>A: createUserWithEmailAndPassword
  A-->>W: uid + session
  W->>F: Create users/{uid} profile
  U->>W: Open protected route
  W->>A: Observe session
  W->>F: Read users/{uid}
  F-->>W: Role profile
  W-->>U: Allow role-specific route
```

## OTP decision

Firebase Phone Authentication is intentionally not rendered as a non-working UI. Before enabling OTP, configure Phone Auth in Firebase, allow the production and local domains for reCAPTCHA, select an SMS region/provider, set abuse quotas, and test against Firebase's fictional test numbers. Once configured, the `auth` module can add a `PhoneOtpProvider` implementation without changing route guards or user-profile ownership.

## Security notes

- Role selection occurs only at buyer/vendor self-registration. The Firestore rule explicitly permits only those two roles at account creation. Admin and delivery-partner roles must be provisioned by a trusted server/admin workflow, never self-selected by a browser.
- The client is not a trusted environment. Firestore rules enforce profile ownership; privileged workflows move to Cloud Functions or the future NestJS backend.
- Password requirements and email verification should be finalized in Firebase Auth policy before production. Account recovery and rate-limit monitoring are required before launch.

## Verification

1. Copy `apps/web/.env.example` to `.env.local` and set a Firebase project configuration.
2. Enable **Email/Password** in Firebase Authentication.
3. Run `npm run web:dev` and register from `/buyer/login` or `/seller/login`.
4. Confirm that a buyer cannot open `/seller`, and a vendor cannot open `/buyer`.
5. Deploy the updated `firebase/firestore.rules` before relying on the rules in a shared environment.
