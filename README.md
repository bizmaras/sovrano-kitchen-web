# Sovrano Kitchen — Coming Soon

Luxury "Coming Soon" landing page for **Sovrano Kitchen** (Newark, DE).
Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as a fully static site.

## Requirements

- Node.js 18.18+ (20 LTS or 22 recommended)
- npm

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Quality checks

```bash
npm run lint       # ESLint (next/core-web-vitals + next/typescript)
npm run typecheck  # tsc --noEmit
npm run build      # static export to ./out
```

Preview the static build:

```bash
npx serve out      # or: python3 -m http.server -d out 4173
```

## Coming Soon mode

The single switch lives in [`lib/config.ts`](lib/config.ts):

```ts
export const COMING_SOON_MODE = readFlag(process.env.NEXT_PUBLIC_COMING_SOON, true);
```

- Default: `true` (renders the Coming Soon page).
- Override at build time with `NEXT_PUBLIC_COMING_SOON=false` (also accepts `0`, `off`, `no`)
  to render the full-launch home (`components/launch-home.tsx`, currently a placeholder).
- `NEXT_PUBLIC_*` values are inlined at build time, so redeploy after changing it.

Site copy, social links and metadata are also centralised in `lib/config.ts`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repo. Framework preset **Next.js** is detected
   automatically; keep the default build command (`npm run build`).
3. Optional: add the environment variable `NEXT_PUBLIC_COMING_SOON=false` when ready to launch, then redeploy.

Or with the CLI:

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # production
```

Because `next.config.ts` uses `output: "export"`, the `out/` directory can also be hosted on any
static host (Netlify, Cloudflare Pages, S3, GitHub Pages).

## Structure

```
app/
  layout.tsx        # fonts, <title> and OpenGraph metadata
  page.tsx          # switches between Coming Soon and launch home
  globals.css       # brand palette tokens, olive depth gradient, motion
  icon.svg          # favicon (flame mark)
components/
  coming-soon.tsx   # split-screen landing page
  intro-video.tsx   # first-visit intro video modal (+ rewatch control)
  launch-home.tsx   # placeholder for the full site
  icons.tsx         # inline Instagram / Facebook / pin icons
lib/config.ts       # COMING_SOON_MODE flag + site config
public/logo.png     # Sovrano logo
public/videos/
  sovrano-intro.mp4           # brand intro (committed, ~6.7 MB)
  sovrano-intro-poster.jpg    # static poster for reduced-motion / preload
```

## Intro video

On first visit (when motion is allowed), a near full-viewport overlay plays
`public/videos/sovrano-intro.mp4` once — muted autoplay with unmute. Brand name
stays visible above the player; **Skip** unlocks at ~6.5s (after the on-video
mark). When the clip ends, the overlay fades into Coming Soon (no loop).
“Seen” is stored in `localStorage` under `sovrano-intro-seen`. A small
**Watch intro** control remains for returning visitors (Skip available immediately
on rewatch).

`prefers-reduced-motion: reduce` skips the first-visit overlay entirely (page
loads normally); opening via **Watch intro** shows the poster with an explicit
Play control instead of autoplay.
```

## Brand palette

| Token    | Hex       | Use                                  |
| -------- | --------- | ------------------------------------ |
| Ivory    | `#F4F2ED` | Left panel background                |
| Brass    | `#F5B417` | Left panel border, highlights        |
| Olive    | `#71713E` | Right panel ("Relentless Olive")     |
| Ember    | `#EA6420` | Primary buttons / accents            |
| Gold     | `#F5B417` | Eyebrow, dividers, status, badges    |
| Charcoal | `#22221E` | Body text                            |

---

Turnkey concept, design & culinary development by **United Gastronomy**.
