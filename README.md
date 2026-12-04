# Jacob McCarthy

A personal project portfolio built with Next.js and deployed at [jacob-mccarthy.com](https://www.jacob-mccarthy.com).

## Run locally

```bash
npm ci
npm run dev
```

## Edit projects

Project data lives in `lib/projects.ts`. Add a project there and a detail page is generated automatically at `/projects/[slug]`.

## Before deploying

```bash
npm audit --audit-level=moderate
npm run typecheck
npm run build
```

The portfolio routes are statically rendered. This repository has no API routes, user uploads, or server-side credentials. Project preview assets live in `public/projects/`; remove an old image when changing its reference in `lib/projects.ts`.
