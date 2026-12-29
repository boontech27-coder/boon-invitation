# Boon Tech Digital Cards

Create beautiful invitations, cards & certificates online — no graphic design experience needed.

> **Workflow:** Choose Template → Enter Information → Customize Design → Download or Share

## Current status

**Phase 1 — Project Foundation and Architecture: complete and tested.**

This phase establishes the working application foundation only. Template library content, the card editor, export/share, payments, and a live admin/user dashboard belong to later phases (see roadmap below) and are intentionally not implemented yet.

### Phase 1 delivered

- React 19 + Vite 6 project with lazy-loaded page routes
- Tailwind CSS 4 design system (warm ivory / ink / brass-gold palette, Fraunces + Inter fonts, responsive breakpoints)
- Lucide React icons throughout
- Reusable component library: `Button`, `Input`, `PasswordInput`, `Card`, `Badge`, `Spinner`/`LoadingState`, `EmptyState`
- Reusable layout: responsive `Navbar` (mobile menu, scroll shadow, auth-aware actions), `Footer`, `MainLayout`, `Logo`
- Routing for: Home, Templates, Categories, About, Contact, Login, Register, Admin Login, plus a custom 404 page
- Templates page shell with working search + category + free/premium filters (ready for real template data in Phase 3)
- Categories data as a single source of truth (`src/data/categories.js`) used by Home, Categories, Templates filters, About, and Footer
- Forms with validation, inline errors, password-strength meter, and show/hide password toggles
- Global error handling: `ErrorBoundary`, toast notifications, loading states, empty states
- Environment-variable handling via `src/lib/config.js` (see `.env.example`)
- API service layer (`src/lib/api.js`) prepared for the backend — calls currently fail with a clear "backend not configured" message until Phase 8 connects Supabase
- Auth + Toast contexts wired to the UI (`src/context/`)

## Run the app

Prerequisites: Node.js 18+ (tested on Node 22).

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`).

Other scripts:

```bash
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

### Environment variables

Copy `.env.example` to `.env.local` and fill in values when the backend is connected (Phase 8):

```
VITE_APP_URL=http://localhost:5173
VITE_API_BASE_URL=
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Never expose a Supabase **service-role** key in frontend variables — only the anon key belongs here.

## Project structure

```
src/
  main.jsx                  Entry point
  App.jsx                   Providers (Router, Auth, Toast, ErrorBoundary)
  index.css                 Tailwind v4 design system / global styles
  routes/AppRoutes.jsx      All route definitions (lazy-loaded pages)
  pages/                    Home, Templates, Categories, About, Contact,
                            Login, Register, AdminLogin, NotFound
  components/
    layout/                 Logo, Navbar, Footer, MainLayout
    ui/                     Button, Input, PasswordInput, Card, Badge,
                            Spinner, EmptyState
    common/                 ErrorBoundary, ScrollToTop, PageHeader, CategoryCard
  context/                  AuthContext, ToastContext
  data/categories.js        Category catalogue (single source of truth)
  lib/                      config.js, api.js, validation.js
```

## Backend / database architecture (prepared, not yet connected)

- Frontend talks to the backend exclusively through `src/lib/api.js`.
- Configuration is centralized in `src/lib/config.js` and driven by `VITE_*` environment variables.
- The planned backend is Supabase (PostgreSQL + Auth + Storage), matching the variables in `.env.example`. Database schema, migrations, and auth wiring are Phase 8 work.

## Roadmap (12 phases)

1. ✅ **Project Foundation and Architecture** — this phase
2. Database & categories setup
3. Template library & template management
4. Card creation editor
5. Image upload & customization tools
6. Download / export
7. Digital sharing links
8. User accounts & authentication (Supabase)
9. Premium subscriptions & payments
10. Admin panel
11. SEO, performance & polish
12. Testing, deployment & launch

## Development report

See [docs/DEVELOPMENT_REPORT.md](docs/DEVELOPMENT_REPORT.md) for the per-phase log, verification steps, and known remaining items.
