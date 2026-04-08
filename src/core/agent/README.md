# Agent API

## Purpose

Exposes a stable read/write API for agents (and developer tooling) to introspect and interact with the shell at runtime. All functions are pure facades over the registry, actions, events, and state subsystems — no logic lives here.

## Functions

### Read — Panels
- `getRegisteredPanels()` → `PanelManifest[]` — all registered panel manifests (no React components)
- `getPanelManifest(id)` → `PanelManifest | undefined` — single panel manifest by ID; `undefined` if not found

### Read — Actions
- `getAgentPanelActions(panelId)` → `ActionRegistryEntry[]` — all actions registered to a panel
- `getAllActionNames()` → `string[]` — all registered action names across all panels

### Read — Events
- `getActiveEvents()` → `string[]` — event names with at least one active subscriber

### Read — State
- `getPanelStateSnapshot(panelId)` → `unknown` — current state for a panel; `undefined` if never set
- `getAllPanelStateSnapshot()` → `Record<string, unknown>` — snapshot of all panel states

### Write — Actions
- `dispatchAction(panelId, actionName, payload?)` → `AgentActionResult` — dispatches an action on a panel; validates panel ownership before executing

## Types

```ts
type AgentActionResult =
  | { success: true; output: unknown }
  | { success: false; error: string };
```

## Notes for Agents

- `getRegisteredPanels()` never exposes React components — safe to serialize.
- `dispatchAction` validates that `actionName` belongs to `panelId` — cross-panel action hijacking is rejected.
- `dispatchAction` does not update React panel UI directly; panels must subscribe to the state store or event bus to react to agent-dispatched changes.
- State written by panels via `setPanelState` is immediately visible via `getPanelStateSnapshot`.
