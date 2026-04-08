import type { ActionHandler, ActionRegistryEntry } from '../../types/action';

/**
 * Global action registry - stores all registered actions by name.
 */
const actionRegistry = new Map<string, ActionRegistryEntry>();

/**
 * Register an action handler in the global registry.
 */
export function registerAction<State, Payload = void>(
  name: string,
  handler: ActionHandler<State, Payload>,
  panelId: string
): void {
  if (actionRegistry.has(name)) {
    throw new Error(`Action "${name}" is already registered`);
  }

  actionRegistry.set(name, {
    name,
    handler: handler as ActionHandler<unknown, unknown>,
    panelId
  });
}

/**
 * Get an action by name from the registry.
 */
export function getAction(name: string): ActionRegistryEntry | undefined {
  return actionRegistry.get(name);
}

/**
 * Get all actions registered for a specific panel.
 */
export function getPanelActions(panelId: string): ActionRegistryEntry[] {
  return Array.from(actionRegistry.values()).filter(
    (entry) => entry.panelId === panelId
  );
}

/**
 * Get all registered action names (useful for agents/debugging).
 */
export function getRegisteredActionNames(): string[] {
  return Array.from(actionRegistry.keys());
}
