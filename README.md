# AI Application Shell

An agent-native, modular UI shell built with React, TypeScript, and Vite. Panels are self-contained modules that register themselves at startup. Agents can introspect and control the shell at runtime through a stable API — without touching framework code.

---

## Quick Start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build
npm test          # run all tests
```

---

## Architecture

```
src/
  core/           # Framework runtime — do not modify without explicit intent
    registry/     # Panel discovery (Vite glob) + manifest validation
    actions/      # Action registration + execution
    events/       # Pub/sub event bus
    layout/       # Dock grouping + CSS size classes
    state/        # Shared panel state store
    agent/        # Agent API — read/write facade over all subsystems
  panels/         # Application surface — primary workspace for agents
    example-panel/
    counter-display/
    system-status/
  config/         # System configuration
    panels.config.json   # Authoritative list of enabled panel IDs
    layout.config.json
  styles/
    theme.css     # CSS design tokens (all colors/sizes live here)
  types/          # Shared TypeScript types
```

### Core Abstraction: Panel

A panel is the fundamental unit of the system — self-contained UI + manifest + actions.

```
src/panels/<panel-id>/
  panel.tsx        # React component
  manifest.json    # Panel contract (required)
  actions.ts       # Action registrations (required, may be empty)
  README.md        # Agent-readable documentation (required)
  events.ts        # Event subscriptions (optional)
```

---

## Adding a Panel

1. Create `src/panels/<your-panel-id>/` with the four required files
2. Add `"<your-panel-id>"` to `src/config/panels.config.json`
3. Done — no registry source changes needed

**Manifest minimum:**
```json
{
  "id": "your-panel-id",
  "name": "Your Panel",
  "description": "What this panel does.",
  "inputs": [],
  "outputs": [],
  "actions": [],
  "events": { "emits": [], "listens": [] },
  "layout": { "defaultSize": "small", "dock": "center" }
}
```

Valid `dock` values: `"center"` `"left"` `"right"` `"bottom"`  
Valid `defaultSize` values: `"small"` `"medium"` `"large"`

---

## Agent API

All agent interaction goes through `src/core/agent/index.ts`.

### Read
```ts
getRegisteredPanels()              // PanelManifest[]
getPanelManifest(id)               // PanelManifest | undefined
getAgentPanelActions(panelId)      // ActionRegistryEntry[]
getAllActionNames()                 // string[]
getActiveEvents()                  // string[]
getPanelStateSnapshot(panelId)     // unknown
getAllPanelStateSnapshot()          // Record<string, unknown>
```

### Write
```ts
dispatchAction(panelId, actionName, payload?)  // AgentActionResult
```

`AgentActionResult` is either `{ success: true; output: unknown }` or `{ success: false; error: string }`.

---

## Design Rules

- **No hardcoded colors** — use CSS variables from `theme.css` (`bg-bg`, `text-fg`, `bg-panel`)
- **No core modifications** — agents work in `src/panels/` and `src/config/` only
- **Manifest must match folder name** — `manifest.id` must equal the panel folder name
- **Actions are deterministic** — no hidden side effects; all side effects (event emissions) must be explicit
- **All events declared in manifest** — `emits` and `listens` arrays must be kept up to date

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 18 |
| Language | TypeScript 5 |
| Build | Vite 5 |
| Tests | Vitest 2 |
| Styling | Tailwind CSS + CSS variables |

---

## Current Panels

| Panel | Dock | Purpose |
|---|---|---|
| `example-panel` | center | Baseline counter — validates actions + event emission |
| `counter-display` | center | Displays count received via `counter.changed` event |
| `system-status` | left | Live introspection display via agent read API |
