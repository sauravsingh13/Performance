# Next.js Performance Optimization Demo

**What this shows**
- App Router + Tailwind + TypeScript
- Core Web Vitals friendly `next/font`
- Optimized `<Image />` usage with `sizes`, width/height, priority
- Dynamic import of heavy client component
- Caching headers + immutable static assets
- ISR example (`revalidate=120`)
- Bundle analysis via `@next/bundle-analyzer`
- Local Lighthouse CI + GitHub Action

## Quickstart
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Analyze bundle
```bash
npm run analyze
```
(Then inspect generated analyzer output in `.next`.)

## Run Lighthouse locally
In one terminal:
```bash
npm run start
```
In another:
```bash
npm run lh:ci
# See lh-report.html in project root
```

## Optimization checklist (use in client projects)
- [x] Fonts via `next/font` (`display=swap`, subset to reduce size)
- [x] Images: explicit width/height, `sizes`, `priority` for hero
- [x] Defer or lazy-load third-party scripts (`next/script`)
- [x] Dynamic import for heavy client-side components
- [x] Cache-Control for static assets (`immutable`) + security headers
- [x] ISR/SSG where suitable
- [x] Bundle analyzer to identify large deps
- [x] Lighthouse CI thresholds committed to repo

## Deploy
- **Vercel**: zero-config
- **AWS**: use SST/CDK or Amplify (Next SSR on Lambda@Edge), static assets on CloudFront
