# Problems

## 2026-12-23 — Local setup and map migration verification

Direct registry/DNS access is restricted in this execution environment.
MapLibre's exact registry-resolved dependency closure was seeded from the
existing Evera One package lock, then normal `npm ci` completed successfully.
No integrity checks were bypassed and no local file dependency was introduced.

Local `npm run build` compiled successfully but cannot collect page data without
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Vercel marks the
existing values sensitive/non-exportable. Use the existing Vercel preview build
for full validation; do not add dummy production configuration.

Native Chrome testing found an OpenFreeMap glyph request for U+1319D returned
404; MapLibre reported local glyph fallback. This is an upstream font-coverage
limitation, not an unhandled app exception. No glyph errors are suppressed.

The initial mobile preview revealed header overlap and controls behind the
project panel. Mobile overview framing, header visibility and control positioning
were adjusted. Final 393×852 and 1280×600 checks passed.
