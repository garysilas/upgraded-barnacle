import { subscribe } from '../../core/events';
import type { EventPayload } from '../../core/events';

export type CounterDisplayState = {
  count: number;
  lastSource: string | null;
};

export const initialState: CounterDisplayState = {
  count: 0,
  lastSource: null
};

/**
 * Subscribe to counter.changed events.
 * Returns unsubscribe function for cleanup.
 */
export function subscribeToCounterChanges(
  onChange: (state: CounterDisplayState) => void
): () => void {
  return subscribe('counter.changed', (payload: EventPayload) => {
    const count = typeof payload.data === 'number' ? payload.data : 0;
    onChange({
      count,
      lastSource: payload.source
    });
  });
}
