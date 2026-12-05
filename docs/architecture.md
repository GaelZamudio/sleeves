# Architecture and technologies

No application has been implemented yet. We will build a web application incrementally.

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
