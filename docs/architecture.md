# FoodFlow Architecture

## Direction

FoodFlow is a multi-sided food delivery platform for customers, restaurants,
delivery partners, and operations staff. This repository starts as a
Firebase-backed local-food MVP and will evolve through well-defined API and
event boundaries; it is **not** being converted into microservices in one
step.

The current web and mobile applications remain the validation surface. The
service layout documented below is the target boundary once order, payment,
and operational traffic justify independently deployable services.

## System context

```mermaid
flowchart LR
  C[Customer app] --> G[API gateway]
  R[Restaurant portal] --> G
  D[Delivery partner app] --> G
  A[Admin portal] --> G
  G --> ID[Identity and access]
  G --> CORE[FoodFlow domain services]
  CORE --> DB[(PostgreSQL)]
  CORE --> CACHE[(Redis)]
  CORE --> BUS[Event bus]
  CORE --> OBJ[Object storage]
  PAY[Razorpay] --> CORE
  MAP[Maps provider] --> CORE
  PUSH[Push notification provider] --> CORE
```

## High-level architecture

```mermaid
flowchart TB
  subgraph Clients
    customer[Customer mobile]
    rider[Delivery mobile]
    restaurant[Restaurant portal]
    admin[Admin portal]
  end
  customer & rider & restaurant & admin --> gateway[Versioned API gateway]
  gateway --> auth[Auth and user boundary]
  gateway --> catalog[Restaurant and menu boundary]
  gateway --> commerce[Cart, order and promotion boundary]
  gateway --> fulfilment[Delivery and location boundary]
  gateway --> operations[Admin, reporting and support boundary]
  commerce --> events[(Domain events)]
  catalog --> events
  fulfilment --> events
  events --> notifications[Notification worker]
  events --> analytics[Analytics pipeline]
  commerce --> postgres[(PostgreSQL)]
  fulfilment --> redis[(Redis: live locations)]
```

## Incremental deployment model

| Stage | Runtime | Persistence | Trigger to progress |
| --- | --- | --- | --- |
| MVP (now) | Next.js, Expo, Firebase Functions | Firestore, Firebase Auth, Storage | Validate local supply and checkout behaviour |
| Modular backend | NestJS modular monolith behind `/api/v1` | PostgreSQL, Redis, Firebase Auth retained | Relational reporting, payment reconciliation, or admin complexity |
| Extracted services | Independently deployed NestJS services | Database-per-service where ownership is stable | Independent scaling/release needs or team ownership requires it |

This avoids premature Kafka, Kubernetes, and service-to-service coupling while
preserving the eventual service boundaries.

## Target service ownership

| Boundary | Owns | Primary communication |
| --- | --- | --- |
| Identity | OTP, sessions, roles, user profile | REST / token verification |
| Restaurant & menu | Restaurant profile, branches, menu, availability | REST; `MenuAvailabilityChanged` |
| Cart & promotion | Cart, price quote, coupon eligibility | REST |
| Order | Immutable order snapshot and lifecycle | REST; publishes order events |
| Payment | Payment intent, webhook verification, refunds | Webhooks; publishes payment events |
| Delivery & location | Assignment, delivery lifecycle, current coordinates | REST/WebSocket; publishes delivery events |
| Notification | Push, SMS, email delivery records | Consumes events |
| Admin & analytics | Moderation, reports, aggregates | Read models and events |

## Cross-cutting rules

- All external APIs are versioned under `/api/v1` and return the documented success/error envelope.
- JWT access tokens are short lived; refresh tokens rotate and are revoked on reuse or logout.
- Every request carries `X-Correlation-ID`; logs, events, and error responses include it.
- Controllers only validate and delegate. Domain logic lives in use cases and repositories hide persistence details.
- Payment webhooks use signature verification and an idempotency key. A duplicate webhook must be a successful no-op.
- Live rider coordinates are held in Redis and emitted over WebSocket; sampled milestones, not every coordinate, are persisted.

## Order state machine

```mermaid
stateDiagram-v2
  [*] --> CART
  CART --> ORDER_PLACED
  ORDER_PLACED --> PAYMENT_PENDING
  PAYMENT_PENDING --> PAYMENT_SUCCESS
  PAYMENT_PENDING --> PAYMENT_FAILED
  PAYMENT_SUCCESS --> RESTAURANT_ACCEPTED
  PAYMENT_SUCCESS --> RESTAURANT_REJECTED
  RESTAURANT_ACCEPTED --> PREPARING
  PREPARING --> READY_FOR_PICKUP
  READY_FOR_PICKUP --> DELIVERY_ASSIGNED
  DELIVERY_ASSIGNED --> PICKED_UP
  PICKED_UP --> OUT_FOR_DELIVERY
  OUT_FOR_DELIVERY --> DELIVERED
  ORDER_PLACED --> CUSTOMER_CANCELLED
  PAYMENT_SUCCESS --> CUSTOMER_CANCELLED
  RESTAURANT_ACCEPTED --> RESTAURANT_CANCELLED
  DELIVERY_ASSIGNED --> DELIVERY_FAILED
```

Only the Order domain can transition this state machine. Every transition is validated, recorded in `order_status_history`, and published as a domain event.
