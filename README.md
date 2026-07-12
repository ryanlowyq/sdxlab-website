# SDX LAB / Newbridge website

Marketing + catalogue site for SDX LAB SDN BHD and the Newbridge wireless brand.
Static Astro, "Spectrum Dark" theme, deployed on Cloudflare. Quote-driven — no prices.

## Stack

- **Astro 5** (static output) + **React 19** islands (mobile nav, quote form)
- **Tailwind CSS v4** — design tokens in `src/styles/global.css`
- Self-hosted fonts (Inter + Plus Jakarta Sans via Fontsource)
- `@astrojs/cloudflare` adapter; contact endpoint emails via Resend

## Commands

```bash
npm install
npm run dev       # local dev at http://localhost:4321
npm run build     # static build → dist/
npm run preview   # requires wrangler; or serve dist/ statically
```

## Structure

- `src/data/site.ts` — single source of truth: company facts, nav, access points,
  platform products, gateway, services, solutions, industries. Edit content here.
- `src/pages/` — routes. Access points and platform products are one dynamic route
  each (`[slug].astro`), driven by `site.ts`.
- `src/components/` — layout, `Spectrum` (the signature tri-band bar), `ui/` primitives.
- `public/images/` — logo (color + white), product photos, sanitized console shots.
- `public/downloads/` — datasheet PDFs.

## Content rules (do not break)

- No OEM manufacturer/model names, no open-source component names, no DPX brand.
- No prices, no licence quotas. "Aggregate PHY rate", never "throughput".
- Malaysia 6 GHz = 5925–6425 MHz indoor only — use `ComplianceNote.astro` (single-sourced).
- No customer names — sectors and aggregate counts only.

## Deploy (Cloudflare Pages)

Build command `npm run build`, output `dist/`. Set `RESEND_API_KEY` as a Pages secret
for the contact form (it logs leads and still confirms if unset).
