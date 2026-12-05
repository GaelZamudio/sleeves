# Architecture and technologies

The frontend uses React 19, TypeScript 5.9, and Vite 7 with the React plugin. The original dependency-free development server has been removed.

## Initial implementation decision

Use DOM/CSS for the first sleeve and a native HTML dialog for details, including keyboard dismissal and browser-managed focus. The artwork is an original CSS composition for a fictional album. No remote assets or API keys are required.

`index.html` loads `src/main.tsx`, which mounts `App` into the root element. `App` owns the selected-album state; `Wall`, `AlbumSleeve`, and `AlbumDetails` receive typed props. Sample album data lives in `src/data/albums.ts`. An effect synchronizes React selection with the native dialog; its close event clears selection so it can be reopened after Close or Escape. Existing CSS is preserved with a flex container for the React root.

Vite serves development files on loopback port 5173; preview uses 4173. Both require a free port. The build runs `tsc --noEmit` before Vite; transformation alone does not check types. `dist/` is generated output, not source. Use Node.js 22.12+ (22.x) or 24+. Exact dependency resolutions are recorded in package-lock.json.

Validation: `npm.cmd run build` passed on Node.js 26.14.0 with Vite 7.3.8, including TypeScript checks. Basic browser dialog checks (opening, Close, Escape, and reopening) were manually confirmed. Keyboard focus restoration and narrow-screen layout still need explicit verification. This migration does not complete v0.1.

## Technology decisions and proposals

| Area | Technology or approach | Status |
| --- | --- | --- |
| Frontend | React + TypeScript | Implemented |
| Tooling | Vite + React plugin | Installed; build verified |
| Wall | Three.js / React Three Fiber | Proposed; evaluate DOM/CSS for v0.1 |
| Data and accounts | Supabase Auth + PostgreSQL | Proposed |
| Hosting | Vercel | Proposed, not configured |
| Metadata | MusicBrainz | Candidate |
| Artwork | Cover Art Archive | Candidate |
| Listening | Spotify links | Desired feature; link resolution undecided |

Dependency ranges are declared in package.json. No behavioral testing library has been selected. Consult official documentation when implementing integrations.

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
