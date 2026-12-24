# Frontend map

Read this first when fixing a bug, then open only the files it points to.

## Shared files

| What | Where |
|---|---|
| Page shell | `index.html` |
| Entry point, font imports | `src/main.tsx` |
| Section order (single page, no router) | `src/App.tsx` |
| Design tokens: colour, type, spacing, easing | `src/styles/tokens.css` |
| Base styles, focus ring, section colours, page container | `src/styles/global.css` |
| Reduced motion, CSS | `src/styles/global.css` |
| Reduced motion, Motion and GSAP | added in phases 2 and 3 |
| Header, skip link and nav links | `src/components/Header.tsx` |
| Footer and "Demo project" notice | `src/components/Footer.tsx` |
| Favicon | `public/favicon.svg` |

Section colours: `on-espresso` for header, hero, story and footer; `on-cream` for menu, gallery and visit.

## Sections

| Section | Component | Children | Hooks | Styles | Assets | Animation (library, trigger, cleanup) |
|---|---|---|---|---|---|---|
| Hero | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 2 |
| Story | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 3 |
| Menu | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 4 |
| Gallery | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 4 |
| Visit | shell in `src/App.tsx` | none | none | Tailwind classes | none | none yet, phase 5 |

## Symptom -> where to look

| Symptom | Where to look |
|---|---|
| Scroll jank | The section's animation entry above; no scroll animation exists yet |
| Pinning broken | Story, phase 3; also `overflow-x: clip` in `src/styles/global.css` |
| Layout shift | Font imports in `src/main.tsx`; image dimensions in the section |
| Mobile overflow | `.page` in `src/styles/global.css`; nav row in `src/components/Header.tsx` |
| Animation not firing | Reduced motion setting in the OS, then the section's animation entry |
| Wrong text or accent colour | `on-espresso` and `on-cream` in `src/styles/global.css` |
