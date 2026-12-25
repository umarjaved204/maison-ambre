import '@astryxdesign/core/astryx.css'
import { defineTheme, Theme } from '@astryxdesign/core/theme'
import type { ReactNode } from 'react'

const muted = 'color-mix(in srgb, var(--color-espresso) 75%, var(--color-cream))'

// Values come from src/styles/tokens.css. Light only: Astryx is used on cream sections.
const ambre = defineTheme({
  name: 'ambre',
  tokens: {
    '--color-accent': 'var(--color-amber-deep)',
    // Astryx draws the focus ring on fields with this one.
    '--color-accent-muted': 'var(--color-amber-deep)',
    '--color-text-accent': 'var(--color-amber-deep)',
    '--color-icon-accent': 'var(--color-amber-deep)',
    '--color-on-accent': 'var(--color-cream)',
    '--color-text-primary': 'var(--color-espresso)',
    '--color-text-secondary': muted,
    '--color-icon-primary': 'var(--color-espresso)',
    '--color-icon-secondary': muted,
    '--color-background-surface': 'var(--color-cream)',
    '--color-background-popover': 'var(--color-cream)',
    '--color-border': 'var(--color-amber-deep)',
    '--color-border-control': 'var(--color-amber-deep)',
    '--color-border-emphasized': 'var(--color-amber-deep)',
    '--font-family-body': 'var(--font-body)',
    '--font-family-heading': 'var(--font-display)',
    '--text-body-size': '1rem',
    '--text-label-size': '1rem',
    '--text-supporting-size': '0.875rem',
    '--size-element-lg': '2.75rem',
    '--radius-inner': '0px',
    '--radius-element': '0px',
    '--radius-container': '0px',
    '--focus-outline-width': '3px',
  },
})

/** Loads all of Astryx's CSS, so import it only from lazy-loaded components. */
export default function AmbreTheme({ children }: { children: ReactNode }) {
  return (
    <Theme theme={ambre} mode="light">
      {children}
    </Theme>
  )
}
