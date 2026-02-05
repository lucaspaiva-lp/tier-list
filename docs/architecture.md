# Architecture Overview

## Design Goals

- Keep the application simple and readable
- Avoid premature abstractions
- Enable future evolution without major refactors

## High-level Structure

The application is structured around three core concerns:

- State management
- UI rendering
- Persistence

Each concern is isolated to minimize coupling.

## State Management

Application state represents the current distribution of items across tiers
and acts as the single source of truth for the UI.

## Rendering Strategy

The user interface is derived entirely from the current application state.
Rendering logic does not mutate state directly.

## Persistence Strategy

Persistence is abstracted behind a simple interface.
Early versions do not persist data.
Future versions may use browser storage or external services without changes
to core logic.

## Theme and Data Layer

The application core is intentionally theme-agnostic.
Domain-specific meaning (such as games, technologies, or other categories)
is expected to be introduced via a dedicated data layer.

## Deployment Constraints

The architecture assumes static file hosting with no build step.
All modules use relative imports and a single HTML entry point to ensure
compatibility with GitHub Pages.
