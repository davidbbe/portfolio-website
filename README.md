# Creative portfolio (Next.js)

Single-page, work-first portfolio: a pinned horizontal project gallery with expanding case studies, GSAP motion and Lenis-smoothed scrolling.

## Setup

This project requires **Node.js 24** via [nvm](https://github.com/nvm-sh/nvm). A `.nvmrc` file pins the major version.

1. `nvm install` (uses `.nvmrc`)
2. `nvm use`
3. `npm install`
4. `npm run dev`

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run clean` (removes `.next`).

If you use nvm, add this to `~/.zshrc` (or `~/.bashrc`) so entering the repo always selects Node 24:

```sh
autoload -U add-zsh-hook
load-nvmrc() {
  local nvmrc_path
  nvmrc_path="$(nvm_find_nvmrc)"
  if [ -n "$nvmrc_path" ]; then
    nvm use
  fi
}
add-zsh-hook chpwd load-nvmrc
load-nvmrc
```

## What’s on the page

The home route composes these sections in order:

- **Header** — hides while scrolling down, returns on scroll up; highlights the current section
- **Hero** — one-line thesis with a word-by-word reveal
- **Work** — pinned horizontal gallery; each card opens a full case study (shared-image transition, Esc to close, “Next project”)
- **About** — short bio and capabilities
- **FAQ** — accordion
- **Contact** — form that sends through Resend (`actions/sendEmail.ts`)

All copy and project data live in `lib/content/sections.ts`.

## Stack

| Area | Tech |
|------|------|
| Runtime | Node.js 24 (nvm, see `.nvmrc`) |
| Framework | Next.js (App Router), React 19, TypeScript |
| Styling | Project styles in `styles/site.css` (imported from `app/globals.css`, alongside Tailwind) |
| Typography | `next/font/google` — Bricolage Grotesque (display) and Inter (body) as CSS variables |
| Scroll & motion | Lenis (`hooks/useSmoothScroll.ts`), GSAP + ScrollTrigger; shared easings and durations in `lib/motion.ts` |
| Email | Resend + React Email |

## Behavior notes

- **Reduced motion** — with `prefers-reduced-motion: reduce`, smooth scrolling, reveals and the gallery’s scaling/parallax are off; the gallery still scrolls and case studies open without transitions.
- **Custom cursor** — only on mouse/trackpad devices (`components/ui/Cursor.tsx`); elements with `data-cursor="Label"` show a labelled bubble.
- **Local dev** — `next dev` on Turbopack currently fails to resolve `next/font/google`; `npx next dev --webpack` works.
- **Analytics** — `@next/third-parties/google` loads Google Analytics in the root layout (replace or remove the measurement ID for your own property).

## Project layout (high level)

- `app/` — App Router entry (`layout.tsx`, `page.tsx`, `globals.css`)
- `components/portfolio-page.tsx` — composes the page
- `components/sections/` — header, hero, work gallery + case study, about, FAQ, contact, footer
- `components/ui/` — cursor, magnetic button wrapper, scroll reveal
- `components/providers/` — smooth scroll and toasts
- `hooks/` — Lenis integration
- `lib/content/` — site copy and project data
- `lib/motion.ts` — shared motion tokens and helpers
