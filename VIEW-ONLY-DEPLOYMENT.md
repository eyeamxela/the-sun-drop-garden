# Sun Drop Garden view-only deployment

This deployment preserves the original Sun Drop Garden artist site and interactive tour map from commit `9b9fc6e7edb448ce28a3a1758732f2c95c452d23`. It is separate from American Republic and uses no American Republic services or credentials.

`NEXT_PUBLIC_VIEW_ONLY=true` selects archive mode. An absent `NEXT_PUBLIC_CONVEX_URL` also defaults to archive mode. The original connected implementation remains available in source; enabling it requires a separate review of backend authentication before adding any credentials.

## Data

`data/view-only-map.json` is a fixed snapshot of the tour and community-place seed lists in `scripts/add-tour-dates.ts` and `scripts/add-attractions.ts`. February 2026 dates are historical, not a current schedule. Ticket purchase links are hidden in archive mode. Place availability is not verified.

The original seed lists contain no coordinates. Coordinates were resolved once from public place names using OpenStreetMap/Nominatim, with one request at a time, spacing greater than one second, a descriptive user agent, and cached responses. No geocoding runs in the deployed application. Unresolved place names remain recorded in `unresolvedAttractions` and are omitted from map markers rather than assigned invented positions. Coordinates and map data are credited to OpenStreetMap contributors (ODbL): https://www.openstreetmap.org/copyright.

Map rendering continues to use the original MapLibre/OpenFreeMap implementation. The map requires those public tile/font services and internet access.

## Read-only boundaries

- No Convex client or queries start in archive mode.
- Signup, inquiry, admin and live-post screens show an archive notice.
- All `/api/*` routes return HTTP 404 in archive mode, including link preview and AI endpoints.
- The original Spotify/YouTube pages retain their existing fallback views when credentials are absent.
- Search indexing is disabled for this archive deployment.

## Deployment

Repository: https://github.com/eyeamxela/the-sun-drop-garden

Vercel team: XELAB (`xelab`)

Vercel project: `the-sun-drop-garden` (`prj_hEiOmLLQqdehnwjXsrRgktPPrjtA`)

Build: `bun install --frozen-lockfile`, then `bun run build`; Node.js 22.

Main map: `/tour`. Embeddable map: `/embed/map` (optional `?city=Montreal%2C%20QC`).
