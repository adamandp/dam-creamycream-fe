# 🍦 CreamyCream

**CreamyCream** is a premium, full-featured e-commerce storefront focused on handcrafted ice cream products. Built with **Next.js 16**, **React 19**, and **Redux Toolkit**, this project showcases a complete shopping experience — from product browsing to checkout — powered by a fully simulated backend using **Mock Service Worker (MSW)**.

🔗 **Live Demo**
[https://dam-creamy-cream.vercel.app/](https://dam-creamy-cream.vercel.app/)

💻 **Source Code**
[https://github.com/adamandp/dam-creamy-cream](https://github.com/adamandp/dam-creamy-cream)

---

## ✨ Features

- 🛍️ **Dynamic Product Showcase**
  High-quality product presentation with interactive carousels powered by _Embla Carousel_

- 🔎 **Advanced Filtering & Search**
  Filter products by category (Vegan, Classic, Milkshake, etc.) and price range

- 🧺 **Persistent Cart System**
  Real-time cart updates (add/remove/update quantity) using **Redux Toolkit**

- 💳 **Multi-step Checkout Flow**
  - Cart summary with pricing breakdown
  - Shipping & courier selection
  - Payment method simulation (E-Wallet, Bank Transfer, OTC)

- 🔌 **Full-Stack Simulation (MSW)**
  Decoupled frontend architecture with a mocked API layer for realistic development

- 🎬 **Smooth Animations**
  Fluid transitions using **Framer Motion** and `tw-animate-css`

---

## 🛠 Tech Stack

### Core

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**

### State Management

- **Redux Toolkit** → Global state (Cart & Checkout)
- **TanStack Query v5** → Server state (Products, API data)

### UI & Styling

- **Tailwind CSS 4**
- **shadcn/ui**
- **Radix UI**

### Data Layer

- **Axios**
- **Mock Service Worker (MSW)**

### Animations

- **Framer Motion**
- **Embla Carousel**

---

## 🚀 Getting Started

### Prerequisites

- Node.js (Latest LTS)
- npm

---

### Installation

```bash
# Clone repository
git clone https://github.com/adamandp/dam-creamy-cream.git

# Navigate to project
cd dam-creamy-cream

# Install dependencies
npm ci

# Run development server
npm run dev
```

App will run on:

```
http://localhost:3000
```

---

## 🐳 Docker Support

```bash
# Build image
docker build --build-arg NEXT_PUBLIC_API_URL=https://api.example.com -t dam-creamy-cream .

# Run container
docker run -p 3000:3000 dam-creamy-cream
```

---

## 📂 Project Structure

```
src/
├── app/          # App Router (route groups, layouts, pages)
├── components/   # UI components & feature components
├── hooks/        # Custom hooks (logic abstraction)
├── lib/          # Core configs (Axios, Redux store, query client)
├── mocks/        # MSW handlers & mock API definitions
├── services/     # API abstraction layer
├── types/        # Global TypeScript types
└── utils/        # Helper functions & formatters
```

---

## 🧠 Architecture Notes

- **Separation of Concerns**
  - TanStack Query → handles all server state (products, API data)
  - Redux Toolkit → handles client state (cart, checkout)

- **MSW as Mock Backend**
  - Simulates real API responses
  - Enables full frontend development without backend dependency
  - Improves testing and developer experience

- **Scalable Structure**
  - Route grouping `(main)` keeps domain separation clean
  - Services layer abstracts API calls for future backend integration

---

## 🚧 Future Improvements

- Integration with real backend services
- Authentication & user session management
- Order history & user dashboard
- Performance optimization (SSR caching, image optimization)

## 🏗 Coding Standards

### 1. State Management Strategy

- **Server State** → Use _TanStack Query_
- **Global Client State** → Use _Redux Toolkit_ (Cart & Checkout only)
- **Local State** → Use `useState` for UI-only interactions

---

### 2. Component Architecture

- Place features under `src/app/(main)/`
- Reusable UI → `src/components/ui/`
- Extract logic >20 lines into `src/hooks/`

---

### 3. Styling Guidelines

- Use **Tailwind CSS 4** utilities
- Follow design tokens (purple/pink theme)
- Always build **mobile-first**

---

## 🌿 Git Workflow

### Commit Convention (Conventional Commits)

```
feat: add e-wallet payment selection
fix: resolve cart duplication issue
refactor: improve checkout state handling
```

---

## 🛠 Validation

Before pushing:

```bash
npm run lint
npm run build
```

## 👤 Author

Developed by **Adam Andana Putra**

---


## API mocking (MSW)

Set `API_MOCKING=enabled` and `NEXT_PUBLIC_API_URL=http://localhost:3001`
in `.env.development` to run the storefront against MSW without a backend.
Use `API_MOCKING=disabled` and the actual API URL for real requests.
Restart the dev server (or rebuild a production artifact) after changing these
variables. The existing production environment configuration is not changed.

The browser worker starts before client queries run. Next.js instrumentation
starts the Node interceptor for server-side requests. Unhandled requests to the
configured API origin fail in mock mode; unrelated asset requests are bypassed.

Mock data is in memory, with a separate store in each runtime. Cart and review
mutations persist within the current runtime until reload or restart. A mock-only
customer token is supplied by the mock-mode Axios client; no actual account is
created and no real authentication credentials are used in mock mode.

The mock shipment quote uses fixture-only location IDs and weight. Real quote
requests are disabled in the checkout until actual origin, destination, and
weight are supplied. Real Accounts Service integration and token refresh are
outside this change.

### Public catalog deployment

Set `NEXT_PUBLIC_CUSTOMER_FEATURES=disabled`, `API_MOCKING=disabled`, and `NEXT_PUBLIC_API_URL` to the deployed remastered API origin before building. Configure that API’s `FRONTEND_ORIGINS` with the frontend origin. Customer-only routes and actions are disabled in this mode; authentication integration must be completed before enabling them again.

### Release verification

Use Node.js 24 LTS and npm. The production build requires an explicit HTTPS API URL or the same-origin /core-service path plus an absolute CORE_SERVICE_URL (loopback HTTP is allowed only for local testing). Production always disables MSW, including when an old deployment sets API_MOCKING=enabled. Customer mode requires a valid Accounts Service URL. Do not put credentials or private keys in any NEXT_PUBLIC variable.

- `npm ci`
- `npm run lint`
- `npm run typecheck`
- `npm audit --omit=dev`
- `npm run test:smoke` — builds the production storefront against an isolated HTTP fixture, starts the standalone output, and checks public content, missing products, disabled routes, and headers. No production credentials required.
- Configure the real remastered backend and database, then run the build with the real API URL. Verify a known product, search results, review reads and browser CORS against that backend before release.

For Vercel, use the Next.js framework preset and npm install command `npm ci`. Local .env files are ignored; configure production environment variables in Vercel before deploying. Production MSW remains disabled regardless of overrides. Keep credentials out of committed environment files.

## Real commerce integration

The storefront can run in either catalog-only or customer mode. In customer mode the
browser obtains customer JWTs through the same-origin `/api/store-auth` proxy,
which isolates the HttpOnly refresh cookie from the Accounts Dashboard session.
Commerce requests go to the remastered Nest API with a Bearer access JWT.
Payment Service and RajaOngkir are called only by the commerce backend.

Required configuration:
- `NEXT_PUBLIC_API_URL`: /core-service for same-origin browser requests, or an absolute commerce backend URL.
- `CORE_SERVICE_URL`: absolute commerce backend URL, required for server rendering and rewrites when using a relative API path.
- `ACCOUNTS_API_URL`: server-side Accounts Service URL.
- `NEXT_PUBLIC_CUSTOMER_FEATURES=enabled`
- `API_MOCKING=disabled`

Configure the storefront origin in the commerce backend CORS allowlist.
For Docker, pass the configured API URLs as build args and CORE_SERVICE_URL (if using a relative API path) and ACCOUNTS_API_URL at runtime.
An old production commerce API is not compatible with this branch.
Set shipping origin, valid destination IDs, and product weights on the backend.
Card payments are not shown until a separate PCI-safe card tokenization UI exists.
OAuth requires a storefront-compatible Accounts OAuth redirect/cookie configuration.

Checkout uses server pricing and a stable UUID Idempotency-Key per retry.
Orders are created unpaid; only provider-confirmed status is shown as paid.
Payment details are fetched from the backend again on refresh. No real payment
is created by the build or smoke tests.

Run `npm run lint -- --quiet`, `npm run typecheck`, `npm run test:smoke`,
before deployment.

### Production routing

The storefront owns https://dam-creamycream.vercel.app. Next.js rewrites
/core-service/*, /accounts-service/*, and /payment-service/* to the
corresponding backend roots. /accounts-dashboard/* preserves the dashboard
base path on the Accounts Dashboard deployment. No /api segment is added.

Configure Accounts Dashboard with NEXT_PUBLIC_BASE_PATH=/accounts-dashboard,
NEXT_PUBLIC_USE_API_PROXY=false, and
NEXT_PUBLIC_API_URL=https://dam-creamycream.vercel.app/accounts-service.
The storefront Accounts API rewrite uses the direct upstream, not
ACCOUNTS_API_URL, which can be the public reverse-proxy URL.
