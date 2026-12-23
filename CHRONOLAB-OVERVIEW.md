# ChronoLab — Project Overview

Interactive laboratory for comparing JavaScript date manipulation libraries.  
Designed with the Tesla-inspired system in `DESIGN-tesla.md`.

## Goal
Let developers compare date-fns, Day.js, Luxon, @internationalized/date, Temporal (and Moment.js as legacy) on the same inputs, with live results, code, bundle size, and edge-case behavior. Interface stays almost invisible.

## Tech Direction
- Next.js (App Router) or Vite + React
- TypeScript
- Client-side execution of libraries for playground
- URL state for shareable comparisons
- Tailwind or CSS modules following the design tokens below

## Pages & Sections

### 1. Home
- Full-viewport hero: title “ChronoLab”, one-line subtitle, primary + secondary CTA
- Next viewport: three quiet teasers (Playground, Bundle, Wizard)

### 2. Playground (core)
- Sticky control bar: date, time, timezone, locale, operation, Run button
- Side-by-side result columns (library name, large output, copyable code, notes)
- Share link + edge-case chips

### 3. Compare
- Filterable feature matrix (table)
- Edge-case Lab section reusing the column layout

### 4. Bundle Size
- Operation checklist
- Horizontal bar chart of tree-shaken sizes
- Presets for typical React use

### 5. Decision Wizard
- One question per viewport
- Thin progress line
- Final ranked recommendation + CTAs into Playground

### 6. Lab / Experiments
- Grid of experiment cards that preload the Playground

### 7. Reference (secondary)
- Sidebar + content for migration guides, React integration notes, Temporal polyfill

## Global Layout
- Sticky header (transparent → white on scroll)
- Persistent bottom “Ask” bar (optional)
- Minimal footer

## Design Constraints (from DESIGN-tesla.md)
- White canvas only
- Electric Blue `#3E6AE1` for primary CTAs exclusively
- Type weights 400/500 only
- 4px border-radius on buttons/inputs
- No shadows, no gradients, no decorative borders
- Separation by whitespace
- 0.33s cubic-bezier transitions

## Libraries to Support
- date-fns
- Day.js
- Luxon
- @internationalized/date
- Temporal (native + polyfill note)
- Moment.js (legacy label)

## Key Interactions
- Live multi-library execution
- Copy code snippet
- Shareable URL state
- Bundle size simulator
- In-browser micro-benchmark (optional)
- Decision wizard scoring

## Visual Polish Priorities
- Precise spacing (8px base)
- Consistent padding on controls and columns
- Font loading (Universal Sans or close geometric fallback)
- Subtle 0.33s transitions on hover/focus/state changes
- Column alignment and vertical rhythm
- Focus states that reserve border space (as in design system)

## Development Notes
- Keep all libraries client-side for the playground
- Use adapters so each library exposes the same operation interface
- Prefer immutable results; surface mutation warnings
- SSR-safe “today” handling where relevant
- Compact context mid-run when generating long component files
