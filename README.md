# Sleeves

A wall for the music that lives with you.

Sleeves is a web application for discovering and keeping albums as if they were vinyl sleeves hanging on an infinite, relatively realistic white wall. Album artwork takes center stage; open a record to explore its details and listen again through an external link.

## Two spaces, your own pace

- **The Wall:** your personal wall for albums you have listened to.
- **The Crate:** a box of albums you want to hear later, with no deadlines.
- **Optional reviews:** after listening, write something or hang the album directly. You do not have to justify what you enjoy.

**Listening to music must never become an obligation.** Sleeves supports curiosity without requiring reviews, ratings, streaks, or clearing a backlog.

## Status

Project started on December 5, 2026. The first increment toward **v0.1: The Wall** is a runnable visual prototype with one fictional album and a native album details dialog. Navigation, placement, adding albums, and persistence are not implemented yet.

## Run locally

Requires Node.js 20 or newer. No dependency installation is needed.

```sh
npm run dev
```

Open http://127.0.0.1:5173. Select the sleeve to open its details; use Close or Escape to dismiss them. Stop the server with Ctrl+C. Run `npm run check` for JavaScript syntax checks (not behavioral tests).

## Documentation

- [Vision, features, and design](docs/vision.md)
- [Architecture and technologies](docs/architecture.md)
- [Roadmap and releases](docs/roadmap.md)

## How we will build

Work in small, verifiable increments: explain the goal, implement one piece, test its behavior, review it, and create a focused commit. A commit records a change; a release groups changes into a usable experience.

The documentation distinguishes confirmed agreements from pending proposals. Deployment, music integrations, and synchronization are not configured yet.
