# Counter Display Panel

## Purpose
A demonstration panel that listens to cross-panel events. Displays counter values emitted by other panels (specifically the example-panel).

## Events
- **Listens**: `counter.changed` - Updates display when received
- **Emits**: none

## State
- `count`: The last received counter value
- `lastSource`: Panel ID that emitted the event

## Notes for Agents
- Uses `subscribe()` from event bus on mount
- Always unsubscribe in cleanup to prevent memory leaks
- Displays source attribution for debugging/demo purposes
