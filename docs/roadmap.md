# Roadmap and releases

The active stage is v0.1: The Wall. Later stages, including The Crate in v0.2, are proposed sequencing and may change as the project develops. No delivery dates are promised.

## Preparation

Establish the README, vision, architecture, and roadmap. Documentation alone does not constitute a completed v0.1.

## v0.1 - The Wall

First increment implemented: local development server, static white wall, one fictional sleeve, and a basic details dialog. Navigation, multiple placements, adding albums, and empty states remain pending. This is not a completed v0.1 release.

Migration to React + TypeScript + Vite is complete: dependencies installed, type checks and production build passed, and basic dialog interactions manually confirmed. Next: replace the introductory layout with a wall-first interface and implement navigation with several sample albums. Keyboard focus and narrow-screen layout still need explicit review.

Frontend foundation and sample data; a navigable white wall, artwork presented as sleeves, individual placements, and a basic detail view on selection. Add and place sample albums, handle empty states, and provide basic accessibility.

Exit criteria: run locally, place and inspect albums, navigate the wall, and verify core interactions without external services. Review appearance and interaction alongside behavioral tests. Do not promise persistence across sessions yet.

Suggested increments: runnable foundation, wall with one sleeve, multiple placements and navigation, selection and details, then review and testing. Each increment can have its own commit.

## v0.2 - Discover and save: The Crate

Proposed scope: search, metadata, and Spotify links. Integrate the crate to complete the core flow, with real artwork and an optional review when moving an album to the wall.

Exit criteria: search, save, and move to the wall both with and without a review. Allow direct addition of previously heard albums and handle empty searches and provider failures. Split the delivery if it becomes too large.

## v0.3 - Preserve the collection

Persistence, login, and deployment, according to the chosen usage model. Supabase and Vercel remain proposals.

Exit criteria: restore the crate, wall, placements, and reviews in another session; verify user isolation if accounts exist. Document configuration. Deploy with authorization.

## v0.4 - Personal memories

Proposed scope: journal and export. Basic optional reviews belong to the core flow and must not be postponed until this stage.

Exit criteria: preserve reflections and export data within the agreed scope without requiring journal entries or ratings.

## v1.0 - Polish and stability

A coherent experience covering the wall, crate, album information, optional reviews, and data retention. Review accessibility, performance, error handling, and different screen sizes. Completion depends on quality, not feature count.

## How releases work

A commit records a small, focused change. Several commits form a usable release. v0.1.0 will be the first wall; v0.1.1 and v0.1.2 will contain fixes; v0.2.0 will introduce the next functional stage. During 0.x, interfaces and decisions may change as we learn. 1.0.0 marks the first stable experience according to the product criteria.

When closing a release, verify its criteria, review changes, explain limitations, and create a Git tag when appropriate. Tagging, pushing, and deploying are separate actions.

For each increment, document the goal, technical decisions, relevant code, and verification so contributors can understand the implementation and its tradeoffs.
