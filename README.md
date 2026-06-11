# Project Delta

Single-page interactive program site. Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion. Fully static, no backend.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

Easiest path:

```bash
npm i -g vercel   # once
vercel            # from THIS folder (where package.json is)
```

Or push this folder to a GitHub repo and import it at vercel.com.

### If the deploy fails, check these in order

1. **Root Directory.** `package.json` must be at the repo root. If you committed a
   parent folder (so the repo looks like `project-delta/package.json`), either move
   the files up, or set Vercel → Project → Settings → General → Root Directory
   to `project-delta`.
2. **Install step.** This project ships an `.npmrc` with `legacy-peer-deps=true`
   to avoid React 19 peer-dependency failures. Don't delete it.
3. **Read the actual error.** Vercel → Deployments → click the failed one → Build
   Logs. The first red line tells you whether it died on `npm install` (dependency
   issue) or `next build` (code issue).

## Structure

```
app/        layout (fonts/metadata), page (state), globals.css
components/ Hero, Assessment (diagnostic), Timetable, SessionDetail, Cta, TrajectoryField
lib/        sessions.ts — all program content + WhatsApp URL
public/     logo.svg, lockup.png, qr.png
```

All program copy lives in `lib/sessions.ts`. The WhatsApp invite link is the
`WHATSAPP_URL` export in the same file.
