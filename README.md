# sudarshan-portfolio

Production-grade portfolio for Sudarshan Krishnan — ML Engineer, triple-major @ Purdue Honors.

**Stack:** Next.js 15 · TypeScript · Tailwind · React Three Fiber · Framer Motion · cmdk · Vercel AI SDK · Claude Sonnet 4

## Features

- ⚡️ **WebGL particle hero** — name-morphing shader with mouse parallax, scroll-driven dissolve to abstract field
- 🖱️ **Custom cursor** — spring-following ring with hover state changes (`view`, `play`, etc.)
- ⌘K **Command palette** — searchable navigation, projects, socials, actions
- 🤖 **Grounded AI chat** — ask anything about Sudarshan, powered by Claude Sonnet 4 with knowledge-base RAG (no hallucinations)
- 🎨 **Pure void + violet** design system — Geist Sans + Geist Mono + Instrument Serif
- 📱 **Mobile-first** — WebGL fallback, touch detection, reduced-motion support
- 🚀 **Edge-rendered chat API**, ISR-friendly project pages, sub-second TTFB

## Quickstart

```bash
# 1. Install
pnpm install
# or: npm install / yarn

# 2. Set up env
cp .env.example .env.local
# add your ANTHROPIC_API_KEY

# 3. Dev
pnpm dev
# → http://localhost:3000
```

Get an Anthropic API key at https://console.anthropic.com/.

## Project structure

```
app/
  api/chat/route.ts         # Streaming Claude endpoint (edge runtime)
  about/                    # /about
  uses/                     # /uses (the Twitter-shareable stack page)
  work/                     # /work archive
    [slug]/                 # /work/{project} dynamic case study
  layout.tsx                # Root layout — fonts, cursor, cmdk, nav, footer
  page.tsx                  # Homepage
  globals.css               # Design system + grain + scrollbar

components/
  hero/
    particle-hero.tsx       # WebGL particle field with name-morph shader
    hero.tsx                # Hero section with text overlay
  cursor/custom-cursor.tsx  # Spring-following cursor
  cmdk/command-palette.tsx  # ⌘K palette
  chat/chat-section.tsx     # AI chat UI
  work/                     # Experience + projects + education sections
  ui/                       # Nav, footer

content/
  data/projects.ts          # Single source of truth for projects
  data/experience.ts        # Work experience

lib/
  knowledge.ts              # Knowledge base for the AI chat (edit this!)

public/
  sudarshan.jpg             # Profile photo
  resume.pdf                # Downloadable resume
```

## Customizing

### To update content

- **Projects:** edit `content/data/projects.ts`
- **Experience:** edit `content/data/experience.ts`
- **AI chat knowledge:** edit `lib/knowledge.ts` — this is what the bot "knows"
- **Currently building note:** edit `app/about/page.tsx`
- **Uses page:** edit `app/uses/page.tsx`

### To swap the photo

Replace `public/sudarshan.jpg` with a new square image (kept as `sudarshan.jpg`).

### To change the hero text

The particle field samples the word "SUDARSHAN" — edit `components/hero/particle-hero.tsx`, line with `sampleTextPoints('SUDARSHAN', ...)`.

## Deploying

```bash
# Push to GitHub, then connect on Vercel.
# Add ANTHROPIC_API_KEY in Vercel → Project → Settings → Environment Variables.
```

Custom domain: point your domain to Vercel via DNS. Recommended: `sudarshank.dev` or `skrishnan.dev`.

## Performance notes

- WebGL hero auto-falls back to static text on devices without WebGL support
- `prefers-reduced-motion` disables all animations
- Particle count caps at 8000 — drops to ~3000 on mobile via DPR scaling
- Custom cursor disabled on touch devices (`pointer: coarse`)
- Chat is rate-limited to 10 msg/hr per IP

## License

MIT — but if you fork it for your own portfolio, change the colors, content, and copy. Don't be that person.
