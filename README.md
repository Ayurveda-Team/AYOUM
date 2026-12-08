# AYOUM Monorepo

**One Ecosystem. One Revolution.**  
*The Operating System for Global Preventive Wellness.*

## Architecture

```
AYOUM/
├── apps/
│   ├── web/        # React 19 + Vite + Tailwind v4 + Framer Motion + Scroll-driven Banyan Canvas
│   └── api/        # Express API scaffold + Repository pattern + Prisma schema (DB-ready)
└── packages/
    └── shared/     # Shared TypeScript contracts & Zod validation schemas (@ayoum/shared)
```

## Quick Start

```bash
# 1. Install workspace dependencies
pnpm install

# 2. Run both frontend (5173) and API scaffold (4000)
pnpm dev

# 3. Run frontend only (includes automatic preview fallback if API is offline)
pnpm dev:web

# 4. Typecheck & build all packages
pnpm typecheck
pnpm build
```

## Connecting PostgreSQL & Full Backend Later

The monorepo is structured so the database and production backend can be plugged in without changing frontend components:

1. **Shared Contracts (`packages/shared/src/contracts.ts`)** — Single source of truth for Waitlist, Vaidya, ClinicOS, and AyurCoach payloads.
2. **Prisma Schema (`apps/api/prisma/schema.prisma`)** — Ready-to-migrate PostgreSQL models for `WaitlistLead`, `VaidyaApplication`, `ClinicPartnerApplication`, `WellnessProgram`, and `PlantPointLedger`.
3. **Repository Boundary (`apps/api/src/repositories/ecosystem.repository.ts`)** — Currently uses `InMemoryEcosystemRepository`. Implement `PrismaEcosystemRepository` conforming to `IEcosystemRepository` and pass it into `createApp(...)`.
