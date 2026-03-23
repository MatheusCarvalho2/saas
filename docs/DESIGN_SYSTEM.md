# Modux Design System

Dark-mode-only design system for the Modux SaaS platform. Corporate clean aesthetic (Linear / Vercel / Stripe–inspired).

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4

## Color system

All colors are defined as CSS variables in `app/globals.css` (`:root`) and exposed as Tailwind utilities via `@theme inline`.

### Background layers

| Token        | Hex       | Usage                    |
|-------------|-----------|--------------------------|
| `bg-primary` | `#0B1220` | Page background          |
| `bg-secondary` | `#111827` | Cards, elevated surfaces |
| `bg-tertiary` | `#1A2333` | Inputs, secondary UI     |

### Brand

| Token                 | Hex       | Usage           |
|-----------------------|-----------|-----------------|
| `brand-primary`       | `#4F6BFF` | Primary actions |
| `brand-primary-hover` | `#6C82FF` | Hover state     |

### Typography

| Token          | Hex       | Usage              |
|----------------|-----------|--------------------|
| `text-primary` | `#E5E7EB` | Body, headings     |
| `text-secondary` | `#9CA3AF` | Secondary copy     |
| `text-muted`   | `#6B7280` | Placeholders, hints |

### States

| Token   | Hex       | Usage    |
|---------|-----------|----------|
| `state-success` | `#22C55E` | Success  |
| `state-warning` | `#F59E0B` | Warning  |
| `state-error`   | `#EF4444` | Error    |

### Borders

- Default border: `rgba(255, 255, 255, 0.05)` (token: `border` / `border-modux`).

## Components

- **Button** — `variant`: `primary` \| `secondary` \| `ghost` \| `outline` \| `destructive` \| `link` \| `default` (alias for primary). `size`: `default` \| `sm` \| `lg` \| `xs` \| `icon` \| `icon-sm` \| `icon-lg` \| `icon-xs`.
- **Card** — Uses `bg-card`, `border-border`, `rounded-xl`. Subcomponents: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `CardAction`.
- **Input** — Uses `bg-bg-tertiary`, `border-border`, `rounded-xl`, 200ms transitions.
- **Badge** — `variant`: `success` \| `warning` \| `error` \| `neutral`.

## Principles

- **Transitions**: 200ms ease for hover/focus.
- **Shadows**: No heavy shadows; keep surfaces flat.
- **Radius**: Default `rounded-xl` (0.75rem).
- **Typography**: Inter as primary sans; strong hierarchy (`text-sm`, `text-base`, `text-lg`, `text-xl`); slight letter-spacing on headings (`tracking-tight` / -0.025em).
- **Accessibility**: High contrast; use tokens only (no hardcoded hex in components).

## File structure

- `app/globals.css` — `:root` variables, `@theme`, `@layer base`, typography.
- `components/ui/button.tsx` — Button with CVA variants.
- `components/ui/card.tsx` — Card and subcomponents.
- `components/ui/input.tsx` — Text input.
- `components/ui/badge.tsx` — Badge with state variants.

## Extending (e.g. finance, inventory, sales modules)

- Add new semantic tokens in `:root` and map them in `@theme inline`.
- Reuse existing components; add new variants in CVA where needed.
- Keep new UI in `components/` with clear separation (e.g. `components/finance/`, `components/inventory/`).
