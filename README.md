# Creative portfolio (Next.js)

Single-page editorial portfolio: a kinetic variable-font wordmark, a hover-preview work index, GSAP motion and Lenis-smoothed scrolling.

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

- **Loader** — a CSS-only 000 → 100 counter that wipes away into the hero (skipped for reduced motion)
- **Top bar** — fixed, difference-blended so it reads on both the paper and ink sections
- **Hero** — the name set in Archivo; letters widen and thicken near the cursor
- **About** — a statement that lights up word by word as you scroll
- **Work** — a project index; rows fill with ink on hover and a preview image follows the cursor
- **Stack** — two marquee rows that speed up and lean with scroll velocity
- **FAQ** — accordion
- **Contact** — the page folds into ink; form sends through Resend (`actions/sendEmail.ts`)

All copy and project data live in `lib/content/sections.ts`.

## Stack

| Area | Tech |
|------|------|
| Runtime | Node.js 24 (nvm, see `.nvmrc`) |
| Framework | Next.js (App Router), React 19, TypeScript |
| Styling | Project styles in `styles/site.css` (imported from `app/globals.css`, alongside Tailwind) |
| Typography | `next/font/google` — Archivo (variable width + weight), Instrument Serif (accents) and JetBrains Mono (labels) |
| Scroll & motion | Lenis (`hooks/useSmoothScroll.ts`), GSAP + ScrollTrigger; shared easings and durations in `lib/motion.ts` |
| Email | Resend + React Email |

## Behavior notes

- **Reduced motion** — with `prefers-reduced-motion: reduce`, the loader, intro, smooth scrolling, reveals, marquee and cursor effects are all off.
- **Custom cursor** — only on mouse/trackpad devices (`components/ui/Cursor.tsx`); it grows over links and hides over `data-cursor="hide"`.
- **Hero sizing** — `--name-fit` in `styles/site.css` sizes the name to fill its column; re-measure it if you change the name or font.
- **Local dev** — `next dev` on Turbopack currently fails to resolve `next/font/google`; `npx next dev --webpack` works.
- **Analytics** — `@next/third-parties/google` loads Google Analytics in the root layout (replace or remove the measurement ID for your own property).

## Project layout (high level)

- `app/` — App Router entry (`layout.tsx`, `page.tsx`, `globals.css`)
- `components/portfolio-page.tsx` — composes the page
- `components/sections/` — loader, top bar, hero, about, work index, stack marquee, FAQ, contact
- `components/ui/` — cursor, magnetic button wrapper, scroll reveal, rich text
- `components/providers/` — smooth scroll and toasts
- `hooks/` — Lenis integration
- `lib/content/` — site copy and project data
- `lib/motion.ts` — shared motion tokens and helpers
