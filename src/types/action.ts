/**
 * Action types for the deterministic action system.
 */

export type ActionHandler<State, Payload = void> = (
  state: State,
  payload: Payload
) => State;

export type ActionRegistryEntry<State = unknown, Payload = unknown> = {
  name: string;
  handler: ActionHandler<State, Payload>;
  panelId: string;
};

export type ActionResult<State> =
  | { success: true; state: State }
  | { success: false; error: string };
