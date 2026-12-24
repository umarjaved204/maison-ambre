# Frontend map

Read this first when fixing a bug, then open only the files it points to.

## Shared files

| What | Where |
|---|---|
| Page shell, hero image preload | `index.html` |
| Entry point, font imports | `src/main.tsx` |
| Section order (single page, no router) | `src/App.tsx` |
| Design tokens: colour, type, spacing, easing | `src/styles/tokens.css` |
| Base styles, focus ring, section colours, page container | `src/styles/global.css` |
| Reduced motion, CSS | `src/styles/global.css` |
| Motion setup and its reduced motion setting | `src/App.tsx` |
| Reduced motion, GSAP | added in phase 3 |
| Header, skip link and nav links | `src/components/Header.tsx` |
| Footer, "Demo project" notice, photo credit | `src/components/Footer.tsx` |
| Photo sources and licences | `CREDITS.md` |
| Favicon | `public/favicon.svg` |

Section colours: `on-espresso` for header, hero, story and footer; `on-cream` for menu, gallery and visit.

## Sections

| Section | Component | Children | Hooks | Styles | Assets | Animation (library, trigger, cleanup) |
|---|---|---|---|---|---|---|
| Hero | `src/sections/Hero.tsx` | none | Motion: `useScroll`, `useTransform`, `useReducedMotion` | Tailwind classes | `src/assets/images/hero-*` | Motion: headline lines on load, two photo layers on scroll; cleanup is automatic |
| Story | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 3 |
| Menu | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 4 |
| Gallery | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 4 |
| Visit | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 5 |

## Symptom -> where to look

| Symptom | Where to look |
|---|---|
| Scroll jank | The section's animation entry above |
| Pinning broken | Story, phase 3; also `overflow-x: clip` in `src/styles/global.css` |
| Hero image downloads twice | Widths and sizes must match in `index.html` and `src/sections/Hero.tsx` |
| Layout shift | Font imports in `src/main.tsx`; image dimensions in the section |
| Mobile overflow | `.page` in `src/styles/global.css`; nav row in `src/components/Header.tsx` |
| Animation not firing | Reduced motion setting in the OS, then the section's animation entry |
| Wrong text or accent colour | `on-espresso` and `on-cream` in `src/styles/global.css` |
