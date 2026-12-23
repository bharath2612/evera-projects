# Current status

2026-12-23 — MapLibre + OpenFreeMap replacement implemented on `main`, verified in preview, pending
main push and production release. Both public maps share the Evera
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

Next: commit/push main and verify
production commit and rendering. No database changes are needed.
