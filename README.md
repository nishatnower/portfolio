# Nishat Nower — Full-Stack Portfolio

A production-style developer portfolio, refactored from a single static HTML file into a
**monorepo** with a **Next.js 14 (App Router) + React + TypeScript** frontend, an
**Express + TypeScript** REST API, and a **persistent database** (SQLite locally, MongoDB
Atlas or Turso/libSQL in production). Every public section is dynamic and editable from a
protected **admin dashboard**.

- **Package name:** `alex-morgan-portfolio` (private workspace monorepo, v1.0.0)
- **Live frontend:** https://new-portpholio-frontend.vercel.app
- **Live API:** https://new-portfolio-delta-ashen.vercel.app
- **Admin:** `/admin` (seeded credentials below)
- **Theme:** dark-first, glassmorphism UI with animated backgrounds, reveal-on-scroll,
  gradients, a floating tech orbit and a light/dark toggle

> The seeded demo profile ("Alex Morgan") is just initial content. Everything shown on the
> public site — name, role, bio, sections, projects, articles, GitHub stats, images and SEO
> metadata — is stored in the database and managed from the admin dashboard.

---

## Table of contents

1. [Tech stack](#tech-stack)
2. [Repository architecture](#repository-architecture)
3. [Features](#features)
4. [Getting started](#getting-started)
5. [Environment variables](#environment-variables)
6. [Scripts](#scripts)
7. [Database and data model](#database-and-data-model)
8. [Public API](#public-api)
9. [Admin API](#admin-api)
10. [Admin dashboard](#admin-dashboard)
11. [Media uploads](#media-uploads)
12. [SEO](#seo)
13. [Security and validation](#security-and-validation)
14. [Deploying on Vercel](#deploying-on-vercel)
15. [Troubleshooting and known limitations](#troubleshooting-and-known-limitations)

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Monorepo | npm workspaces (`frontend`, `backend`) + `concurrently` |
| Frontend framework | Next.js `14.2.35` (App Router, React Server Components, route handlers) |
| UI runtime | React `18.3.1`, React DOM `18.3.1`, TypeScript `5.6.3` |
| Styling | Tailwind CSS `3.4.13`, PostCSS, Autoprefixer, custom CSS animations in `app/globals.css` |
| Theming | `next-themes` `0.3.0` (class strategy, dark default, system preference disabled) |
| Rich text | `react-quill` `^2.0.0` (Summernote-style editor for articles) |
| Utilities | `clsx` `2.1.1` |
| Icons / fonts | Font Awesome 6.5.1, Devicon, Inter and JetBrains Mono via CDN (jsDelivr / cdnjs) |
| Backend framework | Express `4.21.1`, `express-async-errors`, `cors`, `dotenv` |
| Validation | `zod` `3.23.8` + `sanitize-html` `2.17.0` for rich text |
| Databases | Node built-in `node:sqlite` (local), `mongodb` `6.22.0` (Atlas), `@libsql/client` `0.18.0` (Turso) |
| Auth | Node `crypto` — scrypt password hashing, random session tokens, HTTP-only cookie, DB-backed sessions |
| Dev tooling | `tsx` `4.19.1` (backend watch mode), TypeScript `tsc` for builds |
| Deployment | Vercel (two-project setup or single-project Vercel Services config) |

No UI component library, chart library, auth library (JWT/passport/bcrypt), or ORM is used —
the admin UI, charts, auth and data layer are implemented directly in the repository.

---

## Repository architecture

```
.
├── frontend/                         # Next.js 14 App Router + React + Tailwind + TypeScript
│   ├── app/
│   │   ├── layout.tsx                # Root metadata, fonts/icons, theme + toast providers, global JSON-LD
│   │   ├── page.tsx                  # Public home (force-dynamic, reads API, fallback data)
│   │   ├── globals.css               # Theme tokens, glass/gradient utilities, animations, admin styles
│   │   ├── icon.svg                  # Modern SVG favicon (with Google-style gradient “A” mark)
│   │   ├── not-found.tsx             # Branded 404 page
│   │   ├── robots.ts                 # Dynamic /robots.txt
│   │   ├── sitemap.ts                # Dynamic /sitemap.xml
│   │   ├── og/route.tsx              # Edge-rendered 1200×630 branded OG image generator
│   │   ├── projects/[id]/page.tsx    # Project detail page + JSON-LD
│   │   ├── blog/
│   │   │   ├── page.tsx              # Paginated article archive (9 per page)
│   │   │   └── [id]/
│   │   │       ├── page.tsx          # Article page + reading progress + related posts + JSON-LD
│   │   │       └── not-found.tsx     # Article-specific 404
│   │   └── admin/
│   │       ├── login/page.tsx        # Admin login (noindex)
│   │       └── (protected)/
│   │           ├── layout.tsx        # AdminGuard + noindex metadata
│   │           ├── page.tsx          # Animated dashboard with KPI cards and charts
│   │           ├── profile/page.tsx  # Profile singleton + SEO preview + account settings
│   │           ├── projects/page.tsx
│   │           ├── skills/page.tsx   # Skills + skill groups
│   │           ├── experience/page.tsx
│   │           ├── education/page.tsx
│   │           ├── certifications/page.tsx
│   │           ├── blog/page.tsx     # Articles with Quill rich text editor
│   │           ├── github/page.tsx   # GitHub singleton + pinned repos
│   │           └── messages/page.tsx # Contact inbox
│   ├── components/
│   │   ├── sections/                 # Hero, TechMarquee, About, Experience, Education,
│   │   │                             # Certifications, Skills, Projects, Blog, GitHub, Contact
│   │   ├── cards/                    # ProjectCard, BlogCard, CertificationCard, SkillCard,
│   │   │                             # ExperienceItem, EducationCard, RepoCard, ContributionGraph
│   │   ├── blog/                     # BlogHeader, BlogContent, ReadingProgress
│   │   ├── layout/                   # Navbar, Footer, Background
│   │   ├── contact/ContactForm.tsx   # Validated contact form with toasts
│   │   ├── seo/JsonLd.tsx            # JSON-LD script renderer
│   │   ├── ui/                       # Avatar, Reveal, FilterTabs, SkillBar, Pagination, Toast,
│   │   │                             # ThemeToggle, Typewriter, StatCounter, SocialLinks, ...
│   │   └── admin/                    # AdminShell, AdminGuard, ResourceManager, SingletonEditor,
│   │                                 # FieldControl, HeroTechField, RichTextEditor,
│   │                                 # SeoSocialPreview, MessagesManager, DashboardCharts,
│   │                                 # AccountSettings, ConfirmDialog, LoginForm, admin-form
│   ├── hooks/useActiveSection.ts     # Navbar scroll-spy
│   ├── lib/
│   │   ├── api.ts                    # Server-side public API client + fallbacks
│   │   ├── api-base.ts               # Browser API base URL / same-origin path helper
│   │   ├── admin-api.ts              # Typed admin client (credentials: include)
│   │   ├── assets.ts                 # Resolves /uploads/... URLs for <img>
│   │   ├── blog-html.ts              # Legacy content blocks → HTML conversion + emptiness check
│   │   ├── data.ts                   # Bundled fallback portfolio content
│   │   ├── seo.ts                    # Metadata, canonical URL, OG/Twitter, JSON-LD builders
│   │   ├── types.ts                  # Frontend TypeScript models
│   │   └── utils.ts                  # cn() class-name helper
│   ├── providers/ThemeProvider.tsx   # next-themes provider
│   ├── next.config.mjs               # /api + /uploads rewrites (dev fallback, BACKEND_ORIGIN)
│   ├── tailwind.config.ts            # Brand palette, fonts, animations
│   └── .env.example
├── backend/                          # Express + TypeScript REST API
│   ├── src/
│   │   ├── index.ts                  # Local server entry (listen + graceful shutdown)
│   │   ├── server.ts                 # Vercel entry — exports configured Express app
│   │   ├── create-app.ts             # App factory: middleware, DB init, uploads, routes
│   │   ├── config.ts                 # Env parsing (ports, DB URLs, sessions, admin seed)
│   │   ├── types.ts                  # Backend TypeScript models
│   │   ├── data/                     # Seed content (only used on first run)
│   │   ├── db/
│   │   │   ├── connection.ts         # SQLite (node:sqlite) / Turso adapter
│   │   │   ├── schema.ts             # SQLite schema + incremental column migrations
│   │   │   ├── seed.ts               # First-run content + admin seed (SQLite)
│   │   │   ├── mongo.ts              # MongoDB adapter, seeding, sessions, messages, images
│   │   │   ├── repositories.ts       # Collection definitions + SQL/Mongo mapping
│   │   │   └── init.ts               # Memoized one-time database initialization
│   │   ├── routes/                   # content, contact, admin routers
│   │   ├── controllers/              # Request handlers + validation
│   │   ├── middleware/               # requireAdmin, errorHandler, notFound
│   │   ├── validators/               # Zod schemas for admin + contact payloads
│   │   ├── lib/                      # password, session, uploads, contactStore
│   │   └── types/                    # Ambient declarations (node:sqlite, express-async-errors)
│   ├── data/                         # Local SQLite DB + uploads (runtime, gitignored)
│   ├── dist/                         # Local build output (gitignored)
│   └── .env.example
├── vercel.json                       # Optional single-project Vercel Services configuration
├── package.json                      # Workspace scripts
└── README.md
```

### Design principles

- **The database is the source of truth.** First boot creates collections/tables and seeds
  them from `backend/src/data/*` (or the matching reads in `backend/src/db/mongo.ts`). Every
  later change comes from the admin dashboard.
- **Truly dynamic frontend.** Public pages use `export const dynamic = 'force-dynamic'` and
  `cache: 'no-store'`; admin edits appear on the next request with no rebuild.
- **Graceful fallback.** If the API is unreachable or takes longer than 3 seconds, the
  frontend renders bundled fallback content from `frontend/lib/data.ts` instead of failing.
- **Component-driven admin.** One generic `ResourceManager` powers CRUD for projects, skills,
  skill groups, experience, education, certifications, blog posts and repos. Profile and
  GitHub use singleton editors; contact messages have a dedicated inbox.
- **Type-safe end to end.** Shared TypeScript models, Zod validation on every write, and
  parameterised database queries.
- **Zero-extra-dependency auth.** scrypt hashing with `timingSafeEqual` and DB-backed opaque
  session tokens in an HTTP-only cookie.

---

## Features

### Public site

| Page | Route | Highlights |
| --- | --- | --- |
| Home | `/` | Full single-page portfolio composed of all dynamic sections |
| Blog archive | `/blog` | Paginated grid (9 per page), article count, canonical pagination |
| Article | `/blog/<id>` | Rich text content, cover image, reading progress bar, author card, tags, related posts, share metadata |
| Project detail | `/projects/<id>` | Full description, image, tech stack, category, demo/source links, project details sidebar, related projects |
| OG image | `/og?title=&subtitle=&name=&role=` | Edge-generated 1200×630 PNG social card with cache headers |
| Sitemap | `/sitemap.xml` | Home, blog archive, all articles and all project detail pages |
| Robots | `/robots.txt` | Allows public pages; disallows `/admin`, `/admin/` and `/api/` |
| 404 | any unknown route | Branded not-found page with navigation back home/blog |

**Home page sections (in order):**

1. **Hero** — name, role, typewriter role list, availability badge, tagline, bio, CTA buttons
   (view work, resume, contact), social links, animated floating tech orbit (1–6 editable
   technologies), project count badge and profile photo.
2. **Tech marquee** — infinite scrolling tech icon strip.
3. **About** — profile photo, years-of-experience badge, bio paragraphs, stats cards and
   highlight cards.
4. **Experience** — vertical alternating career timeline with period, role, company, type,
   work mode, description and tags.
5. **Education** — degree cards with institution, period, description and footer stat.
6. **Certifications** — credential cards with optional uploaded certificate image, issuer,
   date, description, credential ID/URL and skill tags.
7. **Skills** — filterable skill cards by category (frontend, backend, database, devops,
   tools) with icons and proficiency, plus grouped skill bars.
8. **Projects** — category filter tabs (`all`, `web`, `mobile`, `ai`, `saas`), feature cards
   with images/gradients, featured badges, tech tags and links to `/projects/<id>`.
9. **Blog preview** — latest six articles from the API with link to the full archive.
10. **GitHub** — profile card, stats (repos/stars/followers/contributions), contribution
    heatmap, pinned repository list and editable section copy.
11. **Contact** — email/phone/location cards, social links, uploaded Open Graph image preview
    and validated contact form (stores messages in the database).
12. **Navbar & Footer** — scroll-spy active section links, resume link, theme toggle, mobile
    menu, back-to-top button and footer profile/social content.

**Global UX:** responsive mobile-first layout, staggered reveal animations, reduced-motion
support, glass cards, gradient text, animated grid/glow background, toast notifications and a
dark/light theme (dark default, persisted in `localStorage` by `next-themes`).

### Admin dashboard

- **Authentication:** login form at `/admin/login`; session cookie issued by the API;
  `AdminGuard` calls `/api/admin/me` and redirects to login when unauthorized. Admin pages
  emit `robots: noindex, nofollow`.
- **Dashboard (`/admin`):** greeting with time-of-day, API status, content totals, unread
  count, KPI cards with count-up animation, donut chart of content mix, 7-day message
  activity chart, skills-by-category bars, profile completeness ring/checklist, hero tech
  summary, recent messages list and quick actions.
- **Profile (`/admin/profile`):** all hero/profile/SEO fields, tech-orbit editor with icon
  suggestions and reordering, image uploads with previews, JSON editors for social links,
  stats and highlights, live **Search & Social Preview** card that updates as you edit, plus
  **Account Settings** (name/email change with current password, password change).
- **CRUD sections:** projects, skills, skill groups, experience, education, certifications,
  blog posts, pinned repos — all with search, create/edit/delete, validation errors, confirm
  dialogs and toasts.
- **Blog editor:** Summernote-style Quill rich text editor supporting headings, lists, code
  blocks, quotes, links and inline image uploads; legacy block content is converted
  automatically via `blocksToHtml`.
- **GitHub (`/admin/github`):** singleton editor for stats, section copy and heatmap data,
  plus repo CRUD.
- **Messages (`/admin/messages`):** inbox with unread state, read/unread toggle, expandable
  message bodies, delete and refresh.
- **UX details:** animated loading skeletons, theme-aware styles, reduced-motion support,
  inline field validation, conflict messages and responsive tables/cards.

---

## Getting started

### Prerequisites

- **Node.js 22.5+** required locally (backend uses Node's built-in `node:sqlite`; production
  deployment uses Node `26.x`). `npm` 10+ recommended.
- No external database is required for local development — SQLite is created automatically.

### Install and run

```bash
npm install
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000 (`GET /api/health`)
- Admin: http://localhost:3000/admin
- Local database file: `backend/data/portfolio.db`
- Local uploads: `backend/data/uploads/`

The frontend dev server rewrites `/api/*` and `/uploads/*` to `http://localhost:4000` when
`BACKEND_ORIGIN` and `NEXT_PUBLIC_API_URL` are unset, so same-origin requests work out of the
box. No `.env` files are required for local development.

### Default admin account

Seeded on first run when the admin users store is empty:

```
Email:    admin@portfolio.dev
Password: admin12345
```

Configure different values with `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` before the
first boot (see `.env.example` files). Changing those variables later does **not** update an
existing admin account; delete the existing admin record and restart to reseed it, or change
credentials from **Admin → Profile → Account Settings**.

### Resetting local data

```bash
npm run db:reset   # deletes the SQLite DB and uploads; recreated/seeded on next boot
```

---

## Environment variables

Copy the examples when you need overrides:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

### Backend (`backend/.env`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4000` | Local HTTP port (not used by Vercel entry) |
| `CORS_ORIGIN` | `http://localhost:3000` | Comma-separated allowed origins; `*` allows any origin |
| `NODE_ENV` | `development` | Standard Node environment |
| `MONGODB_URI` | — | MongoDB Atlas connection string; takes priority when set |
| `MONGODB_DB` | `portfolio` | MongoDB database name |
| `TURSO_DATABASE_URL` | — | Turso/libSQL URL (used when `MONGODB_URI` is unset) |
| `TURSO_AUTH_TOKEN` | — | Turso auth token |
| `DB_PATH` | `backend/data/portfolio.db` (local) / `/tmp/portfolio.db` (Vercel) | SQLite file path |
| `ADMIN_EMAIL` | `admin@portfolio.dev` | First-run admin email |
| `ADMIN_PASSWORD` | `admin12345` | First-run admin password |
| `ADMIN_NAME` | `Portfolio Admin` | First-run admin display name |
| `SESSION_COOKIE` | `portfolio_sid` | Session cookie name |
| `SESSION_TTL_MS` | `604800000` (7 days) | Session lifetime in ms |
| `COOKIE_SECURE` | `true` when `NODE_ENV=production`, else `false` | Cookie `Secure` flag |

**Database selection order:** `MONGODB_URI` → `TURSO_DATABASE_URL` → local SQLite at
`DB_PATH` (or `/tmp/portfolio.db` on Vercel). Sessions, admin edits, messages and (with
MongoDB) uploaded images are stored in the selected database. Local filesystem uploads are
used when MongoDB is not configured.

### Frontend (`frontend/.env.local`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` in development; relative in production | Browser API base + server-side API fallback |
| `BACKEND_URL` | — | Server-side API origin (Vercel service binding or explicit backend URL); highest priority in `lib/api.ts` |
| `BACKEND_ORIGIN` | — | Rewrite target for Next `/api/*` and `/uploads/*` proxies |
| `NEXT_PUBLIC_SITE_URL` | — | Canonical site origin for SEO, sitemap, robots, canonical URLs and social images |
| `SITE_URL` | — | Server alias accepted by `frontend/lib/seo.ts` |

**URL resolution rules:**

- Server-side API fetch (`frontend/lib/api.ts`): `BACKEND_URL` → `NEXT_PUBLIC_API_URL` →
  `http://localhost:4000`.
- Browser asset URLs (`frontend/lib/assets.ts`): `NEXT_PUBLIC_API_URL` if set; otherwise
  `/uploads/...` stays relative to the frontend origin in production, or `http://localhost:4000`
  in development.
- Next rewrites (`frontend/next.config.mjs`): `BACKEND_ORIGIN` → `NEXT_PUBLIC_API_URL` →
  `http://localhost:4000` in non-production; no rewrites if none are set in production.
- Canonical SEO origin (`frontend/lib/seo.ts`): profile **Site URL** → `NEXT_PUBLIC_SITE_URL`
  / `SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `http://localhost:3000`.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run backend (`tsx watch`) and frontend (`next dev`) together |
| `npm run dev:backend` | Run only the backend dev server on port `4000` |
| `npm run dev:frontend` | Run only the Next.js dev server on port `3000` |
| `npm run build` | Type-check/build backend (`tsc`) and frontend (`next build`) |
| `npm run start` | Run built backend (`node dist/index.js`) and frontend (`next start`) |
| `npm run typecheck` | `tsc --noEmit` for both workspaces |
| `npm run db:reset` | Delete the local SQLite DB (+ WAL/SHM) and `backend/data/uploads` |
| `npm run clean` | Remove all `node_modules`, `frontend/.next` and `backend/dist` |

Workspace commands can also be run directly, e.g. `npm run build -w frontend`.

---

## Database and data model

### Storage backends

- **Local SQLite:** Node `node:sqlite` (`DatabaseSync`) with WAL mode, foreign keys enabled,
  parameterised statements and manual transactions.
- **MongoDB Atlas:** official `mongodb` driver with pooled connections, unique email index,
  TTL index on sessions (`expiresAt`), message index on `createdAt`, and idempotent first-run
  seeding tracked by `app_meta.seed_version`.
- **Turso/libSQL:** HTTP client adapter implementing the same `Database` interface used by
  the SQLite repositories and seed code.
- **Initialization:** `initDatabase()` runs once per process (`initPromise`) and is invoked
  before every API request; it creates schema/collections and seeds content + admin.
- **Migrations:** SQLite `schema.ts` adds missing columns (`avatar_url`, SEO columns,
  `hero_tech`, project/blog `image_url`, `content_html`, GitHub section copy columns) to
  existing databases via `ALTER TABLE`.
- **Ordering:** content lists are returned in `sort_order` (seed order) unless noted.

### Tables / collections

| Logical entity | SQLite table | MongoDB collection | Notes |
| --- | --- | --- | --- |
| Profile | `profile` (single row `id=1`) | `profile` (`_id: singleton`) | Hero, about, contact, social, stats, hero tech, SEO fields |
| GitHub section | `github` (single row `id=1`) | `github` (`_id: singleton`) | Stats, graph array, section copy/labels |
| Projects | `projects` | `projects` | ID/slug PK; category, tags, image, featured, links |
| Skills | `skills` | `skills` | Name PK; icon, color, level 0–100, category |
| Skill groups | `skill_groups` | `skill_groups` | ID PK; items JSON array |
| Experience | `experience` | `experience` | ID PK; timeline fields + tags |
| Education | `education` | `education` | ID PK; degree fields + footer stat |
| Certifications | `certifications` | `certifications` | ID PK; image, credential URL/ID, skills |
| Blog posts | `blog_posts` | `blog_posts` | ID/slug PK; rich HTML + legacy blocks, cover image |
| Repos | `repos` | `repos` | Name PK; language, stars, forks, URL, visibility |
| Contact messages | `contact_messages` | `contact_messages` | UUID id, read flag, timestamps |
| Admin users | `admin_users` | `admin_users` | Unique email, scrypt salt/hash |
| Sessions | `sessions` | `sessions` | Token id, admin id, expiry |
| Uploaded images | filesystem (`uploads/`) | `uploaded_images` | MongoDB stores mime + base64 data |
| App metadata | `app_meta` | `app_meta` | Seed version tracking |

### Key content shapes

- **Profile:** `name`, `handle`, `role`, `tagline`, `bio`, `email`, `phone`, `location`,
  `yearsExperience`, `available`, `resumeUrl`, `avatarUrl`, `siteUrl`, `seoTitle`,
  `seoDescription`, `seoKeywords`, `ogImage`, `heroTech[]`, `roles[]`, `social[]`, `stats[]`,
  `highlights[]`.
- **Hero tech:** `{ name, icon, color }` (1–6 entries; `icon` is a Devicon/Font Awesome class).
- **Project:** `{ id, title, description, category: web|mobile|ai|saas, tags[], gradient, icon, imageUrl?, featured, github, demo }`.
- **Skill:** `{ name, icon, color, level: 0-100, category: frontend|backend|database|devops|tools }`.
- **Skill group:** `{ id, title, icon, accent, items: [{ name, level }] }`.
- **Experience:** `{ id, period, role, company, companyAccent, icon, gradient, type, mode, description, tags[] }`.
- **Education:** `{ id, period, title, institution, icon, accent, gradient, description, footerLabel, footerValue, footerIcon? }`.
- **Certification:** `{ id, title, issuer, date, description, imageUrl?, credentialUrl?, credentialId?, skills[], icon, gradient }`.
- **Blog post:** `{ id, title, excerpt, category, categoryIcon, categoryAccent, date, readTime, gradient, icon, author, url, imageUrl?, tags[], content[] (legacy), contentHtml? (rich text) }`.
- **Repo:** `{ name, description, language, languageColor, stars, forks, url, visibility: Public|Private }`.
- **GitHub stats:** `{ handle, role, repos, stars, followers, contributions, profileUrl, contributionsLastYear, graph: number[], sectionEyebrow, sectionTitle, sectionHighlight, sectionSubtitle, activityTitle, profileLabel, reposLabel, starsLabel, followersLabel }`.
- **Blog content blocks (legacy):** discriminated union of `paragraph`, `heading (2|3)`,
  `list`, `code`, `quote`, `image`.
- **Contact message:** `{ id, name, email, subject, message, createdAt, read }`.

---

## Public API

Base URL locally: `http://localhost:4000`. Responses are JSON wrapped in `{ data: ... }`
(except the contact payload that also includes `message`). Errors use
`{ error: string, issues?: [{ field, message }] }`.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | `{ status: "ok", uptime, database: "mongodb"|"turso"|"local", messages, timestamp }` |
| GET | `/api/portfolio?blogLimit=` | Full portfolio payload (`profile`, `skills`, `skillGroups`, `projects`, `experience`, `education`, `certifications`, `blog`, `repos`, `github`); `blogLimit` clamps to 1–24 |
| GET | `/api/profile` | Public profile/hero/contact/SEO data |
| GET | `/api/skills` | `{ skills, skillGroups }` |
| GET | `/api/projects?category=` | All projects, optionally filtered by `web`/`mobile`/`ai`/`saas` (`all` returns all) |
| GET | `/api/projects/:id` | Single project by ID/slug (`404` if missing) |
| GET | `/api/experience` | Work experience list |
| GET | `/api/education` | Education list |
| GET | `/api/certifications` | Certifications list |
| GET | `/api/blog?page=&limit=` | Paginated posts (`limit` 1–24, default 9) with `meta: { page, limit, total, totalPages, hasNext, hasPrev }` |
| GET | `/api/blog/:id` | Single post by ID/slug (`404` if missing) |
| GET | `/api/repos` | `{ repos, stats }` for the GitHub section |
| POST | `/api/contact` | Submit a contact message (`201`) |

**Contact validation (Zod):** `name` 2–120 chars, valid `email`, `subject` 3–160 chars,
`message` 10–5000 chars. Invalid requests return `422` with field issues. Messages are stored
in the configured database; no email is sent.

---

## Admin API

All `/api/admin/*` routes except `login` and `logout` require a valid session cookie
(created by `POST /api/admin/login`). Unauthorized requests return `401`.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/admin/login` | Sign in with `{ email, password }`; sets HTTP-only session cookie |
| POST | `/api/admin/logout` | Delete session + clear cookie |
| GET | `/api/admin/me` | Current admin (`{ id, email, name }`) |
| PUT | `/api/admin/account` | Update name/email; requires `currentPassword`; validates email uniqueness |
| PUT | `/api/admin/account/password` | Change password; requires `currentPassword`; min 8 chars; logs out other sessions |
| GET | `/api/admin/stats` | Counts, featured projects, skills by category, messages, unread, 7-day activity, recent messages |
| GET | `/api/admin/profile` | Read profile singleton |
| PUT | `/api/admin/profile` | Update profile; deletes replaced avatar/OG image files |
| GET | `/api/admin/github` | Read GitHub singleton |
| PUT | `/api/admin/github` | Update GitHub singleton |
| POST | `/api/admin/uploads` | Upload raw image bytes (`Content-Type: image/*` or `application/octet-stream`); max 4 MB |
| GET | `/api/admin/:collection` | List records |
| POST | `/api/admin/:collection` | Create record (`201`; `409` on duplicate ID) |
| PUT | `/api/admin/:collection/:id` | Update record (`404` if missing) |
| DELETE | `/api/admin/:collection/:id` | Delete record (`404` if missing) |
| GET | `/api/admin/messages` | List contact messages |
| PATCH | `/api/admin/messages/:id/read` | Mark read/unread: `{ read: boolean }` |
| DELETE | `/api/admin/messages/:id` | Delete a message |

**Collections for `:collection`:** `projects`, `skills`, `skill-groups`, `experience`,
`education`, `certifications`, `blog`, `repos`. Each collection has its own Zod schema:

- **Skills:** level integer `0–100`; category in `frontend|backend|database|devops|tools`.
- **Projects:** category in `web|mobile|ai|saas`; tags array; `imageUrl` optional.
- **Blog:** rich HTML limited to an allowlist (`p`, headings, lists, `blockquote`, `pre`,
  `code`, `a`, `img`, etc.), external links get `target="_blank" rel="noopener noreferrer"`;
  sanitised via `sanitize-html`. Content must be non-empty (HTML or legacy blocks).
- **GitHub graph:** array of integers `0–4`; profile copy fields are length-limited.
- **Certifications:** skills array; optional image/credential fields.
- **Profile:** validates `siteUrl` as empty or `http(s)://...`, SEO lengths (title ≤120,
  description ≤320, keywords ≤300), hero tech 1–6 entries.

Upload responses: `201 { data: { url: "/uploads/<file>" } }`; errors are `400` (no body),
`413` (too large), `415` (unsupported format).

---

## Admin dashboard

| Route | Section | Storage |
| --- | --- | --- |
| `/admin/login` | Sign in | — |
| `/admin` | Dashboard: KPIs, charts, completeness, recent messages | profile + stats + messages |
| `/admin/profile` | Hero tech, photo, bio, contact, stats, highlights, SEO + live preview, account settings | `profile` singleton |
| `/admin/projects` | Featured work / project case studies | `projects` |
| `/admin/skills` | Skill cards + proficiency groups | `skills`, `skill-groups` |
| `/admin/experience` | Career timeline | `experience` |
| `/admin/education` | Degrees | `education` |
| `/admin/certifications` | Credentials with certificate images | `certifications` |
| `/admin/blog` | Articles with rich text editor, cover + inline images | `blog` |
| `/admin/github` | GitHub copy/stats/heatmap + pinned repositories | `github` singleton, `repos` |
| `/admin/messages` | Contact inbox with read/unread and delete | `contact_messages` |

**Profile SEO preview:** the admin profile editor renders `SeoSocialPreview` using the
current draft values. It shows the uploaded `ogImage` (with fallback to the generated `/og`
card on error or when empty) beside the SEO title and description, so changes are visible
before saving. Uploaded Open Graph images also appear as a preview card in the public Contact
section.

---

## Media uploads

Uploads are handled through `POST /api/admin/uploads` with the raw file as the request body
(no multipart form parsing):

- **Formats:** PNG, JPEG, WebP, GIF — detected by magic bytes, not just declared MIME type.
- **Maximum size:** 4 MB.
- **Filename:** generated as `<timestamp-base36>-<uuid8>.<ext>`; original names are discarded.
- **Storage:** with MongoDB configured, image bytes (base64) + MIME are stored in the
  `uploaded_images` collection; otherwise written to `backend/data/uploads/` (or
  `/tmp/uploads` when `DB_PATH=/tmp/...` on Vercel).
- **Serving:** `GET /uploads/:file` validates the filename against traversal, serves from
  MongoDB with `Cache-Control: public, max-age=31536000, immutable` and `Content-Length`, or
  from disk with `maxAge: 1h`. Static filesystem fallback is registered at `/uploads`.
- **Cleanup:** replacing/removing the profile photo or OG image deletes the previous upload.
  Project/blog/certification image replacement keeps old files unless removed manually (no
  delete hook for collection images).
- **Frontend resolution:** relative `/uploads/...` paths are converted via `assetUrl()` for
  `<img>` tags (`http://localhost:4000/...` in dev, same-origin `/uploads/...` in production
  unless `NEXT_PUBLIC_API_URL` overrides it). Metadata/social URLs are resolved against the
  canonical site origin by `absoluteAssetUrl()`.
- **Where images are used:** profile avatar, hero OG/social image, project cards/details,
  blog cards/covers/inline images, certification images and admin previews/thumbnails.

---

## SEO

Every public page renders complete search and social metadata via `frontend/lib/seo.ts`:

- **Titles/descriptions:** custom `seoTitle` / `seoDescription` from the profile when set;
  otherwise generated from name, role and bio. Root layout applies a `%s — <name>` template
  while the home page uses an absolute title.
- **Keywords:** custom comma-separated list or auto-generated from name, role, hero tech and
  location.
- **Canonical URLs:** each page sets `alternates.canonical` from the canonical site origin.
- **Open Graph / Twitter:** `summary_large_image` cards with `og:image`/`twitter:image`,
  width/height 1200×630, alt text, article metadata (published/modified time, authors,
  section, tags) for blog posts.
- **Social image priority:** page image (e.g. blog cover/project image) → profile uploaded
  `ogImage` → generated `/og?title=...&subtitle=...&name=...&role=...` edge card.
- **Structured data (JSON-LD):** `Person` and `WebSite` in the root layout; `ProfilePage`
  on the home page; `BlogPosting` and `BreadcrumbList` on articles; `CreativeWork` and
  `BreadcrumbList` on project pages; breadcrumbs on `/blog`. Images are included in
  `Person`, `WebSite`, `ProfilePage` (`primaryImageOfPage`), `BlogPosting` and `CreativeWork`.
- **Sitemap:** dynamic `/sitemap.xml` includes `/`, `/blog`, every article and every project
  detail page. Next.js 14's metadata sitemap route does not serialize image entries, so no
  image tags are emitted there.
- **Robots:** `/robots.txt` allows all public pages and disallows `/admin`, `/admin/` and
  `/api/`; declares the sitemap and host. Admin/login pages also set `noindex, nofollow`.
- **OG generator:** `frontend/app/og/route.tsx` runs on the edge with `ImageResponse`
  (1200×630), draws the profile initial/name/role and title/subtitle, and caches for 1 day /
  7 days at the CDN.
- **Admin controls:** **Admin → Profile** exposes Site URL, SEO title, meta description,
  keywords and the Open Graph share image upload with a live preview. Blog/project images
  automatically become their page/social image when present.
- **Environment override:** set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) when
  the profile Site URL is blank and the Vercel deployment URL should not be canonical.

---

## Security and validation

- **Passwords:** scrypt with a random 16-byte salt, 64-byte key, constant-time comparison.
- **Sessions:** 32-byte random hex token stored in the database, sent as an HTTP-only,
  `SameSite=Lax` cookie (`Secure` in production unless overridden), 7-day default TTL;
  expired/other sessions are cleaned; password change invalidates other sessions.
- **Authorization:** `requireAdmin` middleware on all admin routes except login/logout;
  admin routes return `401` without a valid session.
- **Input validation:** Zod schemas on contact, auth, account, profile, GitHub and every
  collection; validation failures return `422` with field-level issues. Request bodies are
  limited to 1 MB JSON; uploads to 4 MB raw bytes.
- **Rich text sanitization:** `sanitize-html` allowlist for tags/attributes/classes/schemes;
  links forced to `target="_blank"` + `rel="noopener noreferrer"`.
- **Upload safety:** magic-byte signature sniffing, MIME cross-check, strict generated
  filenames, filename regex on serving, path traversal rejection.
- **Other hardening:** `x-powered-by` disabled, explicit CORS origin allowlist with
  credentials, parameterised SQL queries, admin pages excluded from indexing, OAuth-free
  same-origin proxy in production so cookies are not exposed cross-origin.
- **Operational notes:** contact submissions are stored only (no SMTP/email notification),
  and there is no built-in rate limiting or CAPTCHA — add a proxy/WAF rule or captcha if the
  public contact endpoint is abused. No password-reset flow exists; recovery requires
  database/admin access.

---

## Deploying on Vercel

The current live deployment uses **two separate Vercel projects**:

| Project | Root Directory | Purpose |
| --- | --- | --- |
| `new-portpholio-frontend` | `frontend` | Next.js frontend |
| `new-portfolio` | `backend` | Express API |

### Backend project (`new-portfolio`)

- **Framework:** Express; **Node 26.x**.
- **Entrypoint:** `backend/src/server.ts` exports the Express app (`createApp()` with
  `trust proxy`). Vercel bundles the TypeScript source; the gitignored `dist/` folder is only
  used by local `npm start`.
- **Environment variables:**

```
MONGODB_URI=mongodb+srv://...
MONGODB_DB=portfolio
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=use-a-strong-password
ADMIN_NAME=Portfolio Admin
COOKIE_SECURE=true
```

- The MongoDB Atlas Marketplace integration can inject `MONGODB_URI` automatically when the
  resource is connected. Without a remote database, the backend falls back to
  `/tmp/portfolio.db`, which is ephemeral on Vercel.
- Uploads persist across cold starts only when MongoDB is configured (`uploaded_images`
  collection). Local filesystem uploads and `/tmp` SQLite are ephemeral in serverless.

### Frontend project (`new-portpholio-frontend`)

- **Root Directory:** `frontend`.
- **Environment variables:**

```
BACKEND_URL=https://new-portfolio-delta-ashen.vercel.app
BACKEND_ORIGIN=https://new-portfolio-delta-ashen.vercel.app
NEXT_PUBLIC_SITE_URL=https://new-portpholio-frontend.vercel.app
```

- `BACKEND_URL` is used by server components/metadata fetches.
- `BACKEND_ORIGIN` powers `next.config.mjs` rewrites for `/api/:path*` and `/uploads/:path*`,
  keeping the browser same-origin so admin cookies work without CORS.
- Do **not** set `NEXT_PUBLIC_API_URL` in production; relative `/api` and `/uploads` URLs
  should resolve through the frontend proxy.

### Persistent database

The deployed backend uses a MongoDB Atlas free-plan resource connected to `new-portfolio`.
Atlas injects `MONGODB_URI`; the app uses the `portfolio` database by default (override with
`MONGODB_DB`). Collections and seed data are created automatically on the first request, and
sessions, admin edits, contact messages and uploaded images survive cold starts.

If the Atlas resource is disconnected, reconnect it or set `MONGODB_URI` manually. Turso/libSQL
is supported as an alternative when `TURSO_DATABASE_URL` / `TURSO_AUTH_TOKEN` are set and
`MONGODB_URI` is unset.

### Deploying with the CLI

Run these from the repository root, not from a service subdirectory:

```bash
npx vercel@latest deploy --prod --yes --project new-portfolio --logs
npx vercel@latest deploy --prod --yes --project new-portpholio-frontend --logs
```

The Vercel projects apply their Root Directory setting from the repository root. Deploying
from `backend/` or `frontend/` directly can produce a `backend/backend` path error. Commit and
push changes before Git-connected deployments, or they will overwrite CLI-only fixes.

### Optional: single-project services

The committed root `vercel.json` supports a single Vercel project using
[services](https://vercel.com/docs/services) (`frontend` + `backend`):

- `backend` service: root `backend`, framework `express`, build `npm run build`, entrypoint
  `src/server.ts`.
- `frontend` service: root `frontend`, framework `nextjs`, with a service binding injecting
  `BACKEND_URL` automatically (do not set it manually).
- Root rewrites route `/api/(.*)` and `/uploads/(.*)` to the backend service and everything
  else to the frontend service.

The two-project setup above is the current production deployment.

---

## Troubleshooting and known limitations

- **`Unexpected token` / SQLite errors on startup:** upgrade to Node 22.5+ (required for
  `node:sqlite`).
- **Uploaded images 404 locally:** ensure the backend is running on `4000`; the frontend dev
  config rewrites `/uploads/*` to `http://localhost:4000` when no env overrides are set. If
  you set `BACKEND_ORIGIN` or `NEXT_PUBLIC_API_URL`, make sure it points to the running API.
- **Wrong social image origin:** check the profile **Site URL** and `NEXT_PUBLIC_SITE_URL`;
  metadata uses the canonical site origin, not the dev API origin.
- **Admin edit doesn't appear:** public pages are dynamic, so check API connectivity and
  confirm you saved successfully (toast). On Vercel, ensure the deployment uses the Atlas
  database and not ephemeral `/tmp` storage.
- **Admin login loops:** in production confirm `COOKIE_SECURE=true` with HTTPS and that
  `/api/*` is proxied same-origin through the frontend project; check `CORS_ORIGIN` if
  calling the API cross-origin directly.
- **Contact form submissions not emailed:** by design—messages are stored in the database and
  shown in **Admin → Messages**; there is no SMTP integration.
- **GitHub stats are editable content, not live-synced:** charts, heatmap and repos are
  managed in **Admin → GitHub**; there is no GitHub API polling.
- **Sitemap image tags:** not emitted (Next.js 14 sitemap route does not serialize image
  entries); images are exposed via Open Graph/Twitter metadata and JSON-LD instead.
- **Rich text / CDN dependency:** icons and fonts load from Font Awesome, Devicon and
  jsDelivr; if those CDNs are blocked, icons/fonts will not render but content remains
  functional.
- **No automated test/lint suite:** verification is done with `npm run typecheck` and
  `npm run build`.
