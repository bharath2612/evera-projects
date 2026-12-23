# Decisions

## 2026-12-23 — Free public maps with the existing Evera identity

Use MapLibre GL JS 5.24.0 (same version as the CRM) with OpenFreeMap for both
public maps. Keep a local style, true-coordinate project dots, separated photo
cards and the current project panel. Remove satellite view as authorized.
Preserve the previous approved map palette. Show the public marketing location
on each photo card to address incomplete English basemap community labels
without hardcoded geographic corrections. Keep visible source attribution.
Leave Google Cloud credentials untouched for other consumers/rollback.

Vercel's existing Supabase values are non-exportable; validate the actual build
in a preview instead of inventing local credentials or weakening build checks.
