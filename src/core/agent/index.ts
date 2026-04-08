import type { PanelManifest } from '../../types/manifest';
import type { ActionRegistryEntry } from '../../types/action';
import { getPanelRegistry } from '../registry';
import { getPanelActions, getRegisteredActionNames, executeAction } from '../actions';
import { getActiveEventNames } from '../events';
import { getPanelState, getAllPanelState } from '../state';

export type AgentActionResult =
  | { success: true; output: unknown }
  | { success: false; error: string };

/**
 * Returns manifests for all registered panels (no React components).
 */
export function getRegisteredPanels(): PanelManifest[] {
  return getPanelRegistry().map((entry) => entry.manifest);
}

/**
 * Returns the manifest for a single panel by ID, or undefined if not found.
 */
export function getPanelManifest(id: string): PanelManifest | undefined {
  return getPanelRegistry().find((entry) => entry.manifest.id === id)?.manifest;
}

/**
 * Returns all actions registered for a given panel ID.
 */
export function getAgentPanelActions(panelId: string): ActionRegistryEntry[] {
  return getPanelActions(panelId);
}

/**
 * Returns all currently registered action names across all panels.
 */
export function getAllActionNames(): string[] {
  return getRegisteredActionNames();
}

/**
 * Returns event names that currently have active subscribers.
 */
export function getActiveEvents(): string[] {
  return getActiveEventNames();
}

/**
 * Dispatches an action on behalf of an agent.
 * Validates that the panel exists and the action belongs to that panel.
 * Returns AgentActionResult — does not mutate React panel state directly.
 */
export function dispatchAction(
  panelId: string,
  actionName: string,
  payload?: unknown
): AgentActionResult {
  const panelActions = getPanelActions(panelId);
  if (panelActions.length === 0) {
    return { success: false, error: `Panel "${panelId}" has no registered actions` };
  }

  const actionBelongsToPanel = panelActions.some((a) => a.name === actionName);
  if (!actionBelongsToPanel) {
    return { success: false, error: `Action "${actionName}" not found on panel "${panelId}"` };
  }

  const result = executeAction(actionName, undefined, payload);
  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true, output: result.state };
}

/**
 * Returns the current state snapshot for a single panel, or undefined if none set.
 */
export function getPanelStateSnapshot(panelId: string): unknown {
  return getPanelState(panelId);
}

/**
 * Returns a snapshot of all panel states keyed by panel ID.
 */
export function getAllPanelStateSnapshot(): Record<string, unknown> {
  return getAllPanelState();
}
