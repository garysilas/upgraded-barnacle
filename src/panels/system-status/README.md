# system-status

## Purpose

Displays live system introspection data by calling the agent read-only API. Renders in the `left` dock region to prove multi-dock layout works end-to-end.

## Actions

None. This panel is read-only.

## Events

None emitted. None listened to.

## Notes for Agents

- Use this panel as a reference for how to consume the agent API (`getRegisteredPanels`, `getAllActionNames`, `getActiveEvents`) directly inside a panel component.
- This panel intentionally has no actions.ts side effects — the `actions.ts` file is present but empty to satisfy the panel contract.
- Do not add state or actions to this panel without updating the manifest.
