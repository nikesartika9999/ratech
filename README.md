# RTI — The Affiliate Business OS

A greenfield React + Vite frontend concept for Rakasa Teknologi Indonesia.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Netlify deployment

- Build command: `npm run build`
- Publish directory: `dist`

A `netlify.toml` file is included for SPA route fallback.

## Current implementation scope

This repository is a frontend prototype. The role-based pages, dashboard visuals, registration journey, and contact form are UI demonstrations. Authentication, database persistence, campaign tracking, attribution, commission calculations, payments, email delivery, and production RBAC require backend services and integration before launch.
