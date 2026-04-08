/**
 * Event types for the publish/subscribe event bus.
 */

export type EventPayload = {
  source: string;
  data: unknown;
};

export type EventHandler = (payload: EventPayload) => void;

export type EventSubscription = () => void;
