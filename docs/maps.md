# Evera public maps

## Architecture

The homepage (`src/components/map-explorer.tsx`) and project location cards
(`src/components/location-map.tsx`) use MapLibre GL JS 5.24.0 and OpenFreeMap.
The SDK loads via dynamic import; location cards initialize within 200px of
view. Unmount removes the map, markers, listeners, observers and timers.
`src/lib/map-style.ts` builds a local, version-controlled style using the
OpenMapTiles vector schema, public planet tiles and Noto glyphs. There is no
runtime dependency on an editable hosted style or Google Maps API.

The palette preserves the previous bronze road hierarchy, warm paper land,
evergreen labels and the approved green/water/rail exception. UI text remains
Plus Jakarta Sans; basemap text uses OpenFreeMap's Noto glyphs. Source palette
calculations remain in `google-maps-setup.md` as historical reference. Roads,
landmarks and label positions naturally differ between Google and OSM data.
Railways render as muted green dashed lines. Street maps only; no satellite
imagery provider is configured and the satellite toggle is removed.

## Labels and markers

Names prefer `name:en`, `name_en`, then `name:latin`, with native `name` fallback.
MapLibre 5 lazily loads its documented RTL plugin for Arabic fallback labels.
Provider data previously omitted an English Dubai South label. Each project
photo card now includes its existing public marketing location (for example,
Dubai South), without inventing map coordinates, geographic boundaries or
renaming other communities. There is no claim that upstream records are fixed.

Photo cards separate in screen pixels; dots remain at stored longitude/latitude.
The selected marker moves into the space left by the desktop panel or above the
mobile sheet. Mobile hides the overview header while a project is selected.
Zoom controls and attribution move out from behind the panel/sheet. Escape
closes the panel and restores marker focus. Map motion respects reduced motion.
The project page uses cooperative gestures to preserve page scrolling.

## Failure behaviour

A 20-second startup timeout, WebGL/SDK initialization error or resource error
shows retry controls. Home retains links to every published project; location
cards offer an OpenStreetMap link. Late startup responses can recover from a
timeout, but idle after a resource error does not hide the retry state. Retry
recreates the map and releases the previous instance. No Google fallback runs.

## Provider terms and dependencies

- https://openfreemap.org/ — commercial use allowed, no current request/view
  limits or API keys. The free public instance has no SLA.
- https://openfreemap.org/quick_start/ — local custom styles supported.
- https://maplibre.org/maplibre-gl-js/docs/API/functions/setRTLTextPlugin/
  — plugin used by the pinned MapLibre 5 version.

Keep OpenMapTiles and OpenStreetMap attribution readable and accessible. Runtime
network dependencies are `tiles.openfreemap.org` and `unpkg.com` (lazy RTL),
plus existing app/media hosts. Do not use OSM's volunteer raster tile endpoint
as an automatic fallback. An outage does not affect project-page access.

## Release and rollback

Run lint, TypeScript, `npm run test:maps` and a production build. Check all four
markers, Arché/Galleria overlap, desktop and mobile framing, attribution,
Escape/Enter, navigation, location-card lazy loading, and the retry path.
Search source/build requests for Google Maps SDK calls. The test suite validates
against MapLibre's actual style schema and tests timeout/error/cleanup behaviour.

Google map variables are unused. Leave the existing Vercel values and Cloud
key intact until other consumers and rollback needs have been checked.
Pre-migration production deployment: `dpl_6o2KAGvbAFAbeSAXb13ZxUsPbTnx`,
commit `b844c32390ef854457751d4e9d6ea3688cff59c4`. A rollback would restore the
old Google implementation and its unresolved billing/configuration issue.
