# Current State

> Last updated: project-recovery audit (tasks 1–8 verified against actual source)

---

## 1. System Overview

### Tech Stack

- **Frontend:** React 18 + TypeScript + Vite 5
- **Styling:** CSS variables (design tokens in `src/styles/theme.css`); no Tailwind in use
- **State:** Local React `useState` per panel; no global store yet
- **Testing:** Vitest + `@testing-library/react` (jsdom)
- **Backend:** None yet; per-panel `server.ts` planned but unimplemented

### Architecture Overview

The system is a **panel-based modular shell** built around four layers:

| Layer | Path | Status |
|---|---|---|
| Shell runtime | `src/core/` | Implemented (registry, actions, events, layout) |
| Panel surface | `src/panels/` | 2 panels live (`example-panel`, `counter-display`) |
| Config | `src/config/` | Files present; not consumed by runtime yet |
| Theme tokens | `src/styles/theme.css` | Implemented — CSS variables + layout classes |

**App entrypoint:** `src/main.tsx` → `src/App.tsx` → `getPanelRegistry()` → dock-grouped panel rendering.

**Data flow:**
1. `ExamplePanel` fires `executeActionOrThrow('example.increment', state)` on click
2. Action handler increments state and emits `counter.changed` via event bus
3. `CounterDisplay` subscribes to `counter.changed` on mount, updates local state

### Feature Breakdown

1. **Panel Module Contract** — `panel.tsx` + `manifest.json` + `actions.ts` + `README.md` — **Implemented** in both panels
2. **Manifest-Driven Registry** — `src/core/registry/index.ts` statically imports panels and validates manifests at load — **Implemented**
3. **Manifest Validator** — `src/core/registry/manifestValidator.ts` — full field + layout + action + event shape validation — **Implemented**
4. **Action System** — `src/core/actions/` — registry + executor with error result type — **Implemented**
5. **Event Bus** — `src/core/events/bus.ts` — pub/sub with cleanup; wired cross-panel — **Implemented**
6. **Layout Engine** — `src/core/layout/engine.ts` — groups panels by dock; CSS classes applied — **Implemented**
7. **Theme Token System** — `src/styles/theme.css` — semantic vars (`--bg-bg`, `--text-fg`, `--bg-panel`) + grid layout — **Implemented**
8. **Test Suite** — 4 test files covering validator, executor, registry, event bus — **Implemented**
9. **Agent API** — `src/core/agent/index.ts` — stub only (`export const agentSubsystem = 'agent'`) — **Not implemented**
10. **State subsystem** — `src/core/state/index.ts` — stub only — **Not implemented**
11. **Config-driven panel loading** — `src/config/panels.config.json` has empty `panels: []`; not consumed — **Not implemented**

### Missing / Suspicious Areas

- `src/core/agent/index.ts` is a one-line stub — agent API is the core differentiator and has no implementation
- `src/config/panels.config.json` and `layout.config.json` are unused; registry still uses static imports
- `src/core/state/` is a stub — no shared or persisted state across panels
- No layout tests (only `manifestValidator`, `bus`, `executor`, `registry` are tested)
- No smoke/integration test verifying actual panel render or event flow end-to-end in a browser
- `counter-display/manifest.json` declares `dock: "center"` — both panels land in center, left/right/bottom docks are always empty
- `panels.config.json` is populated with `[]`; the static registry in `core/registry/index.ts` hardcodes panel imports — these will diverge

---

## 2. Feature Status

### Feature Status Table

| Feature | Status | Location | Notes |
|---|---|---|---|
| React shell + Vite scaffold | **Fully implemented** | `src/main.tsx`, `src/App.tsx` | Boots and renders |
| Panel module contract | **Fully implemented** | `src/panels/*/` | Both panels satisfy full contract |
| Manifest schema + types | **Fully implemented** | `src/types/manifest.ts` | `PanelManifest`, `ValidationResult` typed |
| Manifest runtime validator | **Fully implemented** | `src/core/registry/manifestValidator.ts` | Validated on registry load; throws on error |
| Static panel registry | **Fully implemented** | `src/core/registry/index.ts` | Hardcoded imports; not config-driven |
| Action system (v1) | **Fully implemented** | `src/core/actions/` | Registry + executor; tested |
| Event bus (v1) | **Fully implemented** | `src/core/events/bus.ts` | Pub/sub; tested; wired cross-panel |
| Layout engine (MVP) | **Fully implemented** | `src/core/layout/engine.ts` | Dock grouping + size CSS classes |
| Theme token system | **Fully implemented** | `src/styles/theme.css` | Grid shell + panel classes |
| Guardrail tests | **Fully implemented** | `src/core/**/__tests__/` | 4 test files; vitest |
| Config-driven panel loading | **Not implemented** | `src/config/panels.config.json` | File present, not consumed |
| Agent API | **Stub only** | `src/core/agent/index.ts` | 1-line placeholder |
| Shared state subsystem | **Stub only** | `src/core/state/index.ts` | 1-line placeholder |
| Per-panel backend (`server.ts`) | **Not implemented** | — | Planned; no panels use it |
| End-to-end / smoke tests | **Not implemented** | — | Unit tests only; no render tests |

### Critical Issues

- **Agent API is a stub** — the core system differentiator has zero implementation
- **Registry is not config-driven** — adding a panel requires editing `src/core/registry/index.ts`; violates scalability contract
- **Both panels dock to center** — the left, right, bottom dock regions are always empty, making the 3-column layout vestigial
- **No shared state** — panels cannot share data beyond the event bus (works for simple cases, breaks for complex flows)

### Incomplete Features (Production Risk)

- Any agent-triggered operation: none possible today
- Config-driven panel registration: not wired
- Panel hot-registration without code change: not possible

---

## 3. Gap Analysis

### Intended Product

An **agent-native modular AI app shell** where agents and humans collaboratively build applications by creating, connecting, and configuring panels with deterministic contracts.

### Current State

A **working MVP foundation**: the shell boots, two panels render from the registry, an action triggers a state update, and an event flows cross-panel. The core runtime contracts (manifest, actions, events, layout) are implemented and tested.

The gap is that the system still requires a code change to add a panel, and the agent API — the layer that enables agent-driven operation — does not exist.

### Gap Analysis

| Capability | Intended | Current | Gap |
|---|---|---|---|
| Boot and render panels | Yes | Yes | None |
| Action→state update | Yes | Yes | None |
| Cross-panel events | Yes | Yes | None |
| Layout dock regions | Yes | Partial | Left/right/bottom always empty |
| Config-driven panel load | Yes | No | `panels.config.json` unused |
| Agent reads panel state | Yes | No | Agent API stub |
| Agent triggers actions | Yes | No | Agent API stub |
| Agent creates/modifies panels | Yes | No | Agent API stub |
| Shared global state | Yes | No | State subsystem stub |
| Per-panel backend | Optional | No | Planned for later |

### Recommended Simplifications

- Don't implement per-panel `server.ts` until at least one panel needs it
- Keep shared state minimal (a single reactive store, e.g. `Map<panelId, state>`) rather than building a full state machine
- Wire `panels.config.json` before building any agent write capabilities — agents need a stable config surface to operate on

---

## 4. MVP Roadmap

### Completed Tasks (1–10)

1. **Create runnable app scaffold** *(Done)* — `npm run dev` works; shell renders
2. **Establish baseline folder contracts** *(Done)* — `src/core`, `src/panels`, `src/config`, `src/styles` all in place
3. **Implement minimal panel registry + renderer** *(Done)* — panels render via registry, not hardcoded in `App.tsx`
4. **Implement manifest validation utility** *(Done)* — `assertValidManifest` throws on bad manifest
5. **Implement action executor (v1)** *(Done)* — `registerAction`/`executeAction`/`executeActionOrThrow` working
6. **Implement event bus (v1)** *(Done)* — `subscribe`/`emit` working; cross-panel event wired
7. **Implement basic layout engine (MVP)** *(Done)* — dock grouping + CSS size classes applied
8. **Add guardrail tests + smoke checks** *(Done)* — 4 test files pass with vitest
9. **Wire config-driven panel registration** *(Done)* — `import.meta.glob` auto-discovers panel folders; `panels.config.json` is authoritative activation list; no registry source edits needed to add a panel
10. **Implement Agent API (v1 — read-only)** *(Done)* — `getRegisteredPanels()`, `getPanelManifest(id)`, `getAgentPanelActions(panelId)`, `getAllActionNames()`, `getActiveEvents()` implemented in `src/core/agent/index.ts`; 15 tests pass
11. **Implement Agent API (v2 — action dispatch)** *(Done)* — `dispatchAction(panelId, actionName, payload?)` added; validates panel ownership via action registry; returns `AgentActionResult`; 5 new tests; 53 total passing
12. **Add a second dock region with a panel** *(Done)* — `system-status` panel created under `src/panels/system-status/` with `dock: "left"`; reads live data via agent API; added to `panels.config.json`; shell now renders panels in both `center` and `left` dock regions
13. **Add shared state subsystem (minimal)** *(Done)* — `src/core/state/index.ts` stub replaced with `Map<string, unknown>` store; `setPanelState`/`getPanelState`/`getAllPanelState`/`clearPanelState` exported; `getPanelStateSnapshot` and `getAllPanelStateSnapshot` wired into agent API; 11 state tests + 5 agent state tests pass; 69 total tests passing

### MVP Definition

**MVP is complete when:**
- Shell boots and renders panels from config (not hardcoded) ✅
- Two panels render in distinct dock regions ✅
- Agent API supports read (manifests, actions, state) and write (dispatch action) ✅
- Tests cover agent API and config-driven loading ✅

**✅ MVP COMPLETE — all 13 tasks done**

---

## 5. Cleanup Recommendations

### Code Smells

- **Static registry imports** in `src/core/registry/index.ts` — violates the config-driven contract; will become a bottleneck
- **Both panels docked to center** — left/right/bottom columns in `App.tsx` are dead render weight
- **`panels.config.json` is empty and unused** — the config surface exists but is not wired, creating silent drift
- **`src/core/state/index.ts` and `src/core/agent/index.ts` are stubs** — files exist, exported symbols are meaningless; misleading to agents reading the tree

### Refactor Suggestions

- Extract panel rendering in `App.tsx` into a `<DockRegion>` component to remove the repeated map/section pattern
- Move panel-specific type exports (`ExamplePanelState`) into `src/types/` or co-locate them in the panel folder only — don't re-export from `core`
- Wire `panels.config.json` as the single source of truth; `core/registry/index.ts` should be a loader, not a manual import list

### Safe High-Leverage Improvements

- Add a vitest test that asserts `panels.config.json` entries each resolve to a valid manifest (catches drift early)
- Add a layout test: assert `groupPanelsByDock` returns correct structure for mixed-dock manifests
- Replace stub exports in `agent/index.ts` and `state/index.ts` with `// TODO: not implemented` comments (or real stubs that throw) to prevent silent agent confusion
