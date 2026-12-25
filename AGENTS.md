# AGENTS.md

Read `FRONTEND_MAP.md` first. The Amber Hour design and the tokens in `src/styles/tokens.css` decide the look.

## Astryx

- Use `@astryxdesign/core` only for the menu tabs and the reservation form controls. Use Tailwind for everything else.
- Use native date and time inputs, not Astryx's `DateInput` or `TimeInput`.
- Don't use Astryx page templates, layout components or packaged themes, and don't import its `reset.css`.
- Change its colours and fonts in `src/components/AmbreTheme.tsx`, not on single components.
- Look up props with `npx astryx component <Name>` before using a component.
- Don't run `npx astryx init`: it adds general Astryx rules here that go against this file.
