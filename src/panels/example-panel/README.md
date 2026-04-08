# Example Panel

## Purpose
A minimal panel implementation used to validate config-driven registry rendering in the shell. Serves as the baseline test module for actions, events, and state.

## Actions
- `example.increment`: increments the local `count` state by one.

## Events
- **Emits**: `counter.changed` — fired on every increment with `{ source: 'example-panel', data: count }`
- **Listens**: none

## Notes for Agents
- Keep behavior deterministic through `actions.ts`.
- Update `manifest.json` when panel behavior changes.
- Keep this panel intentionally simple as a baseline test module.
- To persist state across renders, call `setPanelState('example-panel', newState)` from `actions.ts` after updating local state.
