import type { EventHandler, EventPayload, EventSubscription } from '../../types/event';

/**
 * Global event bus - stores subscribers by event name.
 */
const subscribers = new Map<string, Set<EventHandler>>();

/**
 * Subscribe to an event. Returns unsubscribe function.
 */
export function subscribe(eventName: string, handler: EventHandler): EventSubscription {
  if (!subscribers.has(eventName)) {
    subscribers.set(eventName, new Set());
  }

  const eventSubscribers = subscribers.get(eventName)!;
  eventSubscribers.add(handler);

  // Return unsubscribe function
  return () => {
    eventSubscribers.delete(handler);
    // Clean up empty sets
    if (eventSubscribers.size === 0) {
      subscribers.delete(eventName);
    }
  };
}

/**
 * Emit an event to all subscribers.
 */
export function emit(eventName: string, payload: EventPayload): void {
  const eventSubscribers = subscribers.get(eventName);

  if (!eventSubscribers || eventSubscribers.size === 0) {
    return; // No subscribers, silent fail
  }

  // Notify all subscribers synchronously
  eventSubscribers.forEach((handler) => {
    try {
      handler(payload);
    } catch (error) {
      console.error(`Error in event handler for "${eventName}":`, error);
    }
  });
}

/**
 * Get list of event names with active subscribers (for debugging/agents).
 */
export function getActiveEventNames(): string[] {
  return Array.from(subscribers.keys());
}

/**
 * Get subscriber count for an event (for debugging).
 */
export function getSubscriberCount(eventName: string): number {
  return subscribers.get(eventName)?.size ?? 0;
}
