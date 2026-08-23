# FoodFlow (current repository: Home Food Better Life)

An incremental food-delivery platform foundation. The current implementation is a low-cost MVP for a local homemade-food marketplace; the architecture is being expanded under the FoodFlow product direction.

Vendors can publish food they prepared today with price, available quantity, quality notes, pickup details, and delivery options. Buyers can discover nearby food, book it, pay online, and either collect it themselves or pay a clearly shown delivery charge.

## Architecture and roadmap

The Phase 1 product requirements, decisions, system context, high-level architecture, data ownership, and risk controls are documented in [`docs/phase-1-foundation.md`](docs/phase-1-foundation.md) and [`docs/architecture.md`](docs/architecture.md).

The app is intentionally not being turned into a complete microservice platform at once. It validates the marketplace first, then introduces a modular backend and extracts services only when justified.

## Current MVP stack

- Web: Next.js or React web app
- Mobile: Expo React Native app
- Backend now: Firebase Auth, Firestore, Storage, Cloud Functions
- Backend later: Node.js API with PostgreSQL for relational order/payment reporting
- Payments: Razorpay or Stripe, selected by launch country

## Why Firebase First

Firebase keeps the first version simple and low-cost:

- Auth handles phone/email login.
- Firestore supports fast vendor/menu/order reads.
- Storage handles food and vendor photos.
- Cloud Functions can handle payment webhooks and order status updates.
- The app can later add a Node.js + PostgreSQL backend without changing the user experience.

## Project Structure

```text
home-food-better-life/
  apps/
    web/          Web app starter
    mobile/       Mobile app starter
  firebase/       Firestore and Storage rules drafts
  packages/
    shared/       Shared TypeScript models
  docs/           Product, data, and architecture notes
```

## MVP Features

- Vendor registration and profile
- Vendor food upload for today's menu
- Buyer food browsing by location and availability
- Booking and checkout with no hidden charges
- Pickup or paid delivery selection
- Online payment status tracking
- Order lifecycle tracking
- Ratings and reviews after completion

## First Build Milestones

1. Build Firebase project and configure Auth, Firestore, Storage.
2. Implement shared data models.
3. Build vendor dashboard and food upload form.
4. Build buyer food feed and food details page.
5. Build checkout summary with visible platform and delivery charges.
6. Add payment integration and webhook handling.
7. Add order status updates and buyer/vendor notifications.

## Local Setup

Install dependencies after choosing final package versions:

```bash
npm install
```

Run the web app:

```bash
npm run web:dev
```

Run the mobile app:

```bash
npm run mobile:start
```

Copy `apps/web/.env.example` to `apps/web/.env.local` and fill in Firebase values before connecting to a real Firebase project.

## CI/CD

GitHub Actions workflows live in `.github/workflows/`:

- `ci.yml` runs typechecks and the web production build on every push and pull request.
- `deploy-web.yml` deploys the static web export to Firebase Hosting on `main`.
- `mobile-build.yml` runs the mobile typecheck and starts an Expo EAS production build on `main`.

Required secrets:

- `FIREBASE_PROJECT_ID`
- `FIREBASE_SERVICE_ACCOUNT_HOME_FOOD_BETTER_LIFE`
- `EXPO_TOKEN`

The web app is configured for static export so Firebase Hosting can serve it directly.
