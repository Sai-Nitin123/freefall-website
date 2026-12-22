# Freefall IDE — Help & Documentation Website

A modular Next.js (App Router + TypeScript + Tailwind CSS) documentation and help center site for **Freefall IDE** on Android.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the site.

## Project Structure

- `src/app/` — App Router pages (`/`, `/docs`, `/docs/[slug]`, `/tutorials`, `/tutorials/[slug]`, `/faq`)
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `DocsSidebar`, `BrandLogo`, `CodeBlock`, `FaqAccordion`)
- `src/data/` — Structured content files (`site.ts`, `docs.ts`, `tutorials.ts`, `faq.ts`)
- `public/images/` — Drop your logos, icons, and app screenshots here
- `public/fonts/` — Drop your custom font files (`.woff2` / `.ttf`) here

## Adding Your Logo & Fonts

1. **Logo:** Place your logo file inside `public/images/` (e.g., `logo.svg`) and update `src/components/BrandLogo.tsx`.
2. **Fonts:** Place your font files inside `public/fonts/` and configure `next/font/local` inside `src/app/layout.tsx`.
3. **Content:** Add or edit guides in `src/data/docs.ts`, `src/data/tutorials.ts`, and `src/data/faq.ts`.
