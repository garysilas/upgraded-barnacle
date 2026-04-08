/**
 * Minimal panel state store — a flat Map<panelId, state>.
 * Panels write their own state; agents read any panel's state.
 */
const stateStore = new Map<string, unknown>();

/**
 * Set state for a panel (called by the panel itself).
 */
export function setPanelState(panelId: string, state: unknown): void {
  stateStore.set(panelId, state);
}

/**
 * Get state for a panel by ID. Returns undefined if no state has been set.
 */
export function getPanelState(panelId: string): unknown {
  return stateStore.get(panelId);
}

/**
 * Get a snapshot of all panel states as a plain object.
 */
export function getAllPanelState(): Record<string, unknown> {
  return Object.fromEntries(stateStore.entries());
}

/**
 * Clear state for a panel (useful for testing / panel unmount).
 */
export function clearPanelState(panelId: string): void {
  stateStore.delete(panelId);
}
