# Evera Developments — presentation

Public Dubai project map → project presentation → inventory → unit detail and
sales-offer PDF. Production: https://project.evera.dev.

Next.js App Router, TypeScript, Tailwind v4, MapLibre GL JS + OpenFreeMap,
Supabase anon client and pdf-lib. Read `AGENTS.md` for public-data boundaries.
The app uses six SELECT-only public views and the two approved enquiry/offer
RPCs owned by Evera One. There are no schema changes for the map replacement.

## Maps

Both the homepage photo-marker explorer and project location cards use the
same versioned bronze/evergreen street-map style. No map API key, Map ID or
Google billing setup is required. See [map setup and verification](docs/maps.md).

## Local development

Run `npm ci`. Configure `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_ANON_KEY` in an ignored `.env.local` using the existing
public app configuration. Never put a service-role key in this repository.
Run `PORT=3002 npm run dev` (port 3000 belongs to an unrelated project).
Vercel stores the existing Supabase variables as non-exportable sensitive
values; a fresh checkout may require its own authorized local configuration.

## Verification

- `npm run lint`
- `npx tsc --noEmit`
- `npm run test:maps` (Node 22.6+; production uses Node 24)
- `npm run build` (requires the Supabase configuration)

Browser checks cover desktop/mobile marker selection, camera positioning,
project navigation, lazy location maps, keyboard access and failure recovery.
