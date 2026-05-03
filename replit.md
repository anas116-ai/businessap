# LocalConnect Pro

A full-stack hyper-local business ecosystem platform designed for small-town India. Connects job seekers, employers, businesses, service providers, buyers, and sellers within a community.

## Architecture

### Monorepo Structure (pnpm workspaces)
- `artifacts/localconnect` — React + Vite frontend (port 25433, preview path `/`)
- `artifacts/api-server` — Express 5 API server (port 8080, serves `/api`)
- `lib/db` — Drizzle ORM schemas + PostgreSQL client
- `lib/api-spec` — OpenAPI spec + Orval codegen
- `lib/api-client-react` — Generated React Query hooks
- `lib/api-zod` — Generated Zod validation schemas

### Stack
- **Frontend**: React 18, Vite, TypeScript, TanStack Query, wouter routing, shadcn/ui, Tailwind CSS v4, framer-motion
- **Backend**: Express 5, Node.js, TypeScript (esbuild bundled)
- **Database**: PostgreSQL via `@workspace/db` (Drizzle ORM)
- **Auth**: Stub auth via `x-user-id` header; mock AuthContext in frontend

### Theme
motion.ai-inspired gradient design. Saffron/Orange primary, warm cream background (`--background`). Fonts: Bricolage Grotesque (font-display) + Inter. Sidebar always dark (bg-sidebar). All pages use `space-y-6`, `rounded-2xl/3xl` cards, `card-hover`, consistent PageHeader with gradient banners.

## UI Design System (May 2026)
- **PageHeader**: `title, subtitle, icon, gradient, action` props. Gradients: orange/blue/green/purple/pink/indigo/teal/amber
- **Stats strips**: `grid grid-cols-N divide-x divide-border/60 bg-card border border-border/80 rounded-2xl overflow-hidden shadow-sm`
- **Category grids**: `grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3` with `min-h-[120px]` emoji tiles
- **Filter chips**: `h-8 px-3.5 rounded-full text-xs font-semibold` — primary when active, muted when not
- **Mock user**: Aarav Patel, Guntur, Andhra Pradesh (`src/lib/auth.tsx`), x-user-id: seed-employer-1

## Modules

| Module | Frontend Path | API Prefix |
|---|---|---|
| Dashboard | `/` | `/api/dashboard/*` |
| Jobs | `/jobs` | `/api/jobs`, `/api/applications/*`, `/api/my/jobs`, `/api/my/applications` |
| Businesses | `/businesses` | `/api/businesses` |
| Products | `/products` | `/api/products` |
| Services | `/services` | `/api/services`, `/api/my/bookings` |
| Properties | `/properties` | `/api/properties` |
| Events | `/events` | `/api/events` |
| Announcements | `/announcements` | `/api/announcements` |
| Reviews | (inline) | `/api/reviews/:userId` |
| Auth/Profile | `/profile`, `/login`, `/register` | `/api/auth/me` |

## Database Schema

Tables: `users`, `user_roles`, `user_locations`, `jobs`, `applications`, `business_profiles`, `products`, `services`, `bookings`, `properties`, `events`, `announcements`, `reviews`

Enums: `gender`, `role_type`, `job_category`, `job_status`, `pay_type`, `work_type`, `application_status`, `business_category`, `product_category`, `product_condition`, `service_category`, `location_type`, `booking_status`, `payment_status`, `property_type`, `listing_type`, `furnishing_type`, `property_status`, `event_type`, `event_status`, `announcement_type`, `review_type`

## Key Conventions

- `lib/api-zod/src/index.ts` must ONLY export `export * from "./generated/api"` — orval regenerates this file and adding other exports causes TS2308 duplicate export errors.
- Codegen: `pnpm --filter @workspace/api-spec run codegen` (run from workspace root)
- DB push: `pnpm --filter @workspace/db run push`
- Never use `console.log` in server code — use `req.log` in handlers, `logger` from `./lib/logger` elsewhere.
- Auth: `x-user-id` request header for all protected routes. Frontend mock user: `seed-employer-1`.
- Array columns use PostgreSQL array syntax in raw SQL seeds (e.g., `'{value1,value2}'::text[]`)

## Seed Data

10 seeded users with IDs: `seed-admin-1`, `seed-employer-1`, `seed-employer-2`, `seed-worker-1`, `seed-worker-2`, `seed-provider-1`, `seed-provider-2`, `seed-seller-1`, `seed-customer-1`, `seed-customer-2`

District focus: Guntur, Andhra Pradesh (Narasaraopet area)

## Running / Workflows

- API Server: `pnpm --filter @workspace/api-server run dev`
- Frontend: `pnpm --filter @workspace/localconnect run dev`
- DB schema push: `pnpm --filter @workspace/db run push`
