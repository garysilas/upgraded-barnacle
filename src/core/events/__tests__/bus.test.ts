import { describe, it, expect } from 'vitest';
import { subscribe, emit, getActiveEventNames, getSubscriberCount } from '../bus';

describe('event bus', () => {
  describe('subscribe and emit', () => {
    it('should deliver event to subscriber', () => {
      const received: string[] = [];
      subscribe('test.event', (payload) => {
        received.push(payload.data as string);
      });

      emit('test.event', { source: 'test', data: 'hello' });
      expect(received).toContain('hello');
    });

    it('should deliver to multiple subscribers', () => {
      const received: number[] = [];
      subscribe('multi.event', () => received.push(1));
      subscribe('multi.event', () => received.push(2));

      emit('multi.event', { source: 'test', data: null });
      expect(received).toEqual([1, 2]);
    });

    it('should not deliver to different event name', () => {
      let called = false;
      subscribe('event.a', () => { called = true; });

      emit('event.b', { source: 'test', data: null });
      expect(called).toBe(false);
    });
  });

  describe('unsubscribe', () => {
    it('should stop receiving after unsubscribe', () => {
      const received: string[] = [];
      const unsubscribe = subscribe('unsub.event', (payload) => {
        received.push(payload.data as string);
      });

      emit('unsub.event', { source: 'test', data: 'first' });
      expect(received).toContain('first');

      unsubscribe();
      emit('unsub.event', { source: 'test', data: 'second' });
      expect(received).not.toContain('second');
    });
  });

  describe('event inspection', () => {
    it('should return active event names', () => {
      const before = getActiveEventNames();
      subscribe('inspect.event', () => {});
      const after = getActiveEventNames();
      expect(after).toContain('inspect.event');
    });

    it('should return subscriber count', () => {
      subscribe('count.event', () => {});
      subscribe('count.event', () => {});
      expect(getSubscriberCount('count.event')).toBe(2);
    });

    it('should return 0 for events with no subscribers', () => {
      expect(getSubscriberCount('empty.event')).toBe(0);
    });
  });

  describe('edge cases', () => {
    it('should be silent when emitting to event with no subscribers', () => {
      expect(() => emit('silent.event', { source: 'test', data: null })).not.toThrow();
    });

    it('should not affect other subscribers when one throws', () => {
      const received: string[] = [];
      subscribe('error.event', () => { throw new Error('bad handler'); });
      subscribe('error.event', (payload) => received.push(payload.data as string));

      emit('error.event', { source: 'test', data: 'data' });
      expect(received).toContain('data');
    });
  });
});
