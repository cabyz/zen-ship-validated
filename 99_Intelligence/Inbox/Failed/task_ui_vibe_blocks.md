Agent: artisan
Priority: high
Model: claude

# Mission: Install Shadcn/UI & Build "Vibe Blocks"

## Context
Our architecture is solid, but UI development is too slow. We need to install Shadcn/UI into `packages/ui` to get "Lego Blocks" for rapid development. We also want "Vibe Blocks" - pre-built marketing sections.

## Objectives

### 1. Install Shadcn/UI
- Target: `packages/ui`
- Configuration:
  - Style: New York
  - Base Color: Zinc
  - CSS Variables: **YES** (Crucial for theming/branding)
  - Components Path: `packages/ui/src/components/ui`
  - Utils Path: `packages/ui/src/lib/utils.ts`

### 2. Configure Theming
- Ensure `tailwind.config.ts` uses CSS variables for colors (primary, secondary, accent, etc.).
- Map these variables in `packages/ui/src/base.css` so they can be easily overridden by `apps/marketing` or `apps/app`.

### 3. Build "Vibe Blocks"
Create a new directory `packages/ui/src/blocks` and build these high-quality, responsive sections using Shadcn components:
- `Hero.tsx` (Headline, Subhead, 2 Buttons, Image/Video placeholder)
- `FeatureGrid.tsx` (3-col grid with icons)
- `PricingTable.tsx` (Toggle monthly/yearly, highlighted tier)
- `FAQ.tsx` (Accordion style)
- `Footer.tsx` (Multi-column)

### 4. Integration
- Export all blocks from `packages/ui/src/index.tsx`.
- Ensure they are typed correctly.

## Success Criteria
- I can import `{ Hero, Pricing } from '@repo/ui/blocks'` in the marketing app.
- They look consistent with the design tokens.
- Dark mode works out of the box.
