@AGENTS.md

# Project: halenur-gurel Portfolio

Personal portfolio site for Halenur Gurel (social media & content). Multi-page Next.js 16 App Router site with React 19 and Tailwind CSS v4.

## Tech Stack

| Layer | Library / Version |
|---|---|
| Framework | Next.js 16.2.4 (App Router, all pages static) |
| UI | React 19.2.4 |
| Styling | Tailwind CSS v4 (PostCSS plugin, no config file) |
| Analytics | @vercel/analytics |
| Fonts | Syne (display), Inter (sans), Caveat (handwritten accents), all via `next/font/google` |

## File Structure

```
src/
  app/
    layout.tsx                    # Fonts, metadata, Analytics
    globals.css                   # Tailwind import + design tokens (@theme inline)
    page.tsx                      # Home: hero, pillars, stat band, journey preview, selected work
    journey/page.tsx              # Six chapters with polaroids
    work/page.tsx                 # Work cards (newest first)
    work/my-channels/page.tsx     # Case study: own creator channels
    work/customer-relations/page.tsx  # Case study: SunExpress customer relations
    work/brand-content/page.tsx   # Case study: Eva Commerce brand content
    skills/page.tsx
    experience/page.tsx
    dev/page.tsx                  # Web dev projects (linked from "See the projects" cards on Home and Work)
  components/
    layout/  Header.tsx (active nav link), PageHero.tsx (navy hero), Footer.tsx (contact CTA)
    ui/      Button, Polaroid, StatBand, WorkCard, CaseFacts, NextCase, Reel (video), Carousel (swipe), FormatBlock, Section (Container, SectionHeading, Label, Pill)
  lib/
    data.ts                       # ALL copy, numbers and image paths
    cx.ts                         # className join helper
public/
  halenur-gurel.jpg               # Hero portrait
  images/journey/*.jpg            # Journey polaroids
  images/work/*                   # Case study images
  screenshots/*.png               # Dev project screenshots
```

## Design System ("Navy & Coral")

Tokens in `globals.css`, used as Tailwind classes (`bg-navy`, `text-coral-dark`, `font-hand`...):
navy #1f2a44 · coral #d2543c · coral-dark #b8432d · cream #f3ece2 (page bg) · paper #f7f2e9 (cards) · sand #e4dccd · ink #1b1f2a · ink-line #2c3345 · muted #5e554b · gold #d9b56e · sub #dce0ea · blush #f6ddd5.
Fonts: `font-display` (Syne), `font-sans` (Inter), `font-hand` (Caveat). Utilities: `.title-xl`, `.title-lg`. No dark mode.

## Conventions

- All page content lives in `src/lib/data.ts` (English) and `src/lib/data.tr.ts` (Turkish, same shape). Edit copy there, not in components. A change to one language usually needs the same change in the other file.
- Turkish pages live under `/tr/...`. Each `src/app/**/page.tsx` and `src/app/tr/**/page.tsx` only renders a view from `src/views/` with `lang`. Views read copy with `getContent(lang)` and build internal links with `localHref` (`src/lib/i18n.ts`). The EN/TR switch is in the header.
- Optional content: an empty string or empty list in `data.ts` hides that section on the live site. Search for `TODO` to find what still needs content.
- `site.cvUrl` empty hides every "Download CV" button.
- Images: put files in `public/images/...` and reference them as `/images/...` in `data.ts`.
- Landing page shows summaries only; details live on sub-pages. No bare big percentages on Home: numbers with context belong in case studies.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint
```
