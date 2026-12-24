# TENEBRAE — Sanctuary of Gothic & Chiaroscuro Art

> Bilingual (**ES / EN**) editorial museum and digital curatorial archive devoted to **gothic painting, baroque chiaroscuro, symbolism, and dark surrealism** — architected as a **Feature-Based Modular Monolith** with Next.js 15, React 19, TypeScript, Framer Motion, Zustand, Prisma ORM, and PostgreSQL 16.

---

## Architectural Blueprint

**TENEBRAE** enforces strict separation of concerns across domain modules (`src/modules/*`), shared cross-cutting primitives (`src/shared/*`), and a thin Next.js App Router transport layer (`src/app/*`). Every module owns its own bounded internal hierarchy using strict **`camelCase`** file naming and exposes a single public barrel (`index.ts`):

```text
src/
├── app/                                # Thin HTTP & App Router shell (framework-reserved filenames only)
│   ├── [locale]/                       # Bilingual SSG/SSR routes (es | en) + velvety template transitions
│   │   ├── archive/                    # Permanent Collection + [slug] full-bleed Viewing Chamber
│   │   ├── masters/                    # Masters of Shadow + split monograph exhibit
│   │   ├── exhibitions/                # Exhibition Halls + split pass chamber
│   │   ├── journal/                    # Curatorial Journal + drop-cap monograph reader
│   │   ├── atelier/                    # Private Atelier curatorial rooms & artwork picker
│   │   └── legal/[doc]/                # Law 8968 CR / GDPR Privacy, Terms, Cookies, CC0 Attribution
│   └── api/v1/                         # Versioned REST API (standardized JSON envelopes, Zod, rate limiting)
│       ├── artworks/                   # Paginated catalogue + [slug] detail
│       ├── masters/                    # Critical lineage dossiers
│       ├── exhibitions/                # Active halls + live seat counts
│       ├── reservations/               # Server-validated exhibition passes (TEN-*)
│       ├── collections/                # Private Atelier persistence
│       └── health/                     # Service & PostgreSQL circuit-breaker probe
│
├── modules/                            # Feature-Based Modular Monolith (strict camelCase)
│   ├── artworks/
│   │   ├── model/                      # artworkTypes.ts, artworkSchema.ts
│   │   ├── services/                   # artworksRepository.ts, artworksApi.ts
│   │   ├── store/                      # useArtworksFilterStore.ts
│   │   ├── hooks/                      # useArtworksCatalog.ts
│   │   ├── utils/                      # artworkFormatters.ts
│   │   ├── components/                 # archiveFilterBar.tsx, artworkCard.tsx, artworkMagnifier.tsx
│   │   ├── views/                      # archiveCatalogView.tsx, artworkDetailView.tsx
│   │   └── index.ts                    # Public module barrel
│   ├── collections/                    # Private Atelier rooms, mosaics & slide-over artwork picker
│   ├── editorial/                      # Weeping Mater Dolorosa Hero, Illuminated Manifesto, Cinematic Reel, Journal
│   ├── exhibitions/                    # Halls, bespoke date/time booking chamber & collectible perforated ticket pass
│   ├── masters/                        # Historical & contemporary lineage (Beksiński, Suguru Tanaka, Piranesi, Zurbarán)
│   └── legal/                          # Law 8968 CR / GDPR consent store, discreet privacy slip & legal docs
│
├── shared/                             # Cross-cutting design system & infrastructure
│   ├── components/                     # Navbar, Footer, PenumbraCanvas (60fps), EditorialSelect, EditorialDatePicker, Skeletons, Toasts
│   ├── hooks/                          # useDebounce.ts
│   ├── i18n/                           # Bilingual locale config & typed ES/EN dictionaries
│   ├── services/                       # prismaClient.ts (circuit-breaker), apiEnvelope.ts, httpClient.ts
│   ├── store/                          # useToastStore.ts
│   └── utils/                          # cn.ts, rateLimit.ts
│
└── __tests__/                          # Vitest unit test suites (schemas, queries, lineage, i18n & legal)
```

---

## Core Engineering & Craft Highlights

- **Bespoke Zero-Native-Chrome UI System:** Custom animated `EditorialSelect`, bilingual obsidian-gold `EditorialDatePicker`, tactile booking controls, custom obsidian scrollbar, and permanent `#050505` Chiaroscuro palette paired with `Cinzel Decorative`, `Bodoni Moda`, `Cinzel`, and `Instrument Sans`.
- **Interactive Scroll Choreography & Live Atmosphere:**
  - Authentic 17th-century Public Domain *Mater Dolorosa* Hero with anatomically calibrated scroll-driven tears (`useScroll` + `useSpring`).
  - Live 60fps HTML5 `PenumbraCanvas` generating organic drifting gothic mist and rising ash motes with subtle cursor halo.
  - Scroll-illuminated word-by-word *Tenebrae* manifesto and a 6-frame Ken Burns dark-art cinematic film reel.
- **Resilient Full-Stack Data Layer:** PostgreSQL 16 + Prisma ORM with automatic circuit-breaker fallback (`prismaClient.ts`) so the gallery stays responsive even during cold starts or offline builds.
- **Zero-Copyright-Risk Legal Architecture:**
  - Verified **CC0 1.0 Public Domain** museum works (*The Art Institute of Chicago* & *Royal Collection*) with scholarly provenance links.
  - Original TENEBRAE dark surrealism oil studies.
  - Strictly editorial critical dossiers with copyright-safe veiled atmospheric canvases and direct museum archive links for contemporary/protected artists (*Zdzisław Beksiński* — Historical Museum in Sanok; *Suguru Tanaka* — official archive).
  - Full compliance with Costa Rica **Law No. 8968 (PRODHAB)** & **GDPR** (consent preferences, zero ad trackers, explicit form opt-in, honeypot + API sliding-window rate limiting).

---

## Local Development (PostgreSQL 16 via Docker)

```powershell
# 1. Start PostgreSQL 16 container (mapped to localhost:5433)
docker compose up -d

# 2. Generate Prisma Client, push schema & seed artworks, exhibitions, and essays
npm run db:setup

# 3. Start Next.js 15 dev server
npm run dev
```

Open `http://localhost:3000/es` (Spanish) or `http://localhost:3000/en` (English).

---

## Verification & Quality Gates

```powershell
npm run typecheck   # Strict TypeScript compiler check
npm test            # Vitest unit suites
npm run lint        # ESLint 9 + Next.js rules
npm run build       # Prisma generate + Next.js production build
```

---

## Author

Designed & engineered by **[Grimaldi Solano](https://grimaldi-portfolio-v2-production.up.railway.app/es)** — Software Engineering & Business Informatics (UCR).
