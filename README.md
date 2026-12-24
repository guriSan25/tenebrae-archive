<div align="center">
  <img src="./docs/tenebrae-readme-banner.svg" alt="TENEBRAE — Sanctuary of Gothic & Chiaroscuro Art" width="100%" />

  <br />

  <p>
    <a href="https://tenebrae-gallery.up.railway.app/es">
      <img src="https://img.shields.io/badge/EXPLORAR_EN_VIVO-tenebrae--gallery.up.railway.app-D2B068?style=for-the-badge&logo=railway&logoColor=050505" alt="Explorar TENEBRAE en vivo" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js_15-App_Router-050505?style=for-the-badge&logo=nextdotjs&logoColor=F3EDE4" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-050505?style=for-the-badge&logo=typescript&logoColor=D2B068" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-050505?style=for-the-badge&logo=tailwindcss&logoColor=D2B068" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/PostgreSQL_16-Prisma_ORM-050505?style=for-the-badge&logo=postgresql&logoColor=7CA38C" alt="PostgreSQL 16 + Prisma" />
    <img src="https://img.shields.io/badge/Vitest-10%2F10_Passing-050505?style=for-the-badge&logo=vitest&logoColor=7CA38C" alt="Vitest" />
  </p>

  <p>
    <strong>Santuario digital bilingüe (ES / EN)</strong> dedicado al arte gótico, el claroscuro barroco, el simbolismo y el surrealismo oscuro.<br />
    Diseñado con estética editorial oscura de museo y construido como un <strong>Monolito Modular orientado a dominios</strong> listo para producción.
  </p>
</div>

---

## Dirección Visual & Experiencia de Usuario

**TENEBRAE** rompe con las plantillas genéricas tipo SaaS para comportarse como una **sala de exhibición nocturna**:

- **Hero Cinematográfico Vivo:** *Mater Dolorosa* barroca del siglo XVII (Dominio Público, *Royal Collection*) emergiendo sin bordes sobre negro obsidiana (`#050505`) con **lágrimas calibradas al píxel conectadas al scroll** (`useScroll` + `useSpring`) y un **lienzo procedural a 60fps** (`PenumbraCanvas`) que dibuja niebla orgánica, halo lunar y cenizas doradas flotantes.
- **Narrativa Editorial en 5 Actos:**
  1. *Apertura* — *Mater Dolorosa* + `TENEBRAE` tallado en `Cinzel Decorative` y tipografía translúcida sobria.
  2. *El Manifiesto* — Raíz latina de *tenebrae* iluminándose palabra por palabra con el scroll.
  3. *Secuencia Cinematográfica* — Proyección horizontal *Ken Burns* de 6 obras oscuras con cinta interactiva de fotogramas.
  4. *Obras en Penumbra & Maestros* — Galerías sin marcos con ritmo asimétrico y revelados suaves.
  5. *Salas & Bitácora* — Índice curatorial limpio y pie de página minimalista.
- **Cero Controles Nativos del Navegador:** desplegables propios (`EditorialSelect`), calendario bilingüe en obsidiana y oro (`EditorialDatePicker`), horarios táctiles animados, scrollbar personalizado (`5px`) y **tiquete físico perforado coleccionable** con sello grabado y código de barras vectorial único (`TEN-...`).
- **Salas Divididas a Pantalla Completa:** contemplación de obras sin marco con lupa curatorial de pincelada, monografías deslizables de maestros (con lienzos velados libres de riesgo legal para artistas con derechos vigentes) y lector de ensayos con letra capital dorada (*drop cap*) y barra de progreso de lectura.

---

## Arquitectura — Monolito Modular (`camelCase`)

Todo el proyecto sigue una **arquitectura modular por dominio de negocio**, manteniendo el enrutador de Next.js (`src/app`) como una capa delgada de transporte y aislando cada módulo en `src/modules/` detrás de su propio barrel público (`index.ts`).

```mermaid
flowchart TB
    subgraph Transport["Capa de Transporte · src/app"]
        Pages["App Router Bilingüe<br/>/[locale]/{archive,masters,exhibitions,journal,atelier,legal}"]
        API["REST API Versionada<br/>/api/v1/{artworks,masters,exhibitions,reservations,collections,health}"]
    end

    subgraph Domains["Monolito Modular por Dominio · src/modules/*"]
        M1["artworks<br/>Catálogo · Filtros · Lupa"]
        M2["masters<br/>Linaje · Monografías · Dossiers"]
        M3["exhibitions<br/>Salas · Reservas · Tiquete TEN-*"]
        M4["editorial<br/>Hero · Manifiesto · Reel · Bitácora"]
        M5["collections<br/>Mi Atelier · Salas Privadas"]
        M6["legal<br/>Ley 8968 CR · GDPR · CC0"]
    end

    subgraph Shared["Infraestructura Compartida · src/shared"]
        UI["Design System & UI<br/>PenumbraCanvas · Select · DatePicker · Skeletons · Toasts"]
        Core["Servicios Base<br/>prismaClient (circuit-breaker) · apiEnvelope · rateLimit · i18n"]
    end

    subgraph Data["Persistencia"]
        PG[("PostgreSQL 16<br/>Prisma ORM")]
        Seed["Curated Fallback Seed<br/>Resiliencia ante desconexión"]
    end

    Pages --> Domains
    API --> Domains
    Domains --> Shared
    Core --> PG
    Core -. "Circuit-Breaker Fallback" .-> Seed
```

### Contrato Interno por Módulo

Cada dominio en `src/modules/<dominio>/` organiza sus responsabilidades en capas predecibles con nomenclatura estricta en **`camelCase`** (reservando solo los nombres obligatorios del framework en `src/app/` y `prisma/`):

| Capa | Responsabilidad | Ejemplos reales |
| :--- | :--- | :--- |
| `model/` | Tipos TypeScript estrictos y esquemas de validación **Zod** | `artworkTypes.ts`, `artworkSchema.ts`, `reservationSchema.ts` |
| `services/` | Acceso a datos Prisma/fallback y clientes HTTP tipados | `artworksRepository.ts`, `mastersRepository.ts`, `reservationsApi.ts` |
| `store/` | Estado modular con **Zustand** (con `persist` donde aplica) | `useArtworksFilterStore.ts`, `useCollectionsStore.ts`, `useBookingStore.ts` |
| `hooks/` | Orquestación de ciclo de vida, debounce y sincronización cliente | `useArtworksCatalog.ts`, `useCuratorSession.ts` |
| `utils/` | Funciones puras testeables (formato, códigos, tokens) | `artworkFormatters.ts`, `generateTicketCode.ts`, `formatEssayDate.ts` |
| `components/` | Piezas visuales cohesionadas del dominio | `artworkMagnifier.tsx`, `cinematicReelShowcase.tsx`, `vintageTicketPass.tsx` |
| `views/` | Pantallas completas compuestas consumidas por `src/app` | `homeGalleryView.tsx`, `archiveCatalogView.tsx`, `myAtelierView.tsx` |
| `index.ts` | Frontera pública única del módulo (barrel export) | `@/modules/artworks`, `@/modules/exhibitions`, `@/modules/masters` |

---

## Estructura del Repositorio

```text
src/
├── app/
│   ├── [locale]/                   # Rutas bilingües SSG/SSR (es | en) + template.tsx
│   ├── api/v1/                     # Endpoints REST con sobres JSON uniformes y rate-limit
│   ├── not-found.tsx               # Vista 404 animada (Escalinata hacia el Abismo)
│   └── error.tsx                   # Error boundary animado (El Velo del Monolito)
├── modules/
│   ├── artworks/                   # Catálogo paginado, filtros multifaceta y cámara sin marco
│   ├── collections/                # Mi Atelier: salas visuales con mosaico y selector lateral
│   ├── editorial/                  # Hero llorando con scroll, manifiesto, reel y bitácora
│   ├── exhibitions/                # Salas temporales, reserva táctil y boleto perforado TEN-*
│   ├── masters/                    # Zdzisław Beksiński, Suguru Tanaka, Piranesi, Zurbarán y más
│   └── legal/                      # Aviso discreto de privacidad y 4 documentos legales bilingües
├── shared/
│   ├── components/                 # Navbar, Footer, PenumbraCanvas, EditorialSelect, EditorialDatePicker...
│   ├── hooks/                      # useDebounce.ts
│   ├── i18n/                       # config.ts y dictionaries.ts tipados (ES / EN)
│   ├── services/                   # prismaClient.ts, apiEnvelope.ts, httpClient.ts
│   ├── store/                      # useToastStore.ts
│   └── utils/                      # cn.ts, rateLimit.ts
└── __tests__/                      # Suites Vitest (consultas, schemas, linaje, i18n y legal)
```

---

## Contrato de API REST (`/api/v1`)

Todas las respuestas comparten un sobre JSON estandarizado (`{ ok, data, meta }` o `{ ok: false, error }`) con validación Zod en servidor y protección por *rate limiting* de ventana deslizante:

| Método | Endpoint | Propósito |
| :--- | :--- | :--- |
| `GET` | `/api/v1/artworks` | Catálogo paginado con búsqueda, filtros (`movement`, `century`, `mood`, `color`) y ordenamiento |
| `GET` | `/api/v1/artworks/[slug]` | Detalle museográfico completo y obras relacionadas en diálogo |
| `GET` | `/api/v1/masters` | Genealogía de maestros, biografías, técnicas y obras emblemáticas comentadas |
| `GET` | `/api/v1/exhibitions` | Exposiciones activas con disponibilidad en tiempo real |
| `POST` | `/api/v1/reservations` | Validación Zod, *honeypot* anti-bot, persistencia en PostgreSQL y emisión de pase `TEN-*` |
| `GET/POST/DELETE` | `/api/v1/collections` | Persistencia de salas privadas de **Mi Atelier** por sesión |
| `GET` | `/api/v1/health` | Estado del servicio y verificación de conectividad PostgreSQL |

---

## Cumplimiento Legal & Propiedad Intelectual (Cero Riesgo)

- **Obras Históricas Verificadas (CC0 1.0):** reproducciones en Dominio Público procedentes de *The Art Institute of Chicago Open Access* y *Royal Collection*, cada una con atribución y enlace directo al registro museográfico oficial.
- **Estudios Originales:** 6 piezas de surrealismo oscuro y neo-gótico creadas exclusivamente para **TENEBRAE**.
- **Respeto Estricto a Derechos de Autor Vigentes:** las fichas críticas de **Zdzisław Beksiński** y **Suguru Tanaka** nunca alojan ni reproducen obras protegidas; emplean un lienzo atmosférico velado propio y enlazan directamente al *Historical Museum in Sanok* y al archivo oficial del artista.
- **Privacidad (Ley N.º 8968 CR · PRODHAB / GDPR):** cero rastreadores publicitarios, consentimiento explícito en reservas, aviso discreto de preferencias locales y páginas legales completas (`/es/legal/*`).

---

## Ejecución Local y Despliegue en Railway

### Desarrollo local (PostgreSQL 16 con Docker)

```powershell
# 1. Instalar dependencias
npm install

# 2. Levantar PostgreSQL 16 (puerto 5433 para evitar conflictos locales)
docker compose up -d

# 3. Generar Prisma Client, sincronizar esquema y cargar las 26 obras, salas y ensayos
npm run db:setup

# 4. Iniciar servidor de desarrollo
npm run dev
```

Abre `http://localhost:3000/es` o `http://localhost:3000/en`.

### Despliegue en Producción (Railway)
Desplegado en vivo en **[tenebrae-gallery.up.railway.app](https://tenebrae-gallery.up.railway.app/es)** con [`railway.json`](./railway.json) y `.github/workflows/ci.yml`:
1. Crea un proyecto en **Railway** desde este repositorio y añade un servicio **PostgreSQL**.
2. Configura las variables de entorno en el servicio web:
   - `DATABASE_URL` → `${{Postgres.DATABASE_URL}}`
   - `NEXT_PUBLIC_SITE_URL` → `https://tenebrae-gallery.up.railway.app`
   - `PORT` → `3000`
3. El script [`scripts/startProduction.mjs`](./scripts/startProduction.mjs) sincroniza automáticamente el esquema con Prisma, ejecuta el seed inicial con reintentos y levanta Next.js en `0.0.0.0:$PORT`.

### Verificación de Calidad

```powershell
npm run typecheck   # TypeScript strict (0 errores)
npm test            # Vitest (10/10 pruebas)
npm run lint        # ESLint 9 + Next.js (0 advertencias)
npm run build       # Build completo de producción (85 rutas estáticas + 7 API routes)
```

---

<div align="center">
  <sub>Diseñado y desarrollado por <a href="https://grimaldi-portfolio-v2-production.up.railway.app/es"><strong>Grimaldi Solano</strong></a> · Ingeniería en Sistemas / Informática Empresarial (UCR)</sub>
</div>
