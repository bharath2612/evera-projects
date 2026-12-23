# Current status

2026-12-23 — MapLibre + OpenFreeMap replacement released from `main` at
implementation commit `8358de3d35ad78418d3b84cb8f029e8df648c924`. Both public maps share the Evera
palette, custom project photo cards and preserved project-panel navigation.
Project location labels come from public project data. Satellite is removed.
Google SDK dependencies are removed; existing Cloud keys are not revoked.

## Verification

- Local `npm ci`: passed with 396 packages, using the existing CRM's pinned
  MapLibre dependency closure; no registry integrity checks were disabled.
- ESLint and TypeScript: passed.
- Map style/lifecycle suite: 4 passed, 0 failed.
- Local production build: compilation and TypeScript passed, page-data
  collection blocked by absent local Supabase public configuration.
- Final Vercel preview: `dpl_EtWhpXTbRyu7yit3x2s4maSerZpg` READY using existing
  preview configuration; production build completed.
- Desktop browser: map renders, four photo cards, panel navigation,
  keyboard Enter/Escape and lazy project location map checked.
- Final Chrome checks at 393×852 and 1280×600: overview, selected marker,
  scrollable panel/CTA, attribution and zoom controls visible.
- Final preview console: zero messages during the responsive check; preview
  runtime error/fatal scan over the last 15 minutes returned no logs.
- Provider emitted one missing uncommon glyph range (HTTP 404); MapLibre
  reported local glyph rendering fallback. No application exception observed.

## Production receipt

Deployment `dpl_Cz9j3UNinPD56UraWW26RReRDWuc` is READY and assigned to
https://project.evera.dev. Vercel logs confirm the build completed in 21s.
The live homepage was checked in Chrome: four photo cards, the Evera basemap,
OpenFreeMap attribution and zoom controls render without the Google warning.

No application work remains. Existing map credentials have not been revoked.
A documentation-only receipt commit may follow the implementation commit above.
