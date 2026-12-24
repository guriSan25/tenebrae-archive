# NOCTURNE — Global Archive of Gothic & Deep Art

> Bilingual (*ES / EN*) Modern-Vintage digital art gallery and curatorial archive dedicated to **gothic painting, chiaroscuro, dark romanticism, symbolism, and global nocturnal art** — built with verified **CC0 Public Domain** masterpieces from *The Art Institute of Chicago*.

## Architecture: Feature-Based Modular Monolith (`camelCase`)

Every business domain under `src/modules/` owns its own controlled layers (`model`, `services`, `store`, `hooks`, `utils`, `components`, `views`, and a single public `index.ts` barrel):

```text
src/
├── modules/
│   ├── artworks/       # Global catalogue, multi-facet filters, pagination, curatorial magnifier
│   ├── collections/    # My Atelier curatorial rooms (Zustand persist + /api/v1/collections)
│   ├── exhibitions/    # Temporary shows, Zod-validated booking & printable vintage ticket pass
│   ├── editorial/      # Chiaroscuro Hero showcase & Art Journal essays
│   └── legal/          # Law 8968 CR / GDPR privacy, terms, cookies & CC0 museum attribution
├── shared/             # Design tokens (Chiaroscuro / Parchment), reusable UI, skeletons, i18n, HTTP client
└── app/                # Thin App Router pages + /api/v1/* REST endpoints
```

## Tech Stack
- **Frontend:** Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Framer Motion, Zustand, Lucide React, `next-themes`
- **Backend & Database:** REST API `/api/v1` (standardized JSON envelopes, real pagination, Zod validation, sliding-window rate limiter), **Prisma ORM + PostgreSQL 16**
- **Quality & Deployment:** Vitest unit tests, ESLint 9, Docker Compose (PostgreSQL), Railway ready (`railway.json`)

## Local Setup (with PostgreSQL via Docker)

```powershell
# 1. Start PostgreSQL 16 locally
docker compose up -d

# 2. Generate Prisma Client, push schema & seed 18 CC0 artworks + exhibitions + essays
npm run db:setup

# 3. Start development server
npm run dev
```

Open `http://localhost:3000/es` (or `/en`).

## Quality Gates

```powershell
npm run typecheck
npm test
npm run lint
```

## Legal & Public Domain Notice
All historical artworks displayed in **NOCTURNE** are verified **CC0 1.0 Public Domain** via *The Art Institute of Chicago Open Access* with direct provenance links. This is a non-commercial educational and engineering showcase.
