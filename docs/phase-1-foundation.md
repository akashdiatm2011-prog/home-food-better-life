# Phase 1 — Foundation

## Scope and success criteria

Phase 1 establishes a safe path from the present marketplace MVP to FoodFlow. It deliberately does not implement customer checkout, payment, delivery tracking, or four complete applications yet.

This phase is complete when the team has a documented product scope and actor map, clear service ownership and event boundaries, an incremental monorepo layout, baseline data/API conventions, and a runnable web/mobile foundation with no secrets committed.

## Product requirements

| Actor | Core outcome | Phase that delivers it |
| --- | --- | --- |
| Customer | Discover, customise, purchase, track, and review food | 2–6, 9, 11 |
| Restaurant | Onboard, publish a menu, process orders, view sales | 3, 5, 7 |
| Delivery partner | Go online, accept work, navigate, earn | 8–9 |
| Administrator | Moderate users, restaurants, payments, and issues | 7, 10–12 |

### Non-functional requirements

- Common read APIs target p95 below 300 ms under normal operating load.
- State-changing endpoints require authentication, authorization, validation, and idempotency where retries are possible.
- Personally identifiable information is minimized and never written to application logs.
- The platform supports development, staging, and production configurations; secrets are injected by the environment or secrets manager.
- Critical order/payment actions are auditable and traceable by correlation ID.

## Monorepo layout

```text
home-food-better-life/                 # Transitional repository name
  apps/
    web/                               # Existing customer/vendor web MVP
    mobile/                            # Existing Expo customer app
    restaurant-portal/                 # Reserved for Phase 7
    admin-portal/                      # Reserved for Phase 10
  packages/
    shared/                            # Platform-agnostic domain types
    contracts/                         # REST DTOs and event schemas
  services/                            # Backend modules/services from Phase 2
  firebase/                            # Current Firebase rules/config
  infra/                               # Local/cloud deployment definitions
  docs/                                # Product, architecture, ADRs
```

The reserved directories make ownership explicit without pretending the future services already exist.

## Technology decisions

| Area | Decision | Why |
| --- | --- | --- |
| Web portals | Next.js + TypeScript | Current app already uses it; supports accessible server-rendered portals |
| Mobile | Expo React Native + TypeScript | One cross-platform codebase and fast iteration |
| Initial backend | Firebase Auth, Firestore, Storage, Functions | Existing foundation; lowest operational burden for validation |
| Growth backend | NestJS modular monolith, then extracted services | Dependency injection, typed modules, OpenAPI, without premature distributed complexity |
| System of record | PostgreSQL when orders/payments move server-side | Transactions, reconciliation, reporting, and strong relational integrity |
| Ephemeral data | Redis | Cache, rate limiting, locks, and live delivery locations |
| Async work | SQS/SNS initially; Kafka only at proven scale | Reliable operational events with lower operational cost |
| Payments | Razorpay adapter | Fits the stated India-oriented launch; isolates provider-specific code |
| Observability | JSON logs, OpenTelemetry-compatible tracing, CloudWatch | Correlated diagnostics across API and workers |

## API and event conventions

```ts
type ApiResponse<T> = {
  success: boolean;
  data: T | null;
  error: { code: string; message: string } | null;
  correlationId: string;
};
```

- REST resources use plural nouns: `/api/v1/restaurants`, `/api/v1/orders`.
- Cursor pagination is the default for discovery/search endpoints.
- Events are past-tense facts, e.g. `OrderCreated`, `PaymentSuccessful`, `RestaurantOrderAccepted`, and include `eventId`, `occurredAt`, and `correlationId`.
- Consumers are idempotent and version event payloads independently.

## Baseline data ownership

The future relational core begins with `users`, `addresses`, `restaurants`, `restaurant_branches`, `menu_categories`, `food_items`, `food_customizations`, `carts`, `cart_items`, `orders`, `order_items`, `payments`, `deliveries`, `coupons`, `reviews`, `notifications`, and `order_status_history`.

Every mutable operational table includes `created_at`, `updated_at`, `created_by`, and `updated_by` where an actor exists. User-generated and moderated records use `deleted_at` for soft deletion. The `orders` snapshot stores price, tax, and item customisation at purchase time; it must never rely on current menu prices for historical totals.

## Risks and guardrails

| Risk | Guardrail |
| --- | --- |
| Duplicate payment callbacks | Signed webhook, unique provider event ID, transactional idempotency record |
| Overselling inventory | Server-side conditional decrement / transaction and expiry-aware cart reservation |
| Unauthorized role access | RBAC policy at gateway and use-case level; Firestore rules during MVP |
| Location privacy | Consent, short retention, restricted access, Redis for live position |
| Vendor food safety | Verification workflow, allergen fields, moderation, auditable updates |
| Early microservice overhead | Keep a modular monolith until independently deployable boundaries are justified |

## Phase 2 entry checklist

- Confirm primary launch city, payment country/currency, and delivery operating model (own fleet vs partner).
- Obtain Firebase project configuration through environment variables.
- Finalise OTP provider and Razorpay merchant onboarding.
- Approve API contract and PostgreSQL migration plan before building auth.
