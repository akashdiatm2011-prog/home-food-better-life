# Architecture

## Phase 1: Firebase First

```text
Web app / Mobile app
        |
Firebase Auth
        |
Firestore + Storage
        |
Cloud Functions
        |
Payment provider webhooks
```

Use this phase to validate:

- Whether vendors will upload food daily.
- Whether buyers will prepay and collect.
- Whether paid delivery is demanded enough to automate.

## Phase 2: Add Node.js + PostgreSQL

```text
Web app / Mobile app
        |
Node.js API
        |
PostgreSQL
        |
Firebase Auth + Storage
```

Keep Firebase Auth and Storage if they work well. Move orders, payments, reporting, and admin workflows to PostgreSQL when relational querying becomes important.

## API Boundary

Even in Phase 1, keep app code behind service modules:

- authService
- vendorService
- foodService
- orderService
- paymentService

That makes the later Node.js + PostgreSQL move much easier.

