import type { ActionResult, ActionHandler } from '../../types/action';
import { getAction } from './registry';

/**
 * Execute an action by name with the given state and optional payload.
 * Returns a deterministic ActionResult.
 */
export function executeAction<State, Payload = void>(
  name: string,
  state: State,
  payload?: Payload
): ActionResult<State> {
  const action = getAction(name);

  if (!action) {
    return {
      success: false,
      error: `Action "${name}" not found in registry`
    };
  }

  try {
    const handler = action.handler as ActionHandler<State, Payload>;
    const newState = handler(state, payload ?? (undefined as Payload));
    return { success: true, state: newState };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

/**
 * Assert that an action executes successfully, throwing on failure.
 */
export function executeActionOrThrow<State, Payload = void>(
  name: string,
  state: State,
  payload?: Payload
): State {
  const result = executeAction(name, state, payload);

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.state;
}
