# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Bariga Digital's marketing site: a single-page React/TypeScript/Tailwind site pitching a 48-hour web-dev agency to restaurants, hotels, and real estate businesses in Kenya and Somalia. It was scaffolded from a Google AI Studio template and is deployed there (see `metadata.json`, `APP_URL`/`GEMINI_API_KEY` in `.env.example`), but nothing in `src/` currently calls the Gemini API — `@google/genai`, `express`, and `dotenv` are template leftovers, not wired into any code path. Treat this as a static frontend unless you're specifically asked to add server/AI functionality.

## Commands

```bash
npm install       # install deps
npm run dev       # vite dev server on :3000, host 0.0.0.0
npm run build     # production build to dist/
npm run preview   # preview the production build
npm run lint      # tsc --noEmit (type-checking only, no separate linter configured)
npm test          # vitest run (single run, all tests)
npm run test:watch
npm run coverage  # vitest run --coverage (v8 provider)
npm run clean     # rm -rf dist server.js
```

Run a single test file: `npx vitest run src/App.test.tsx`
Run tests matching a name: `npx vitest run -t "currency toggle"`

There is no separate ESLint/Prettier config — `npm run lint` is strictly a TypeScript type-check via `tsc --noEmit`.

## Architecture

This is effectively a **one-component app**: `src/App.tsx` (~1350 lines) contains the entire page — every section (nav, hero, services, portfolio, pricing, process, why-us, contact/quote-builder, footer, floating WhatsApp button) is inline JSX in a single `App` function component, numbered by HTML comments (`{/* 1. ... */}` through `{/* 11. ... */}`). There is no router and no other components/pages — when making changes, find the relevant numbered section inside `App.tsx` rather than expecting a component tree.

Key state/data living in `App.tsx`:
- `CONTACTS` — the three regional offices (Nairobi/Kenya, Garowe/Somalia, Mogadishu/Somalia), each with a WhatsApp number. `activeContactIndex` drives which number all WhatsApp CTAs point to, and switching office auto-switches `currency` (`KES` for Nairobi, `USD` for the Somalia offices).
- `services`, `projects`, `pricingPlans`, `whyUsItems`, `featureOptionsMap` — static content arrays/objects rendered into their respective sections. Adding/editing offerings, portfolio items, or pricing tiers means editing these literals directly.
- The **quote builder** (contact section): `selectedIndustry`, `selectedFeatures`, `customClientName` compose a live-preview message and a `getDynamicWhatsAppQuoteLink()` deep link (`https://wa.me/<number>?text=...`) — this is the site's core conversion mechanism, not a form submission. Selecting a new industry resets `selectedFeatures` to the first two entries of `featureOptionsMap[industry]`.
- Scroll handling: a single `useEffect` attaches a `scroll` listener (toggles `isScrolled` for the sticky-nav background, and computes `activeSection` for nav highlighting) plus an `IntersectionObserver` that adds a `reveal-visible` class to any `.reveal-hidden` element once it scrolls into view (scroll-reveal animation defined in `src/index.css`).

Almost every interactive/visual element carries an explicit `id` (e.g. `pricing-business-cta`, `work-card-0`, `floating-whatsapp-btn`) — tests in `src/App.test.tsx` locate elements by these ids rather than by role/text in most cases, so **preserve existing ids** when refactoring markup, or update the corresponding test.

Styling is Tailwind v4 via `@tailwindcss/vite` (no `tailwind.config.js` — theme tokens are defined with `@theme` in `src/index.css`, mapping CSS custom properties like `--color-primary`, `--color-bg`, `--font-display` to Tailwind utility names such as `bg-primary`, `text-bg-alt`, `font-display`). Icons come from Font Awesome (loaded via CDN `<link>` in `index.html`, used as `<i className="fa-solid fa-...">`) — `lucide-react` is a dependency but not used in `App.tsx`.

Path alias `@/*` → repo root is configured in both `tsconfig.json` and `vite.config.ts`/`vitest.config.ts`.

## Testing conventions

- Vitest + `@testing-library/react`, jsdom environment, tests colocated as `*.test.tsx` next to source (currently just `src/App.test.tsx`).
- `src/test/setup.ts` stubs `IntersectionObserver` (unimplemented in jsdom, required for scroll-reveal) and `Element.prototype.scrollIntoView` (used by the smooth-scroll nav handler) — extend this file if a new browser API needs stubbing, rather than mocking it per-test.
- Tests assert on element `id`s and `href` values (especially the dynamic `wa.me/<number>?text=...` links) more than on visual structure — when changing WhatsApp link generation or office/currency routing logic, check `src/App.test.tsx` for coverage of that behavior.
