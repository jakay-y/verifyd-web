# Verifyd — Marketing Website

The marketing site for **Verifyd**, a NAFDAC product-verification app. _Verify before you trust._

Built with **Next.js (App Router) + Tailwind CSS + TypeScript**. Fully static, zero runtime dependencies.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
```

## Build

```bash
npm run build   # static production build
npm run start   # serve the build
```

## Structure

```
app/
  layout.tsx    # SEO metadata, Inter font, <html> shell
  page.tsx      # the full landing page (nav, hero, how-it-works, why, FAQ, CTA, footer)
  globals.css   # Tailwind directives + base styles
components/
  PhoneMock.tsx # the hero phone mockup (the Verified result card)
public/logo/    # Verifyd logo lockups + mark
tailwind.config.ts  # brand colors + design tokens (mirrors the app theme)
```

## Design tokens

Brand colors live in `tailwind.config.ts` and mirror the app's theme:
`primary #1A5C2E`, `bg #F7F8F6`, `success #1A5C2E`, `danger #C0392B`, plus the dark `scanBg #12170F`.

## Deploy

Push to GitHub and import the repo into Vercel — no configuration needed (Vercel detects Next.js). The "Open the app" links point at the live PWA.

## Notes

- Sample product data on the page (e.g. Emzor Paracetamol 500mg · A1-1234) is the app's own demo data. Never place real or fabricated NAFDAC registration numbers in marketing copy.
