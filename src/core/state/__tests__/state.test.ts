import { describe, it, expect, beforeEach } from 'vitest';
import { setPanelState, getPanelState, getAllPanelState, clearPanelState } from '../index';

beforeEach(() => {
  clearPanelState('panel-a');
  clearPanelState('panel-b');
  clearPanelState('panel-c');
});

describe('state store — setPanelState / getPanelState', () => {
  it('returns undefined for panel with no state set', () => {
    expect(getPanelState('panel-a')).toBeUndefined();
  });

  it('stores and retrieves state for a panel', () => {
    setPanelState('panel-a', { count: 5 });
    expect(getPanelState('panel-a')).toEqual({ count: 5 });
  });

  it('overwrites previous state on set', () => {
    setPanelState('panel-a', { count: 1 });
    setPanelState('panel-a', { count: 99 });
    expect(getPanelState('panel-a')).toEqual({ count: 99 });
  });

  it('stores state independently per panel', () => {
    setPanelState('panel-a', { value: 'a' });
    setPanelState('panel-b', { value: 'b' });
    expect(getPanelState('panel-a')).toEqual({ value: 'a' });
    expect(getPanelState('panel-b')).toEqual({ value: 'b' });
  });

  it('accepts any unknown state shape', () => {
    setPanelState('panel-a', 42);
    expect(getPanelState('panel-a')).toBe(42);

    setPanelState('panel-b', 'hello');
    expect(getPanelState('panel-b')).toBe('hello');

    setPanelState('panel-c', null);
    expect(getPanelState('panel-c')).toBeNull();
  });
});

describe('state store — getAllPanelState', () => {
  it('returns empty object when no state set', () => {
    const snapshot = getAllPanelState();
    expect(snapshot['panel-a']).toBeUndefined();
    expect(snapshot['panel-b']).toBeUndefined();
  });

  it('returns snapshot containing set panels', () => {
    setPanelState('panel-a', { x: 1 });
    setPanelState('panel-b', { x: 2 });
    const snapshot = getAllPanelState();
    expect(snapshot['panel-a']).toEqual({ x: 1 });
    expect(snapshot['panel-b']).toEqual({ x: 2 });
  });

  it('snapshot is a plain object (not a Map)', () => {
    setPanelState('panel-a', 1);
    const snapshot = getAllPanelState();
    expect(typeof snapshot).toBe('object');
    expect(snapshot).not.toBeInstanceOf(Map);
  });
});

describe('state store — clearPanelState', () => {
  it('clears state for a specific panel', () => {
    setPanelState('panel-a', { count: 10 });
    clearPanelState('panel-a');
    expect(getPanelState('panel-a')).toBeUndefined();
  });

  it('does not affect other panels when clearing one', () => {
    setPanelState('panel-a', 1);
    setPanelState('panel-b', 2);
    clearPanelState('panel-a');
    expect(getPanelState('panel-b')).toBe(2);
  });

  it('is safe to call when no state exists', () => {
    expect(() => clearPanelState('panel-a')).not.toThrow();
  });
});
