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
  navigation/   the Router and its routes
  presentation/
    pages/        one component per route
    components/   shared UI and the booking form
    styles/       per-component CSS
  logic/        the times reducer
  data/         mock reservations API (Meta spec)
  assets/       images
```
