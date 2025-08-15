# BillingCard (React + MUI) – Demo App

This repo contains a reusable `BillingCard` component built with React, TypeScript, and Material‑UI (MUI). It demonstrates a custom theme delivered via `ThemeProvider`, responsive design from 360 px to 1440 px, accessible semantics, and keyboard‑navigable interactions.

## Run locally

```bash
pnpm i # or npm i / yarn
pnpm dev # or npm run dev / yarn dev
```

Open http://localhost:5173.

## Project structure

```
src/
  components/
    BillingCard.tsx
  theme/
    index.ts
    palette.ts
    typography.ts
  App.tsx
  main.tsx
```

## Component API (TypeScript)

```ts
type Price = { amount: number; currency: string; cadence: 'mo' | 'yr' }
type Feature = { label: string; included: boolean }
type BillingCardProps = {
  planName: string
  price: Price
  features: Feature[]
  highlighted?: boolean
  badge?: string
  onSelect?: (plan: { planName: string }) => void
  buttonLabel?: string
  className?: string
}
```

## Design & a11y notes

- Uses `sx` for styles and MUI components (no external CSS)
- Custom theme with palette + typography tokens
- Card content is semantically grouped (`role="group"`), lists use `List` + icons with `aria-hidden` when decorative
- Button includes an explicit `aria-label` to announce plan name
- Keyboard users can tab to the button to select the plan
- Responsive at common breakpoints; cards stack on small viewports and align in a row on larger screens

## Trade‑offs / extensions

- Could add monthly/yearly toggle and prorated price calculation
- Add snapshot tests and visual regression via Playwright
- Extract price formatter for i18n locales and currencies

## AI usage

Prompts and code were assisted in Cursor to accelerate scaffolding while maintaining code quality, types, and a11y checks.

## License

MIT – see `LICENSE`.



