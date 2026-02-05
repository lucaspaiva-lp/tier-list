# Data Model

## Item

An item represents an entity that can be ranked.

Attributes:

- id: unique identifier
- label: display name

Items are intentionally generic and theme-agnostic.

## Tier

A tier represents a ranking category.

Tiers are fixed and ordered:

- S
- A
- B
- C
- D

## Application State

The application state represents the distribution of items across tiers.

The state acts as the single source of truth and is structured as a mapping
between tier identifiers and item identifiers.

## Persistence Contract

Persistence is abstracted behind a minimal interface with two operations:

- load(): returns a previously stored state or null
- save(state): persists the current state

Early versions may implement this interface as a no-op.
