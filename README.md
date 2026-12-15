# Cartly

[![CI](https://github.com/AmoryMeow/nextjs-ecommerce/actions/workflows/ci.yml/badge.svg)](https://github.com/AmoryMeow/nextjs-ecommerce/actions/workflows/ci.yml)

A small online store built with the Next.js App Router: a product catalog, a cookie-based cart, Stripe Checkout and a password-protected admin panel.

**Live demo:** [cartly-store.vercel.app](https://cartly-store.vercel.app). Payments run in Stripe test mode: use the card `4242 4242 4242 4242` with any future date and any CVC. No real money is charged.

## Screenshots

| Catalog with filters                                                        | Cart                                                                |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| ![Catalog filtered to products in stock](docs/screenshots/catalog.png)      | ![Cart with two products](docs/screenshots/cart.png)                |
| **Stripe Checkout (test mode)**                                             | **Admin: orders**                                                   |
| ![Stripe Checkout filled with the test card](docs/screenshots/checkout.png) | ![Admin order list with status filters](docs/screenshots/admin.png) |

## Performance

Lighthouse 13.6 on the live site with mobile emulation (December 2026).

**Home page**

![Lighthouse scores for the home page: performance 99, accessibility 100, best practices 100, SEO 100](docs/screenshots/lighthouse-home.png)

**Product page**

![Lighthouse scores for a product page: performance 98, accessibility 100, best practices 100, SEO 100](docs/screenshots/lighthouse-product.png)

## Features

- **Home page** with categories, featured products and a product collage, prerendered from cached data
- **Catalog** with search, category and in-stock filters kept in the URL
- **Product pages**, prerendered and cached, with Open Graph and JSON-LD metadata and related products
- **Quick view**: a product opens in a modal over the catalog (parallel + intercepting routes); a direct link or reload shows the full page
- **Cart** stored in a cookie, updated with Server Actions and optimistic UI
- **Checkout** through Stripe Checkout (test mode) with shipping address and phone collection
- **Order lifecycle**: an order is saved as `pending` when checkout starts; a signed webhook marks it `paid` or `expired` (with a fallback when the customer returns to the store)
- **Order emails** built with React Email and sent through Resend after the response (`after()`): a confirmation after payment and a shipping notice with the tracking number
- **Admin panel** behind a login: edit products, filter orders by status, move paid orders through `processing → shipped → delivered`; shipping requires a tracking number
- **SEO**: `robots.txt`, `sitemap.xml`, canonical URLs

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, Cache Components, Partial Prefetching, Server Actions, Proxy, parallel and intercepting routes)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org) (strict mode)
- [PostgreSQL](https://www.postgresql.org) 17 with [Drizzle ORM](https://orm.drizzle.team)
- [Stripe](https://stripe.com) Checkout and webhooks
- [Resend](https://resend.com) and [React Email](https://react.email) for order emails
- [Zod](https://zod.dev) for form validation
- [jose](https://github.com/panva/jose) for signed session cookies (JWT)
- [CSS Modules](https://nextjs.org/docs/app/getting-started/css#css-modules)
- [Vitest](https://vitest.dev) for unit tests, [Playwright](https://playwright.dev) for end-to-end tests
- [ESLint](https://eslint.org), [Prettier](https://prettier.io) with sorted imports
- GitHub Actions for CI
- [Vercel](https://vercel.com) hosting with a [Neon](https://neon.tech) Postgres database

## Getting started

### Prerequisites

- Node.js 22.12 or later, npm 10 or later
- [Docker](https://www.docker.com) for the local database
- A free [Stripe](https://dashboard.stripe.com/register) account (sandbox) and the [Stripe CLI](https://docs.stripe.com/stripe-cli) — only needed for checkout

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` from the template and fill in the values (see [Environment variables](#environment-variables)):

   ```bash
   cp .env.example .env.local
   ```

3. Start Postgres, create the tables and add the demo products:

   ```bash
   npm run db:up
   npm run db:migrate
   npm run db:seed
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). The admin panel is at [/admin](http://localhost:3000/admin), the password is `ADMIN_PASSWORD`.

### Checkout locally

Stripe can't reach `localhost`, so the Stripe CLI forwards webhook events to the app. Keep it running in a second terminal:

```bash
stripe login
stripe listen --events checkout.session.completed,checkout.session.expired --forward-to localhost:3000/api/stripe/webhook
```

Copy the printed `whsec_…` secret into `STRIPE_WEBHOOK_SECRET` and restart `npm run dev`. Pay with the test card `4242 4242 4242 4242`, any future date and any CVC.

An unpaid Checkout Session expires after 30 minutes. To test the `expired` status without waiting, expire it by hand (the id is in the order's `stripe_session_id`):

```bash
stripe checkout sessions expire cs_test_...
```

### Environment variables

| Variable                | Description                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`          | Postgres connection string. The default matches `compose.yaml`                                                      |
| `ADMIN_PASSWORD`        | Password for the admin panel                                                                                        |
| `SESSION_SECRET`        | Random string that signs the session cookie                                                                         |
| `STRIPE_SECRET_KEY`     | Stripe secret key (`sk_test_…` in the sandbox)                                                                      |
| `STRIPE_WEBHOOK_SECRET` | Webhook signing secret (`whsec_…`), printed by `stripe listen` locally                                              |
| `SITE_URL`              | Public base URL of the site, used for Stripe redirects, the sitemap and canonical links                             |
| `RESEND_API_KEY`        | Optional. [Resend](https://resend.com) API key for order emails; without it emails are skipped                      |
| `EMAIL_FROM`            | Sender, e.g. `Cartly <onboarding@resend.dev>`. Without your own domain Resend delivers only to your account's email |

`.env.local` is ignored by git. Never commit real keys.

## Scripts

| Command                | Description                                         |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Start the development server                        |
| `npm run build`        | Create a production build (needs the database)      |
| `npm start`            | Serve the production build                          |
| `npm run lint`         | Run ESLint                                          |
| `npm run typecheck`    | Run the TypeScript compiler (no emit)               |
| `npm run format`       | Format all files with Prettier                      |
| `npm run format:check` | Check formatting without writing                    |
| `npm test`             | Run unit tests once                                 |
| `npm run test:watch`   | Run unit tests in watch mode                        |
| `npm run test:e2e`     | Build the app and run Playwright tests on port 3100 |
| `npm run test:e2e:ui`  | Run Playwright tests in the UI mode                 |
| `npm run db:up`        | Start the local Postgres container                  |
| `npm run db:generate`  | Generate a migration from changes in `db/schema.ts` |
| `npm run db:migrate`   | Apply pending migrations                            |
| `npm run db:seed`      | Replace the products with the demo data             |
| `npm run db:studio`    | Open Drizzle Studio to browse the database          |
| `npm run email:dev`    | Preview the email templates on port 3300            |

Before the first `npm run test:e2e`, install the browser once with `npx playwright install chromium`.

## Deployment

The app is deployed on **Vercel**, with the database on **Neon** (Postgres 17). Both run in Frankfurt (`fra1` / `aws-eu-central-1`) so database queries stay fast.

- **Continuous deployment.** Vercel is connected to this GitHub repository. Every push to `main` creates a production deployment; pushes to other branches and pull requests get preview deployments on their own URLs.
- **CI** runs separately in GitHub Actions on every push and pull request: lint, types, formatting, unit tests and Playwright tests against a throwaway Postgres.
- **Environment variables** are set in Vercel (Project → Settings → Environment Variables), with production values that differ from local ones. After changing a variable, redeploy for it to take effect.
- **Stripe webhook.** An event destination in the Stripe dashboard sends `checkout.session.completed` and `checkout.session.expired` to `https://cartly-store.vercel.app/api/stripe/webhook`. Its signing secret is `STRIPE_WEBHOOK_SECRET` in Vercel. The API key and the webhook must belong to the same Stripe sandbox.

### Database migrations in production

Migrations are not applied automatically. When a commit adds a migration, apply it to Neon **before** pushing, so the new code never runs against an old schema:

```bash
DATABASE_URL='<Neon pooled connection string>' npm run db:migrate
```

Preview deployments use the same Neon database as production.

## Project structure

```
src/
  app/
    (shop)/          # Storefront: catalog, product pages, cart, checkout
    admin/           # Admin panel: products and orders
    login/           # Admin login
    api/stripe/      # Stripe webhook (Route Handler)
    robots.ts, sitemap.ts
  components/        # UI components, each with its CSS Module
  db/                # Drizzle schema, client and seed data
  emails/            # React Email templates (preview with `npm run email:dev`)
  lib/               # Server Actions, data access and pure helpers
    auth/            # Session cookie and admin login
    cart/            # Cart cookie and cart actions
    checkout/        # Stripe Checkout session
    orders/          # Order queries, status changes and admin actions
    products/        # Product queries, validation and actions
  proxy.ts           # Redirects guests away from /admin
drizzle/             # SQL migrations (committed)
e2e/                 # Playwright tests
docs/screenshots/    # Images used in this README
```

Unit tests live next to the code they test (`*.test.ts`). Imports from `src/` use the `@/*` alias, e.g. `import { db } from "@/db"`.
