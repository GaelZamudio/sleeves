# Architecture and technologies

The first increment uses native HTML, CSS, and JavaScript with a dependency-free Node.js development server. This is a small visual prototype, not the final application architecture.

## Initial implementation decision

Use DOM/CSS for the first sleeve and a native HTML dialog for details, including keyboard dismissal and browser-managed focus. The artwork is an original CSS composition for a fictional album. No remote assets or API keys are required. React and TypeScript remain proposals for the collection implementation.

`index.html` defines the page, `src/style.css` its appearance, and `src/main.js` the dialog interaction. `scripts/serve.mjs` binds to loopback and serves an explicit allowlist of public files. It is a development server only. There are no package dependencies or build step yet.

Validation: JavaScript syntax checks passed and the development server reported startup. HTTP checks were blocked by the execution environment (`EACCES` on loopback); the browser connection also timed out. Visual appearance, dialog opening/closing, keyboard focus, and narrow-screen layout still require manual verification. No behavioral test pass is claimed.

## Retrieved proposals

| Area | Technology or approach | Status |
| --- | --- | --- |
| Frontend | React + TypeScript | Proposed |
| Wall | Three.js / React Three Fiber | Proposed; evaluate DOM/CSS for v0.1 |
| Data and accounts | Supabase Auth + PostgreSQL | Proposed |
| Hosting | Vercel | Proposed, not configured |
| Metadata | MusicBrainz | Candidate |
| Artwork | Cover Art Archive | Candidate |
| Listening | Spotify links | Desired feature; link resolution undecided |
| Remote | GaelZamudio/sleeves | Verified |

Dependency versions, build tooling, and a testing library have not been selected. Consult official documentation when implementing integrations.

## Proposed conceptual structure

Separate the interface (wall, crate, album details), collection logic, persistence, and music providers. Start with sample data; add abstractions only when needed.

| Entity | Expected data |
| --- | --- |
| Album | Identity, title, artist, artwork; year and external identifiers when available |
| Personal collection entry | Album, crate/wall state, and owner if accounts exist |
| Placement | x/y coordinates independent of metadata |
| Review | Optional text associated with a personal entry |

This is not an approved SQL schema. Editions, duplicates, state changes, and review retention remain unresolved. No transition should require a review.

## v0.1

Test the experience with sample data, without accounts or external keys. Choose the simplest rendering approach that supports navigation, placement, and album selection. Persistence across sessions is not promised yet; if temporary local storage is added, document its limitations.

## Future integrations

Verify artwork availability, provider coverage, limits, and terms. Handle errors and missing data. If Supabase is adopted, verify per-user isolation and access policies. Keep secrets out of the repository and frontend. An external link does not require OAuth or streaming.
