# Changelog

Entry before every push: what was added, what is left. Newest first.

## 2026-12-23 — MapLibre presentation maps

**Changed** — Replaced both Google Maps implementations with MapLibre and
OpenFreeMap. Preserved the Evera map palette, photo cards, true-coordinate dots,
card separation and project panels. Added marketing location labels, keyboard
Escape handling, responsive framing and loading/error/retry states. Removed
the satellite controls and unused Google SDK dependencies. No database changes.

**Validation** — ESLint, TypeScript and four style/lifecycle tests pass. Final
Vercel preview is READY. Desktop map/panel/navigation, lazy location card and
393×852 / 1280×600 responsive layouts verified in Chrome. Local build compiles, but page-data collection requires
missing Supabase configuration; full builds run with Vercel's existing values.

**Released** — `8358de3` pushed to main; production deployment
`dpl_Cz9j3UNinPD56UraWW26RReRDWuc` READY. Live homepage rendering verified.

**Left** — None for this replacement; existing Google credentials retained.

## 2026-10-15 — Galleria traced SVG floor plan

**Changed** — Replaced Galleria's floor-sheet placeholder with a traced
16-residence SVG plate for floors 1–4, using the supplied screenshot's native
geometry. Existing availability styling, hover, keyboard/unit navigation and
shared-layout floor controls are reused. Preserved the source and a side-by-side
comparison in `docs/assets/`; tracing and verification: `docs/galleria-keyplan.md`.

**Validation** — Source-versus-rendered geometry comparison stays within 0.9
source pixels for all sixteen boundaries. Visually reviewed the complete SVG
against the source at 4× size and the mobile sheet. Browser checks passed for
16 positions on every floor, keyboard 14 → unit 114, mobile 03 → unit 203 and
no horizontal overflow. Existing Merdan/Arché plates compare unchanged to the
baseline. ESLint, TypeScript and production build pass.

**Left** — Production deployment verification after push.

## 2026-10-15 — Galleria interactive building rendering

**Changed** — Published the user-supplied Galleria image as a versioned public
marketing asset and configured the existing facade explorer for residential
floors 1–4. Measured slab guides keep the rooftop and ground floor outside the
selectable inventory. The existing floor sheets and live unit availability
are reused. Gallery/cover imagery and all unit records are unchanged.

**Validation** — Live desktop/mobile browser checks passed: image loaded,
four floor bands, correct 16-unit floor sheets, keyboard Enter/Escape, mobile
tap/close and no horizontal overflow. Visually reviewed top/bottom overlays
and mobile layout. Public view still returns all 64 units. Uploaded image hash
matched its downloaded copy. No frontend source or schema changed, so no app
build was needed. Geometry and asset reference: `docs/galleria-facade.md`.

**Left** — None for this rendering; the existing deployed page already uses it.

## 2026-09-30 — Refresh repository working instructions

**Changed** — Expand `AGENTS.md` with routes, public data boundaries, shared
assets, design and validation rules. Reconcile availability and key-plan
instructions with the shipped Available/Unavailable treatment.

**Validation** — Checked documentation against the latest changelog and
key-plan source; diff whitespace check passes. Documentation-only changes.

**Left** — No application or database changes; historical foundation-era
README/spec descriptions remain subject to the newer guide and changelog.

## 2026-09-22 — Unified public availability treatment (Unreleased)

**Changed** — Public inventory now presents only two unit states: **Available**
for units currently for sale, and **Unavailable** for every other public
status. Unavailable units remain visible and open their detail pages from the
stack, list, floor sheet and key plan, but their muted treatment and detail
page contain no sales CTAs or offer actions.

**Validation** — ESLint, TypeScript and production build pass. The build was
rerun with network access so Next.js could fetch the configured Google font.

## 2026-09-21 — Selectable public inventory exports

**Added** — The full presentation inventory now lets visitors select available
units in both Stack and List views. Selection persists across view and filter
changes, supports selecting or clearing the visible available set, and changes
the download action to export only the selected units.

**Boundary** — The PDF route accepts a bounded unit-number selection but still
re-reads the live public view and exports only currently available, priced
units. Reserved, sold, unreleased and crafted IDs cannot enter the PDF.

**Validation** — ESLint, TypeScript and production build pass. The shared
inventory PDF builder and existing filter/sort behavior remain unchanged.

## 2026-09-17 — Move project documents and reorder unit facts

**Changed** — Project document cards (Brochure, Factsheet, Payment Plan and Floor
Plans) now appear immediately above About. On unit pages, Handover occupies the
former Area position in the key-facts strip; total Area moves to Handover's former
position in Residence details. Suite area and Balcony remain separate. Missing
handover dates use the existing dash treatment.

**Validation** — Lint, TypeScript and production build passed. Browser checks at
1366px and 390px verified document order and the swapped labels/values on Arché
Residence and unit 204.

**Left** — No data/schema changes. No outstanding work for these layout updates.

## 2026-09-17 — Agent onboarding instructions refreshed

**Changed** — `AGENTS.md` now documents the current six-view/two-RPC public
contract, four public statuses, typography, Google Maps, shared assets,
inventory/PDF behavior, validation commands and source-document links.
Shared workspace rules live in `../AGENTS.md`.

**Left** — foundation-era README/spec descriptions remain historical; the
guide identifies later decisions. No application or database behavior changed.

## 2026-09-16 — Every country in the enquiry form's dialling code

**Fixed** — the enquiry dialog offered **35** dialling codes, hand-written as
"the markets Evera sells into". A buyer from Portugal, Morocco, Japan, Romania,
Greece or Brazil could not enter their own number at all. They either abandoned
the form — on the one conversion path this site has — or picked a wrong code,
and that wrong code arrived in the CRM as a real lead with an unreachable
number.

Now all **243** countries, from `src/lib/countries.ts`, which is **generated by
`evera-one/scripts/generate-countries.mjs`** — the same generator that writes
Evera One's copy, so the two cannot drift. Sources are ISO 3166-1 (names,
alpha-2) and Google libphonenumber (dial codes, ITU-T E.164). The copy here is
the **lean** variant: this site has no nationality field, so the demonym and
UN-member columns are dropped rather than shipped to every visitor.

**No new dependency.** `DialCodePicker` is built on a native input and a
`<ul>`: type to filter, arrows to move, Enter to choose, Escape to close, click
outside to dismiss. This site ships seven dependencies and no Radix or cmdk,
and one field is not worth an eighth. Typing a letter on the closed trigger
opens the list already searching for it.

**The list is portalled to the body.** In flow it was clipped by the dialog
card's `overflow-hidden` — which is there for the rounded corners — so only
about six of 243 rows could ever be reached. It now positions itself from the
trigger's rect and flips above when there is no room below. Verified at
1280×900, 1280×680 and 390×740; the earlier in-flow version looked fine in a
screenshot and was still broken, which is why the check measures the rendered
box instead of trusting the picture.

Search matches name, dial code, ISO code and alternate spellings, so `971`,
`ae`, `Deutschland` and `Burma` all land correctly, with the prefix-first
ranking from `country-search.ts`.

**Known cost.** `src/lib/country-search.ts` is a hand-copied mirror of Evera
One's, marked as such at the top of both. The repos share no package; ~60 lines
of pure function duplicated is cheaper than standing one up. If a third copy
ever appears, that trade stops being worth it.

**Left.** The `submit_public_enquiry` RPC validates the *shape* of a dial code
(`^\+[0-9]{1,4}$`) but not whether it is assigned, so `+9999` would still be
accepted from a crafted request. Evera One has `isAssignedDialCode` for exactly
this; the RPC could gain the same check.

## 2026-09-14 — A floor plan now says which floors it belongs to

**Added** — a strip across the top of the key plan in the floor sheet:
**SAME LAYOUT · FLOORS 2–6**, followed by those floor numbers as chips,
the open one filled.

**Why it sits on the plan and not with the floor headline.** It describes
the drawing, not the floor. Reading "4th Floor · 8 residences" and then a
plan, a buyer had no way to know whether that layout was this floor's
alone or the whole podium's — which changes what they are choosing
between. Once they know floors 2–6 are identical, the decision stops
being about layout and becomes about price, view and what is left.

So the numbers are the navigation: tapping one opens that floor, and the
residence list underneath swaps while the plan stays put. Comparing
availability across identical floors is now two taps instead of a
back-and-forth through the facade.

**Floors with a layout of their own say nothing** — Merdan's 7th, which
has its own plate, shows no strip. Silence is the correct output when
there is nothing to compare.

The range is **derived, not listed**: `floorsSharingPlan()` probes
`keyPlanFor()` across the project's floors and groups by plate identity,
since every plate is a module constant. Hand-listing the bands would
have been a second source of truth to drift out of step with `PLATES`.

## 2026-09-14 — The unit page gets the project page's top bar

**Changed** — the unit page and the full-inventory page each had a plain
inline "← Arché Residence" link where the project page has a sticky bar.
Same bar on all three now: home and back on the left, project name,
Inventory and Enquire on the right, staying put while the page scrolls.

The inventory page passes `hasInventory={false}` — that page *is* the
inventory, so the button would point at the section the reader just left.
Home, back and Enquire remain.

`ProjectTopBar` grew three optional props rather than a second
component, because the unit page sits one level deeper and two of its
destinations differ. **Back** returns to the project at the floor the
unit is on — the inventory grid people came from — not to the map. And
**Inventory**, an anchor on the project page, has to be a real link from
a unit. Defaults keep the project page byte-identical.

**A home button sits first in the bar**, on every page, always going to
the map. Previously a unit page could only step back to its project — no
one-click way out to the map from two levels deep.

Back is "up one level", which on a project page *is* the map, so the
arrow is dropped there rather than sitting beside a home button pointing
at the same place. A project shows home alone; a unit shows home then
back.

Enquire is now reachable from the unit page, which is the page someone
is on when they decide to ask.

## 2026-09-14 — Satellite view on the projects map

**Added** — a Map / Satellite toggle on **both** maps: top right of the
home explorer, and top left of the location card on a project page
(Google puts its zoom pair on the right, and that card is only 256px
tall, so the control there is smaller and sits on the other side).

It uses **hybrid** — imagery with the place names kept over it, because
the community name is half the information on a property map.

Those names arrived unreadable, and fixing it took a wrong turn worth
recording: there is **one** style and it applies to both map types. The
console's Map type selector previews a type, it does not give that type
its own document — pasting a hybrid style into the JSON tab overwrote
the roadmap one outright.

So the labels now use **dark text on a thick white halo** — the one
treatment that survives both backgrounds. `#ffffff` stroke at weight 4,
fills stepping through evergreen (`#2c3732` places and highways,
`#424c47` secondary, `#59625e` road names). White-on-dark would read on
imagery and look wrong on the paper-white roadmap; Google's dark-on-dark
default vanishes over pale sand.

POI labels are visible rather than hidden: the park names over desert
were the complaint, and the answer to an unreadable label is to make it
readable. The roadmap stays calm because only retail, food and drink,
lodging and services are silenced.

The control is ours, not Google's `mapTypeControl`: `disableDefaultUI`
removes that one, and it would not match the page. The toggle only calls
`setMapTypeId` on the existing map, so switching never re-runs the init
or re-creates the markers — and a map load is billed per `Map`
construction, so it costs nothing extra either.

The cloud style applies to the roadmap type only; satellite ignores it,
which is expected.

## 2026-09-14 — A shared link showed the Vercel triangle and no preview

**Fixed** — favicon and link previews. Pasting the site into WhatsApp
produced a bare URL with no card, and the browser tab carried the **Vercel
triangle**: `src/app/favicon.ico` was still the Next.js scaffold default,
never replaced.

The Evera mark now serves as `icon.png` and `apple-icon.png`, and the
scaffold's unused `next.svg` / `vercel.svg` / `file.svg` / `globe.svg` /
`window.svg` are gone with it.

**Open Graph.** `metadataBase` is the piece that was missing: without it
Next emits a relative `og:image`, and WhatsApp, iMessage and Slack all
refuse those — which is why there was no card rather than a broken one.
It reads `NEXT_PUBLIC_SITE_URL` and falls back to
`https://project.evera.dev`.

`public/og-projects.png` is a 1200×630 card built in the brand's own
typeface (Plus Jakarta Sans) on the brand ground, with the bronze mark
and a rule in `--brand-bronze` — 26 KB, well inside WhatsApp's appetite.

## 2026-09-14 — The map called Dubai South "Airport City"

**Changed** — both maps (the home explorer and the project location card)
moved from MapLibre + OpenFreeMap to the Google Maps JavaScript API.

**Why.** The old basemap was drawing our own communities as blank white
space, and the cause was the data, not the styling. Reverse-geocoding
Arché Residence against OpenStreetMap returns the suburb
`مدينة المطار` — "Airport City", the area's *former* name; it has been
**Dubai South** for years. Neither that feature nor its neighbours carry
a `name:en` tag at all, and a basemap renders the Latin name field, so
there was nothing to draw. Switching to another free provider would not
have helped: OpenFreeMap, MapTiler and Protomaps all read the same OSM
records. Google's UAE naming is current, in English, and is the map Dubai
buyers already use.

**Cost: none at our volume.** Dynamic Maps is free for the first 10,000
map loads a month and $7/1,000 after. One load is one map construction,
so a visitor who opens the home page and two projects costs three — the
allowance covers roughly 3,300 visits a month. Google has withdrawn the
old universal $200 credit, so that allowance is the entire free tier.

**What carried over unchanged**: the photo-card markers and their
horizontal declutter (Arché sits ~230 m from Galleria), the bronze dot,
the fly-to that keeps a pin clear of the sidebar, the zoom-only chrome,
and the lazy init that holds the SDK back until the location card scrolls
into view. Two things had to be rebuilt rather than ported, because
Google has no equivalent: `map.project()` became a Mercator world-point
delta scaled by 2^zoom (`pixelDelta`), and `flyTo`'s padding became a
computed centre offset (`centerLeftOfPanel`), since `panTo` takes none.
`maplibre-gl` is out of the dependencies.

**Shipped and verified.** The key and Map ID are set in Vercel across all
three environments, the site is live, and both maps were checked against
production rather than against the build: area names render (Dubai South
Residential District, South Bay, The Pulse Beachfront on the very card
that used to be blank white), the E-road shields are back, and the metro
line and its stations draw.

**The style took six rounds, and every failure was silent.** It is worth
recording why, because the schema gives no errors:

- The console's JSON editor is on the **cloud-based styling format** — an
  object with `backgroundColor` / `variant` / `styles`, each rule a single
  `id` with `geometry` and/or `label`. Fed the legacy
  `featureType`/`elementType`/`stylers` array it reported `Property
  stylers is not allowed`, then `Incorrect type. Expected "object"`, and
  **Apply produced the default map instead of failing**.
- `roadShield`, `roadSign` and `roadDetail` are children of
  `infrastructure.roadNetwork`, not of `…roadNetwork.road`. Written under
  `.road` they name nothing, and **a rule at a non-existent id is
  ignored without warning**.
- `label` and `geometry` are independent: hiding POI *labels* left every
  POI **polygon** unstyled.
- Above all: **an unstyled child falls back to Google's palette, not to a
  styled sibling.** That single fact produced Google's mint parks, the
  steel-blue residential streets through Emirates Hills and JLT, the
  yellow junction badges and the cream at JBR. The fix in the end was to
  style the roots — `infrastructure`, `natural.base`, `pointOfInterest`,
  `infrastructure.roadNetwork` — so anything not enumerated lands
  on-palette by default.

Each round was checked by rendering production and counting pixels, not
by reading the file; nothing here was visible by inspection.

**The greens break the derivation rule, deliberately.**
`--brand-evergreen` is a desaturated slate (oklab chroma 0.017), so
`color-mix` toward white produces grey at every percentage — a 40% mix
lands at a green bias of +3/255. The greens therefore hold evergreen's
**hue angle (166°)** and raise chroma instead: parks `#d5ede2`, golf
`#c9e6d9`, metro `#597e6e`. A narrow, documented exception in the spirit
of the one already sanctioned for `LEAD_STATUS_META`. Water takes the
smallest lift of the set (`#c7d4ce`) because it is a fifth of the home
map, and at park strength the page would read as a green map rather than
a calm one with green in it.

**What is left.**
- The style lives in the Google Cloud console against the Map ID, not in
  this repo. `docs/google-maps-style.json` is the source of truth, but
  **editing it changes nothing until someone re-publishes in the
  console** — no deploy involved, and equally no deploy needed.
- `docs/google-maps-style-legacy.json` keeps the original array. Unused
  by the console; it stays because the legacy format is what the `styles`
  map option takes, and because it documents three rules the new schema
  cannot express — `road.highway.controlled_access` (E311 can no longer
  be toned apart from an ordinary highway), global element rules, and
  `landscape.man_made` as an area wash.
- Quotas are the real cost guard, not the referrer restriction: the key
  is `NEXT_PUBLIC_` and visible in the page by design.

## 2026-09-11 — Offer floor-plan page kept its signature block

**Fixed** (mirrors evera-one)
- This route draws the floor plan at the full content width whatever its
  shape, with no height cap. A **portrait** plan — Olivo's 904 × 1130,
  where every other project's is landscape — grew to 604pt on a 483pt
  column and pushed the "Purchaser's / Seller's Initials" rules to
  y = −38, with the legal fine print below that. pdf-lib draws
  off-canvas silently, so the page rendered looking complete with
  nowhere to sign.
- The plan is now scaled to the room left after the area table, the
  initials block and the fine print are reserved, and centred when it
  shrinks. Landscape artwork is unaffected.

**Left**
- That page still exists twice — here and in evera-one's
  `src/lib/offer-pdf.ts` — without the "keep byte-identical" discipline
  `inventory-pdf.ts` has. This is the second bug that had to be fixed in
  both copies today. Worth collapsing.

## 2026-09-11 — Offer numbers lead with the unit

**Changed** (mirroring evera-one migration 0069)
- Sales offer numbers are `<unit>-<TYPE>-EVR-<project>-OFR-<year>-<serial>`
  now (`0801-1BR-EVR-OLV-OFR-2026-0009`). Minted by the same DB function,
  so nothing changes on this side except how the number renders.
- **The presentation offer PDF shrinks the number to fit its column.**
  This route carries its OWN copy of that header block, so the fix from
  evera-one's `offer-pdf.ts` had to land here too: at 9.5pt a `PENTHOUSE`
  number measures 198.8pt against a 161pt column and would have run
  through the "PROJECT LOCATION" heading beside it. It steps the size
  down to a 7pt floor rather than clipping or wrapping.
- The download filename drops its `-No<unit>` segment — the number
  already carries the unit.

**Verified**
- Measured all 12 unit-type codes in the catalog at a 4-digit unit
  number: every one fits the 155.1pt column. TOWNHOUSE is the tightest
  at exactly 7pt, which was the floor — so the floor is 6pt now, or the
  next long code would overlap the heading again.

**Left**
- That offer-PDF header is duplicated between this route and evera-one's
  `src/lib/offer-pdf.ts`, like `inventory-pdf.ts` but WITHOUT the
  "keep byte-identical" discipline — the two have already drifted.
  Worth collapsing.

## 2026-09-11 — The presentation inventory filters and sorts

From the client call (evera-one: `docs/specs/client-call-2026-09-11.md`).
The ask was to reach the same answers here that the CRM gives: which
1-bedroom is cheapest, and send me that list.

**Added** (per Bharath)
- **Stack ⇄ List toggle** on the full-inventory page. The list is a
  sortable price sheet — unit, floor, type, area, price, AED/ft², status
  — clicking a header cycles ascending → descending → back to the house
  order. Unpriced stock sorts to the bottom either way instead of
  pretending to be the cheapest thing in the building.
- **Price and area range filters**, plus an "Available only" chip, over
  BOTH views. One filter set, so the two views can never disagree.
- The count line names what is narrowing the view ("12 of 95 residences
  · filtered by type, price") and a **Show all** button clears it.
- **Download inventory carries every filter and the sort** —
  `?priceMin/?priceMax`, `?areaMin/?areaMax` and `?sort=<key>&dir=asc|desc`
  join the existing `?types=` — so the PDF is the sheet on screen, in the
  order it was put in. A param that isn't a finite number, or a sort key
  that isn't one of ours, is ignored rather than read as zero or thrown:
  a typo or a stale bookmark must never quietly empty the sheet.
- The PDF stays **available-only** whatever the list shows. It is the
  marketing document and its fixed-width A4 table has no status column,
  so sold stock in it would read as for sale.

**Changed**
- `ChessBoard` is a pure stacking plan now; the filter chips, legend and
  download button moved up into the new `PublicInventory` that owns the
  shared filter state. Filtering still DIMS rather than removes in the
  stack view — a stacking plan with holes stops reading as a building —
  while the list removes.

**Deliberately not done**
- **No Excel download here.** The client wanted the sales team to have
  the workbook and the public to have the PDF only. This site is public:
  anon key, whitelisted views, no login and no service-role key, so an
  Excel endpoint would hand the full inventory to anyone with the URL.
  The sales team's workbook is the CRM's, behind
  `crm.inventory.manage`. If it genuinely has to live on this host, it
  needs a signed expiring link minted by evera-one — a real piece of
  work, not a flag.

**Left**
- `src/lib/inventory-pdf.ts` is still byte-identical with the evera-one
  copy; this change didn't touch it, but the two must stay in sync.
- Not exercised against live data — build, typecheck and lint only.

## 2026-09-04 — Inventory download: multi-select types, offer-style plan pages

**Changed** (per Bharath)
- The stacking plan's unit-type chips are **multi-select** now — toggle
  several types (All types clears), non-matching cells dim, and
  Download inventory carries them all (`?types=a,b`; legacy single
  `?type=` still accepted by the export route). The PDF's header chip
  joins the labels ("1 Bedroom · 2 Bedroom only"), resolved against the
  full inventory so a type with nothing for sale still names itself.
- The inventory PDF's per-unit floor-plan pages are the **sales offer's
  floor-plan page** now (minus the signature block): FLOOR PLAN header
  with the unit №/type caption, accent rule, the plan artwork, the
  sq.m/sq.ft sellable-area table (balcony absorbs the rounding
  remainder) and the legal fine print — replacing the old full-bleed
  image + unit tag. `src/lib/inventory-pdf.ts` stays byte-identical
  with the evera-one copy; both sides updated together.

## 2026-09-02 — Merdan: every floor band gets its own key plan

**Added** (per Bharath, traced from the marketing stacking sheet)
- The floor selector previously rendered one plate style (the podium,
  floors 2–6) — now all five Merdan bands have their own traced plate:
  - **1st floor** (new 1132×992 space): residences 01/02/04 up top with
    04's five-step staircase edge, 01's foot, 02's double-stepped SW
    corner; 03's L-block reaching below the main slab with the shaft
    pocket biting its top edge; SAUNA (SHE) / GYM / SAUNA (HE) as grey
    amenity blocks (new `amenities` plate slot, non-interactive, with
    rotated labels for the narrow saunas).
  - **7th floor**: two residences on top (07 | 01, split at x678 with
    the lift-shaft pocket between them, corridor NE corner at x876);
    the podium's five below, positions shifted (06…02).
  - **8–14**: four quadrants — top like the 7th (04 | 01), bottom
    merged to 03 | 02 around the corridor stem and the x682 party
    wall; every podium door-notch/pocket preserved on the merged edges.
  - **15–18**: 04 returns to the full podium-08 shape (split at x478),
    01 spans old 01+02 with the shortened foot (down to the y315 shelf,
    up at x890); bottom matches 8–14.
- Method per docs/keyplan-tracing.md: the WhatsApp master measured at
  4× against the podium trace (frame fit exact to 1px), wall segments +
  ASCII junction probes + hatch-density checks (the shaft and stem are
  hatched corridor, not voids), then red-line overlays of every polygon
  on the artwork to verify edge-for-edge. DB positions confirmed against
  plate slots for floors 1/7/8/15.

## 2026-08-27 — Key plan: reserved units calm down

**Changed** (per Bharath)
- Reserved residences on the floor key plan were SOLID orange-500 with
  white labels — screaming against the soft plan. They now wear the CRM
  chess "Hold" treatment: a 24% orange tint on white, muted orange
  outline, deep-orange label, orange dot. All tones derive from
  `--color-orange-500` (the one palette var the plate already used).

## 2026-08-26 — Inventory PDF themed by the project's accent color

**Changed**
- The inventory download now themes to the project's `accent_color`
  (same override the web pages and the offer PDF already honor): accent
  where bronze sat, a darkened shade where evergreen sat — table band,
  chips, cover and unit tags included. Projects without an accent keep
  the house palette. Builder synced byte-identical with evera-one.

## 2026-08-25 — Handover renders as free text

**Changed**
- `handover_date` is free text in the DB now (evera-one 0055 — "Q4
  2027", "December 2027", …): `formatHandover` stops date-parsing and
  shows the text exactly as the team typed it, everywhere it appears
  (project page key facts, unit page, sidebar, offer PDF).

## 2026-08-24 — Inventory download on the full-inventory page

**Added**
- **Download inventory** button beside the chess board's legend: streams
  a branded Inventory List PDF from the new
  `/projects/[slug]/inventory/export` route (portrait; offer cover,
  designed table page with title, filter chip and
  Generated stamp, one floor-plan page per unit) honoring the
  selected type chip via `?type=<type_code>`. Builder
  `src/lib/inventory-pdf.ts` is a verbatim copy of evera-one's — keep
  the two identical. Only `available` units with a price are listed;
  an empty selection returns 404, media failures drop pages not the
  export.

## 2026-08-24 — Four new place icons

**Changed**
- Icon mirror (`src/lib/place-icons.tsx`) gains `burj-khalifa`
  (Building), `burj-al-arab` (Sailboat), `community` (Building2) and
  `road` (Road), matching evera-one's vocabulary.

## 2026-08-23 — Per-project accent color

**Added**
- **Each project can now carry its own accent** (`accent_color`, set in
  the evera-one CRM; migration 0050 there): a new
  `projects/[slug]/layout.tsx` overrides the site-wide `--brand` on a
  `display: contents` wrapper, so every brand utility and inline
  `var(--brand)` (key plan, facade picker) on the project, inventory and
  unit pages retints with zero component changes. Accent-only by
  design — hairline borders, muted washes and evergreen ink still derive
  from `--brand-bronze`, so pages stay recognisably Evera. Null/invalid
  hex → house bronze; `accentStyle()` in `lib/data.ts` validates before
  anything reaches an inline style.
- **Floor sheet**: portaled to `<body>`, so it escapes the wrapper — it
  now receives the validated accent as a prop and sets the var on its
  own portal root.
- **Sales-offer PDF**: the pdf-lib `BRONZE` accents (rules, section
  headings, price box border) become the project accent via
  `accentRgb()`; ink/muted/hairline unchanged, bronze fallback.
- `fetchProjects` wrapped in React `cache()` — the segment layout and
  page share one view read per request.

## 2026-08-23 — Required-field asterisks in the enquire dialog

**Changed**
- **Enquire Now dialog**: Full name and Phone (the two required
  fields) now carry a red `*` after the label, matching the existing
  "(optional)" tag on Email. Same convention as Evera One, where every
  required form field is now asterisk-marked.

## 2026-08-21 — Project page reflow, floor side sheet, unit page media

**Changed**
- **Project page**: sticky top bar (back arrow · name · Inventory +
  Enquire) replaces the back-link and the bottom slide-in bar; hero
  price line folded into the key-facts strip as a **Starting From**
  cell — order now Floors → Residences → Available → Starting From →
  Payment Plan → Handover, one row on desktop with per-count fillers;
  About is full-width, left-aligned and justified; Location/Nearby/
  Amenities moved below Documents; slideshow slides click open a
  full-screen lightbox. Map card mirrors the same fact order and the
  floors/launch-price overrides.
- **Floor explorer**: the centered dialog became a right-side sheet
  with the CRM unit-peek chrome (max-w-md, light scrim, 300ms
  off-canvas slide), **portaled to `<body>`**. Root cause of both the
  "never centered" and "ghost sheet mid-page on back-nav" bugs: the
  scroll-reveal wrapper kept a persistent CSS transform, making the
  section the containing block for position:fixed — `Reveal` now uses
  a one-shot keyframe (transform ends `none`) and overlays portal out.
- **Key plan**: only for-sale residences are interactive; unreleased
  fully greyed out, reserved solid orange, sold solid muted evergreen
  (white numerals on solids); the residence rows follow the same rule.
- **Unit page**: floor plan is a single expandable hero beside the
  sticky CTA card (one row); price band + Residence details (now
  3-col) full width below; a **Media** grid (unit shots then project
  artwork, square thumbs, shared portaled lightbox) replaces the
  slideshow. `hero-slideshow` remains project-page only.

## 2026-08-21 — Unit page joins the landing-page language

**Changed**
- Unit page media is the same **HeroSlideshow** as the project page,
  ordered floor plan → unit shots → project artwork. Slides gained a
  per-image `fit: "contain"` mode (white ground, padded, no gradient)
  so plans never crop; the dot indicators sit in an evergreen pill so
  they stay legible on white plan slides. `unit-gallery.tsx` retired.
- Header re-set: project eyebrow on top, title + status chip on one
  line, price directly under — and the loose facts row replaced by a
  **Residence details** hairline grid (same idiom as the key-facts
  strips): Type / Bedrooms / Bathrooms / Suite area / Balcony /
  Entrance / Finishing / Handover.
- CTA card: **Save (localStorage heart) removed**; in its place
  **View Offer** opens the sales offer inline in the same tab — the
  offer route now honors `?view=1` (Content-Disposition inline).
  Download Sales Offer unchanged.
- **"Similar on other floors" card removed** entirely.

## 2026-08-21 — Project page becomes a landing page

Spec: evera-one `docs/specs/project-presentation-revamp.md`. Data comes
from evera-one migration 0046 (already live) — every new section hides
when its field is empty, so existing projects render unchanged until
marketing fills them in.

**Added**
- **Hero slideshow** replaces the "Gallery" collage: cover image first
  then gallery in order, full content width, rounded, ~5s crossfade
  autoplay (pauses on hover/touch and in background tabs; off under
  reduced motion), arrows on fine pointers, dot indicators, swipe on
  mobile, evergreen bottom gradient per slide. One image → static
  frame; zero → section absent. Lightbox retired
  (`project-gallery.tsx` deleted).
- **About** re-set as a centered editorial column (max-w-3xl, eyebrow +
  serif heading), description split into paragraphs on blank lines.
- **Film**: poster + click-to-play YouTube embed (youtube-nocookie
  injected only on click; maxres poster detects the grey 120px
  "not found" thumb and drops to hqdefault).
- **Location / Nearby / Amenities** card per the approved reference:
  hairline-divided columns (each hides independently), MapLibre map
  (bronze dot, +/− controls, scroll-zoom off, initialises only when
  scrolled near) and icon rows from the shared vocabulary
  (`lib/place-icons.tsx`, unknown keys → MapPin).
- **Documents** row: Brochure / Factsheet / Payment Plan / Floor Plans
  download cards (`?download=` URLs), only when files exist.
- **Sticky CTA bar** after the hero (IntersectionObserver sentinels,
  safe-area padded, retires at the footer): project name + Inventory
  anchor + **Enquire** — `EnquireDialog` generalised to project-level
  enquiries (the RPC already tolerated a null unit).
- **Scroll reveals**: dependency-free `Reveal` (IntersectionObserver,
  one-shot fade/rise, honors reduced motion) wraps each section.
- Hero price line: manual `launch_price` always wins, rendered as
  "Starting From: {value}" (no double prefix when the text already says
  "from"); otherwise the live `availabilityLine`. Key-facts Floors
  prefers the manual `floors_label`; a **Payment Plan** cell follows it
  when `payment_plan_label` (0047) is set — the strip grows to five
  columns cleanly. Slideshow autoplay tightened to 3s.

**Left**
- OG/share imagery, doc-download analytics (both deliberately out of
  scope per spec). Playwright hooks are in place
  (`data-hero-slideshow`, `data-slide-dot`, `data-doc-card`,
  `data-sticky-cta`, `data-video-embed`, `data-location-card`).

## 2026-08-20 — Floor dialog fits short laptop screens

**Fixed**
- On 768px-tall / display-scaled laptops the floor dialog's fixed
  chrome (square logo at fixed width + headline + legend) ate the
  88dvh budget, leaving the key plan a clipped slice behind an inner
  scrollbar. Logo is now height-capped (h-14 w-auto) and the key-plan
  SVG's viewport-aware max-height applies at EVERY breakpoint (was
  lg-only, so narrow windows fell through to natural height). Roomy
  screens still bind on width — unchanged look there.

## 2026-08-20 — Honest availability labels: unreleased ≠ sold out

**Fixed**
- Facade floor tooltip stamped "Sold out" on any floor with zero
  *available* units — so fully **unreleased** floors (phased release,
  evera-one 0044) read as sold. Floor summaries now count unreleased
  and reserved separately; new `floorStatusLine`: unreleased stock →
  "Coming soon", held stock → "Fully reserved", only genuinely gone
  stock → "Sold out".
- Same collapse on the project cards' `availabilityLine`: a tower of
  unreleased units now reads "Launching soon", all-held "Fully
  reserved", instead of "Sold out".

## 2026-08-17 — Offer PDFs carry real offer numbers

**Added**
- Every offer download now mints a proper CRM offer number
  (`EVR-<project>-OFR-<year>-<serial>`, same yearly sequence as the
  sales team's offers) via the anon-safe `issue_presentation_offer`
  RPC (evera-one migration 0038). The number prints on the offer
  sheet's identity row and names the file
  (`<offerNo>-No<unit>-Sales-Offer.pdf`); the CRM records the
  `sales_offers` row and logs generated + downloaded on the unit's
  audit trail. Numbering failure never blocks the download — the PDF
  just goes out unnumbered with a console warning.

**Left**
- Nothing — server-side only, no UI change.

## 2026-08-15 — Map declutter: neighbouring markers no longer stack

**Fixed**
- Arché sits ~230 m from Galleria in Dubai South, so their photo-card
  markers stacked at any usable zoom — one project was invisible. The
  map now slides colliding card bodies apart horizontally in screen
  space (recomputed on zoom, animated): every location dot stays on its
  true coordinate, and the shift eases back to zero once zoom actually
  separates the pair. Hovered markers also rise above their neighbour's
  card. Verified headless at overview and max zoom.

## 2026-08-15 — Arché Residence: key plan + facade assets

**Added**
- **Arché Residence** joins the floor explorer: brand entry (transparent
  logo, `public/projects/arche-residence/logo.png`), facade render
  (`public/facades/arche-residence-front.jpg`; guides live in the
  project's `facade_config`, fitted by slab-edge detection), and the
  typical-floor key plan for floors 1–6.
- `ARCHE_TYPICAL` plate (1192×1061): ten residences in a U around the
  open courtyard, traced programmatically from the brochure unit map
  (red-block connected components → simplified contours) — 07's curved
  street corner and every notch are measured, not eyeballed. The
  artwork's duplicate "105" label is corrected to position 06.

**Left**
- Arché stays hidden until `is_published` flips in evera-one.
- Real per-floor plates if the client ships floor-specific artwork.

## 2026-08-03 — Header logo on the title row

**Added**
- The header logo now shares the "Sales Offer" title row (bottom on the
  title baseline) instead of floating above it; `offer-icons.ts` synced
  with evera-one (gains the extra-field icon set used by lead offers).

## 2026-08-02 — Offer sheet: header logo, Date field, fine-print disclaimer

**Added**
- Public offer sheet (page 2): the project logo moved into the header
  (top-right, replacing the date) and a **Date** field took the old
  Project slot in the identity row; the location now rides next to the
  header project name. The unit type is unbolded and bracketed at 9.5pt
  muted beside the large unit number ("501 (1 Bedroom)").
- Page 3 disclaimer under the signature lines is legal fine print now
  (7pt, tight leading) — intentional small type.
- Mirrors the same changes in evera-one's lead-offer generator so both
  surfaces stay pixel-consistent.

**Left**
- Floor-plan cards for the remaining unit positions; logos and offer
  covers for Olivo Park + Galleria.

## 2026-07-30 — Detail icons on the offer sheet

**Added**
- The signatures page (page 3) now renders for **every** unit — when a
  unit has no floor-plan artwork yet, the plan slot stays blank (layout
  positions unchanged) while the sellable-area table, initials lines
  and drawings disclaimer are always present. Applied to lead offers in
  evera-one too. Every offer is now uniformly 3 pages.
- Every unit-details label on the offer PDF now carries a small line
  icon (suite → square, balcony → sun, total → ruler, price/ft² → tag,
  bath, bed, floor → layers, entrance → door, finishing → roller) —
  lucide path data extracted into `src/lib/offer-icons.ts` and drawn
  with pdf-lib's SVG paths, so the PDFs share the site's icon language.
  Applied to both the public offer and evera-one's lead offers.

## 2026-07-30 — Podium amenities explorer

**Added**
- A pulsing **"Podium amenities"** trigger sits on the podium block of
  the Merdan facade; clicking it opens a full-screen explorer over the
  top-down podium layout with six labeled hotspots — Swimming Pool,
  Kids Play Area, Basketball Court, Podium Seating, Green Oasis and the
  Barbecue Gazebo (balconies deliberately excluded). Hover/tap a marker
  for its name + one-line description on a translucent card (flips
  above the marker near the image edge); Esc/backdrop closes.
- Config-driven per project (`src/lib/amenities.ts` — artwork + marker
  positions in %, verified against the layout with a drawn overlay
  before committing); other projects get the trigger the moment their
  config lands. E2E: 54 checks.

## 2026-07-30 — Photo map markers + corrected pins

**Added**
- Map markers now show the project's first render as a photo card
  (96×64, white border, hover lift) above the name pill — so the
  building shape reads at a glance. Exterior renders published for
  Galleria and Olivo Park too, so all three markers carry photos (and
  their project pages/sidebars gained the render as gallery + cover).
- All three pins moved to their exact Google Maps place coordinates
  (user-supplied links): Merdan 25.0392,55.2043 · Olivo Park
  25.0682,55.2091 · Galleria 24.9455,55.2254 (DB update, no code).

## 2026-07-30 — Floor-plan page in the sales offer

**Added**
- **Page 3 of the offer** for units with floor-plan artwork: the plan
  card full-width, a Sellable Area table (sq.m computed from stored
  sq.ft), Purchaser's/Seller's initials lines and the standard drawings
  disclaimer — mirroring the team's signed offer sheets. Skipped
  gracefully for units without a plan (offer stays cover + sheet).
- Four Merdan floor-plan cards mapped and published as
  `unit_public_media kind='floor_plan'` for 15 units: 3BHK 01
  (1501/1601/1701/1801), 1BHK 05 (205–605), Studio 03 (203–603) and
  Studio 703. Same page added to lead offers in evera-one.
- E2E: 51 checks (plan-page presence + content).

**Left**
- Floor-plan cards for the remaining positions (01/02 podium, 02/04
  tower floors, floor 1, etc.) — drop-in via the same unit-media path.

## 2026-07-29 — Offer sheet layout polish

**Added**
- Offer sheet reworked (user feedback, applied to both the public route
  and evera-one's lead-offer builder): unit details in two columns —
  areas + auto-calculated price/ft² left, bathrooms/bedrooms/floor
  (+ entrance/finishing) right; the unit number reads large with its
  type inline ("501 — 1 Bedroom"); the payment-plan TOTAL is now the
  prominent figure while the fee-inclusive initial-payment line is
  deliberately quiet; and the Project field renders the **project
  wordmark** (new 'logo' media kind, evera-one migration 0016 — Merdan's
  logo uploaded; text fallback for projects without one).

## 2026-07-29 — Offer PDFs go config-driven

**Added**
- The public sales offer is now fully configuration-driven (schema in
  evera-one, migration 0015): **page 1 is the project's offer cover**
  (Merdan's marketing one-pager, configurable per project in Evera One's
  Offer Settings), the sheet is titled with the **project name**
  ("MERDAN RESIDENCES — Sales Offer") instead of Evera Developments, the
  **payment plan comes from the DB per unit type** (Studio 50/50, 1BHK
  40/60, 2/3BHK 30/70 — `public_payment_plans` view, code fallback kept),
  and gallery pages are gone: every offer is exactly cover + sheet.
- Unit data enriched: suite/balcony areas, bedrooms, bathrooms flow from
  the DB into the offer sheet and the unit page facts; the project
  page's About section renders the configured description.
- E2E grown to 49 checks incl. PDF content (page count, project-name
  header, per-type plan amounts).

**Left**
- (unchanged from previous entry)

## 2026-07-29 — Enquire Now: website enquiries become CRM leads

**Added**
- **Enquire Now** replaces the mailto "Make a Request" on unit pages: a
  branded dialog (full name, dialling code + phone, optional email) that
  carries the project + unit automatically and submits straight into the
  CRM through the new whitelisted `submit_public_enquiry` RPC (evera-one
  migration 0014). The lead lands `source='website'` with project +
  unit-type preferences; **assignment follows the rotation master
  switch** — round-robin picks a salesperson while on, otherwise the
  lead waits in the unassigned pool. Repeat enquiries append a note to
  the existing lead instead of duplicating it (15-minute dedupe);
  inline validation, success state, Esc/backdrop close.
- Anon surface grows by exactly one RPC — validation, contact dedupe
  (by phone, then email), assignment and a flood guard all run inside
  the SECURITY DEFINER function; still zero service keys in this repo.
- New enquiry E2E suite (8 checks): CTA, inline validation, Esc,
  lead created + auto-assigned (2 feed events), duplicate suppressed,
  rotation-off → unassigned, cleanup + rotation restored. Main suite
  still 45/45.

**Left**
- Enquiry notifications to the assignee (email/WhatsApp); reCAPTCHA if
  spam ever appears; the rest unchanged.

## 2026-07-29 — Facade-first explorer: floor card becomes a dialog

**Added**
- Reworked the project-page inventory interaction (user request): the
  facade render now stands alone as the hero (height-capped, centered),
  and **clicking a floor band opens that floor's brochure card as a
  dialog over the render** — wordmark header, floor headline +
  availability, interactive key plan, residence rows, type filter +
  legend. ▲▼ buttons and ↑/↓ keys step floors inside the dialog; Esc or
  the backdrop closes it; body scroll locks while open.
- `?floor=N` deep links now open the dialog directly (closing clears the
  param); legacy `?unit=` redirects unchanged. Retired with the side
  card: hover-glide previews, wheel stepping and the floating floor
  badge — the facade hint reads "Tap a floor to see its residences".
- E2E suite rewritten for the dialog model (45 checks, all green).
- CTA labels title-cased everywhere (user feedback): View Project
  Details, Download Sales Offer, Make a Request, View Full Inventory.
- **New full-width facade render** (user-supplied 1920×1080 front view,
  `public/facades/merdan-residences-front.jpg`, replacing the square
  crop): the explorer now goes full-bleed (~24px viewport margins) and
  the render is width-driven. Floor-band guides re-fitted by measuring
  the slab lines programmatically — 18 equal bands land on the actual
  slabs, floor 18 directly under the crown rail and floor 1 at the
  amenity-deck row (first fit was off by one row — user caught it;
  corrected and re-verified with zoomed hover screenshots of floors 18
  and 1 before updating `facade_config` in the DB).

**Left**
- (unchanged from previous entry)

## 2026-07-28 — Public stacking plan + sidebar CTA rename

**Added**
- **Project gallery live for Merdan** — four exterior renders (front,
  perspective, back, bird view; 8000px TIFFs converted to 2400px JPEGs)
  published to the public bucket under
  `projects/<slug>/gallery/gallery-NN.jpg` via the new
  `evera-one/scripts/upload-project-media.mjs` (backed by migration
  `0013_public_project_media.sql`: `project_public_media` table +
  `public_project_media` view). The project page's Gallery section now
  renders a fixed three-tile collage (big lead + two stacked tiles, the
  last carrying a +N veil when more renders exist) that opens a
  full-screen slideshow — arrows, arrow keys, Esc, counter. Placeholder
  kept for projects without renders; the map sidebar header shows the
  first render as its cover instead of the gradient.
- **Full inventory sheet** `/projects/[slug]/inventory` — the public
  version of the dashboard's chess view: floors as rows (top first), one
  cell per residence tinted by status (green/amber/grey), type code in
  the cell, tooltip with type/area/price, every cell linking to its unit
  page. Type chips dim non-matching cells; legend + live availability
  count. Reached via a **"View full inventory"** button beside the
  Inventory heading on the project page (all projects with stock).
- Map sidebar CTA renamed **"Check inventory" → "View project details"**.
- E2E grown to 41 checks (button navigation, 95 cells, cell links,
  filter dimming, leak guard).

**Left**
- (unchanged from previous entry)

## 2026-07-27 — Dedicated unit pages, public media bucket, sales-offer PDF

**Added**
- **Dedicated unit page** `/projects/[slug]/units/[unit]` — every unit
  click now navigates here (floor-explorer rows + key plan, classic grid
  cards; legacy `?unit=` deep links redirect). Gallery from the new
  public bucket (main frame + thumbnails, arrows, count badge, branded
  placeholder when no media), status chip + serif headline, price/area/
  ft²/floor band, facts (type, entrance, finishing, handover), sticky
  sales aside (request/call/WhatsApp/share/save) and **similar residences
  on other floors** (same type, available first, cross-linked). Reserved/
  sold pages show a status note, never a price. The unit dialog is gone.
- **Public media storage** (schema in evera-one, migration
  `0012_public_unit_media.sql`): public `public-media` bucket organised
  as `projects/<slug>/units/<unit>/gallery-NN.jpg`, `unit_public_media`
  table (service-role writes) + `public_unit_media` whitelisted view.
  Upload via `evera-one/scripts/upload-unit-media.mjs <slug> <unit>
  <folder>` — Merdan **No.501** published with 11 interior renders.
- **Sales offer PDF** — "Download sales offer" on available units hits
  `/units/[unit]/offer` (pdf-lib): page one is the offer sheet — identity
  + completion, unit details, price banner, the project's standard payment
  plan (10/10/5/7.5/7.5/60, per-project config in `src/lib/offer.ts`
  until Books lands), DLD 4% + Oqood AED 5,000 fees and the initial
  payment on reservation; then **gallery pages with every published
  render** (two per page, full width, branded header + page numbers,
  pulled live from the public bucket — the offer still ships without
  them). Attachment headers; 404 for reserved/sold.
- E2E grown to 35 checks: page navigation from key plan/rows/grid, legacy
  deep-link redirect, gallery (11 thumbs, switching), offer PDF headers +
  magic bytes, sold-unit 404 + note, similar list, leak guards.

**Left**
- Real payment plans + completion dates from the Books module (replace
  `src/lib/offer.ts` config); floor-plan images (`kind='floor_plan'`) in
  the gallery; enquiry → CRM lead; deployment.



## 2026-07-27 — Immersive 30/70 floor explorer (brochure-style, Merdan)

**Added**
- `FloorExplorer` replaces the inventory layout on projects with a facade
  render: the building takes ~70% of the split (height-capped to the
  viewport), and a brochure-style **floor card** fills the left ~30% —
  project wordmark (new asset `public/projects/merdan-residences/logo.png`)
  → serif "4th Floor" headline with ▲▼ stepper → key plan → that floor's
  residences → type filter + status legend. Card and render sit equal
  height; the residence list scrolls inside the card.
- **Floor stepping**: arrow buttons, ↑/↓ keys, clicking a facade band, or
  the mouse wheel over the render (throttled; releases to normal page
  scroll at the top/bottom floor so it never traps). Selected band stays
  bronze-lit; a floating "Floor N / 18" badge sits on the render. Card
  content swaps with a soft `floor-swap` entrance (reduced-motion aware).
- **Key plan traced as live SVG** (`src/lib/keyplan.ts` +
  `KeyPlan` component): the Merdan podium plate (floors 2–6, residences
  01–08 around the hatched corridor) — hovering a residence row or the
  plan itself fills that unit bronze with a white label (brochure
  treatment), sold units read muted, clicking opens the unit dialog.
  Floors without traced artwork (1, 7–18) get a coming-soon placeholder;
  plates are drop-in when artwork arrives.
- **Plate retraced pixel-exact** (user feedback — "details matter"): wall
  segments measured programmatically from the brochure artwork (1264×778
  master) instead of eyeballed. Every printed detail is preserved: the
  slanted west plot edge, 08's shaft cut-out and its narrow leg down the
  slant, 01's L-shaped entry foot, 02's staircase steps, 05's T-shape
  with the door notch in its top bar, 06/04 wrapping under the bar's
  corners, 03's edge notch, the corridor wedge between 08's leg and 07.
  Hatch matches the print (steep ~23° lines, measured spacing); walls,
  label weight/tracking and colors matched to the artwork via brand
  tokens.
- **Subtle status on the plan** (user feedback, two rounds): full
  green/orange status fills were tried and rejected as too loud —
  reverted to the brochure treatment (white residences, bronze fill +
  white numeral on hover). Status now shows as a small legend-colored dot
  under each unit number (green available / orange reserved / grey sold)
  with sold shapes lightly greyed.
- **Tracing playbook**: `docs/keyplan-tracing.md` — the full
  measure-don't-eyeball method (wall-mask segment extraction, slant/hatch
  measurement, ASCII junction probes, transcript image recovery,
  verification loop) so future plates (Merdan 1/7/tower, Olivo, Galleria)
  are built the same way.
- Type filter now dims non-matching residences (list + plan) and the
  facade tooltips/tints follow it. `?floor=N` / `?unit=NNN` deep links
  kept. Olivo/Galleria (no facade) keep the classic grid untouched.
- **Full-bleed + glide** (user feedback): the explorer now breaks out of
  the page column to ~24px viewport margins; the facade column hugs the
  render exactly (auto grid track) and the card absorbs all remaining
  width — container queries flow the residences into two columns when the
  card is wide, and the key plan scales with viewport height (grows on
  tall monitors, compact on laptops so the list stays visible). Hovering
  a floor band now **previews that floor live in the card** (no click
  needed; hover swaps skip the entrance animation so gliding never
  strobes) — click/step/wheel still commit the `?floor=` deep link.
- E2E: 24 checks (stepper/keyboard/wheel + boundary release, band click +
  hover glide, plan hover/click sync, placeholder floors, deep links,
  filter dimming, status-leak guard, mobile stacking, zero console
  errors). tsc + eslint clean.

**Left**
- Key plan artwork for floor 1, 7 and the tower plates (8–14, 15–18) —
  slot into `src/lib/keyplan.ts` when Evera supplies them.
- Media in the unit dialog (floor plan/gallery) — needs the media proxy.
- Enquiry → CRM lead (phase 2), real content/galleries, facade renders for
  Olivo + Galleria, exact plot pins, deployment.

## 2026-07-23 — Facade floor-picker + public unit grid (Merdan live)

**Added**
- `FacadePicker`: the Merdan render (downscaled to 1700px, ~700 KB) with
  one interactive SVG band per floor, interpolated from two guide lines in
  `facade_config` (fitted in evera-one via slab-edge detection). Hover =
  brand-tinted band + tooltip with live availability and per-type counts
  ("Floor 12 · Available: 4 · 2BR ×4"); sold-out floors tint dark and say
  so; click selects; keyboard accessible (listbox/option, Enter/Space).
- `InventoryExplorer`: floor-by-floor unit grid — available cards in green
  with price, area, AED/ft²; Reserved (amber) and Sold (gray) cards
  price-free; type filter chips; status legend; floor rail buttons.
  Facade and grid stay in sync: selecting a floor from either highlights
  the row, scrolls to it, and writes a shareable `?floor=N` deep link.
- Wired into `/projects/[slug]#inventory` — projects without a facade
  config (Olivo, Galleria) get the grid alone; "Launching soon" empty
  state unchanged. `building` (entrance) now flows through the data layer.
- E2E: 14 checks (18 bands render, tooltips, selection + deep links, type
  filter, price hidden on non-available, no console errors).
- Layout polish (user feedback): facade enlarged to ~58% of the split
  (1.35fr vs 1fr grid) and the page container widened to max-w-6xl — the
  render now reads at ~670px wide (1.7fr split) with the unit grid in a
  tighter two-up column.

- **Unit detail dialog** (user request): clicking any unit card opens a
  polished modal — status chip, serif title, project/location, price +
  AED/ft² / area / floor-of-max stat band, entrance + finishing + type
  facts, and CTAs: **Make a request** (prefilled mailto), Call, WhatsApp
  (prefilled), Share (native sheet or copies a `?floor=&unit=` deep link
  that auto-opens the dialog), Save (localStorage heart). Reserved/sold
  units show a status note instead of CTAs and never show price. Esc /
  backdrop close, scroll lock, mobile bottom-sheet entrance. 20 E2E checks.
  CTAs carry icons (lucide + custom WhatsApp glyph; heart fills when saved).

**Left**
- Media in the unit dialog (floor plan/gallery) — needs the media proxy.
- Enquiry → CRM lead (phase 2), real content/galleries, facade renders for
  Olivo + Galleria, exact plot pins, deployment.

## 2026-07-21 — Foundation: Dubai map + project page skeletons

**Added**
- Next.js app (Tailwind v4, Evera bronze/evergreen tokens, Newsreader +
  Geist, light-only) reading Supabase via **anon key + whitelisted views**
  (`public_projects` / `public_units`, created in evera-one migration
  `0006_public_views.sql`) — statuses pre-collapsed to
  available/reserved/sold, prices only on available units, base tables
  unreachable.
- `/` — MapLibre map of Dubai (OpenFreeMap tiles, no key), labeled bronze
  markers for the 3 published projects (community-level coordinates —
  refine with exact plot pins), flyTo + slide-in sidebar: live facts
  (handover, residences, available, floors, unit mix), auto
  **"From AED X" / "Sold out" / "Launching soon"** line, gallery
  placeholder, "Check inventory" CTA. Bottom sheet on mobile.
- `/projects/[slug]` — project page skeleton: hero, key-facts strip,
  gallery + about placeholders (content pending from Evera), `#inventory`
  section showing live available/reserved/sold counts plus the slot where
  the facade floor-picker widget will land.
- E2E (24 checks, Playwright): markers, sidebar facts, CTA navigation,
  sold-out + launching-soon logic, 404s, mobile sheet, and **leak checks**
  (internal statuses/buyer names must not appear in public HTML). Fixed a
  MapLibre container collapse (`.maplibregl-map` forces
  `position:relative`; container must be sized directly).

**Left**
- Real content: project copy, amenities, renders/galleries (Bharath to
  supply) — fields + placeholders are ready.
- Inventory widget in `#inventory` (facade floor-picker + unit grid) per
  `evera-one/docs/specs/public-embed-widget.md`.
- Exact plot coordinates for the 3 markers.
- Deployment (Vercel) + domain; then embed/link from evera.dev.
- Phase 2: enquiry → CRM lead (source `website`), filters.
