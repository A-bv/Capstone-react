# Engineering notes

Supplementary detail for [Little Lemon (Web)](../README.md) — kept out of the
README so it stays lean.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` / `npm run dev` | Start the Vite dev server |
| `npm test` | Run the Vitest + Testing Library suite |
| `npm run lint` | Lint (React, Hooks, jsx-a11y rules) |
| `npm run typecheck` | Type-check with TypeScript (`tsc --noEmit`) |
| `npm run format` | Format with Prettier |
| `npm run build` | Production build to `dist/` |
| `npm run deploy` | Build and publish to GitHub Pages |

Every push and pull request runs **format → lint → typecheck → test → build** in CI.

## Project structure

```
src/
  components/   UI, the booking form, and the times reducer
  styles/       per-component CSS
  api.ts        mock reservations API (Meta spec)
```

## Accessibility

Keyboard-operable throughout, a focus-trapped contact dialog that restores
focus on close, ARIA-described form errors, `alt` text on every image, and
labelled star ratings.

## Testing

The suite (Vitest + React Testing Library) covers the booking flow, the nav,
the contact dialog, the error boundary, the times reducer, and the
accessibility of each page. Valid submits pass the data through and land on the
confirmation page, invalid and past-date submits are blocked, and changing the
date requests that day's times.

## Roadmap

Done: an error boundary around the routes, the booking reducer split into
its own module (Fast Refresh), lazy-loaded below-the-fold images, a full
TypeScript migration (source is 100% TypeScript, type-checked in CI),
broader test coverage (nav + contact dialog), and a message shown when a
reservation cannot be saved.
