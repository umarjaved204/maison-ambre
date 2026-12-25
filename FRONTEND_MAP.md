# Frontend map

Read this first when fixing a bug, then open only the files it points to.

## Shared files

| What | Where |
|---|---|
| Page shell, hero image preload | `index.html` |
| Entry point, font imports | `src/main.tsx` |
| Writing the page into the built HTML | `src/prerender.tsx`, `prerender.mjs`, `build` in `package.json` |
| Section order (single page, no router) | `src/App.tsx` |
| Design tokens: colour, type, spacing, easing | `src/styles/tokens.css` |
| Base styles, focus ring, section colours, page container | `src/styles/global.css` |
| Astryx theme and stylesheet, for lazy-loaded parts only | `src/components/AmbreTheme.tsx` |
| CSS layer order, Astryx text overrides | `src/styles/global.css` |
| Loading a part one screen before it shows | `src/hooks/useNear.ts` |
| Reduced motion, CSS | `src/styles/global.css` |
| Motion setup and its reduced motion setting | `src/App.tsx` |
| Reduced motion, GSAP | `pinned` query in `src/sections/Story.tsx`, matched in `src/styles/global.css` |
| Header, skip link, nav links and reserve button | `src/components/Header.tsx` |
| Footer, "Demo project" notice, photo credits | `src/components/Footer.tsx` |
| Photo sources and licences | `CREDITS.md` |
| Favicon | `public/favicon.svg` |

Section colours: `on-espresso` for header, hero, story, gallery and footer; `on-cream` for menu and visit.

## Sections

| Section | Component | Children | Hooks | Styles | Assets | Animation (library, trigger, cleanup) |
|---|---|---|---|---|---|---|
| Hero | `src/sections/Hero.tsx` | none | Motion: `useScroll`, `useTransform`, `useReducedMotion` | Tailwind classes | `src/assets/images/hero-*` | CSS `rise` in `src/styles/tokens.css`: headline lines on load. Motion: two photo layers on scroll; cleanup is automatic |
| Story | `src/sections/Story.tsx` | none | `useNear`, `useState`, `useEffect`, `useRef` | `.story-*` in `src/styles/global.css` | `src/assets/images/story-*` | GSAP ScrollTrigger: scrubbed timeline, loaded one screen before the section; `matchMedia().revert()` on unmount |
| Menu | `src/sections/Menu.tsx` | `src/components/MenuTabs.tsx` (Astryx) | `useNear`; Motion: `useSpring`, `useReducedMotion` | Tailwind classes; `src/components/AmbreTheme.tsx` | `src/assets/images/menu-*` | Motion: fade on tab change, photo tilt on mouse move; cleanup is automatic |
| Gallery | `src/sections/Gallery.tsx` | none | `useNear` | Tailwind classes, including reduced motion | `src/assets/images/gallery-*` | Motion: each photo uncovered once on scroll; cleanup is automatic |
| Visit | `src/sections/Visit.tsx` | `src/components/ReserveForm.tsx` (Astryx, native date and time) | `useNear`, `useState` | Tailwind classes; `src/components/AmbreTheme.tsx` | none | none |

## Symptom -> where to look

| Symptom | Where to look |
|---|---|
| Scroll jank | The section's animation entry above |
| Pinning broken | `.story-pinned` (CSS sticky, not a GSAP pin) and `overflow-x: clip` in `src/styles/global.css` |
| Story shows as a plain list | Expected with reduced motion, under 30rem height, or if GSAP failed to load |
| Hero image downloads twice | Widths and sizes must match in `index.html` and `src/sections/Hero.tsx` |
| Hydration error in the console | The first render must match the built HTML; see `src/main.tsx` and `src/prerender.tsx` |
| Layout shift | Font imports in `src/main.tsx`; image dimensions in the section |
| Mobile overflow | `.page` in `src/styles/global.css`; nav row in `src/components/Header.tsx` |
| Animation not firing | Reduced motion setting in the OS, then the section's animation entry |
| Menu shows two lists and no tabs | Expected if the tabs failed to load; `src/components/MenuTabs.tsx` |
| Wrong menu item, price or euro format | `categories` and `euros` in `src/sections/Menu.tsx` |
| Form missing, or "didn't load" message | `src/components/ReserveForm.tsx`, loaded by `src/sections/Visit.tsx` |
| Wrong form error or booking times | `validate` in `src/components/ReserveForm.tsx`; `tables` in `src/sections/Visit.tsx` |
| Astryx restyles our text, or its styles beat ours | `@layer` line and base text rules in `src/styles/global.css` |
| Wrong text or accent colour | `on-espresso` and `on-cream` in `src/styles/global.css` |
