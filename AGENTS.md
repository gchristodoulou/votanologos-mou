# Instructions for AI coding assistants (vibe coding rules)

Read this file before changing anything in this repository.

## What this app is
"Ο Βοτανολόγος Μου": a Greek-language PWA (React 19 + Tailwind CSS 4 + Vite 7) for a personal herb cabinet.
It is static: no backend, no accounts. User data lives in the browser (localStorage).
Hosted on Netlify. Every push to `main` triggers an automatic build and deploy (see netlify.toml).

## Project map
| File | Purpose |
|---|---|
| `src/herbs.js` | Default herb database (13 herbs). Add or edit herbs HERE. |
| `src/logic.js` | Goals, times of day, recommendation scoring, combined brewing plan. Pure functions, no UI. |
| `src/App.jsx` | All screens: Today (recommendations), Cabinet, Shopping list, Timer, Settings. |
| `src/index.css` | Tailwind import + theme colours (leaf greens, cream, clay). |
| `public/manifest.webmanifest`, `public/icons/` | PWA name, colours and icons. |
| `scripts/gen-sw.mjs` | Generates the offline service worker after each build. Do not hand-edit `dist/sw.js`. |

## Rules
1. Keep all UI text in Greek.
2. Keep the herb data shape: id, name, inStock, waterTemp, steepMinutesMin, steepMinutesMax, coverCup,
   roomTempHours, fridgeHours, potency, maxCupsPerDay, usageCycle, bestTime[], goals[], benefits, warnings, pairsWellWith[].
   Goal and time values must match exactly the ids in `GOALS` / `TIMES` in `src/logic.js`.
3. Never rename or remove localStorage keys (`votanologos.*.v1`): users would lose their cabinet.
   If the data shape must change, add a migration and bump the key suffix.
4. No new dependencies unless clearly needed. No backend, no tracking, no external CDNs (the app must work offline).
5. Make small, focused changes. One feature or fix per commit, with a clear commit message.
6. Bump `version` in package.json for every release (1.0.0 -> 1.0.1 for fixes, 1.1.0 for features)
   and add a line to CHANGELOG.md. The version is shown in Settings, so the user can confirm the phone has the update.
7. Before committing, `npm run build` must succeed.
8. Keep the medical disclaimer. Recommendations are general information, not medical advice.
