import { describe, it, expect, beforeEach } from 'vitest';
import {
  registerAction,
  getAction,
  getPanelActions,
  getRegisteredActionNames
} from '../registry';

describe('action registry', () => {
  beforeEach(() => {
    // Reset registry between tests by re-importing module
    // In real scenarios we'd need a reset function, but for now
    // tests must use unique action names
  });

  it('should register an action', () => {
    registerAction<{ count: number }, void>('test.action.1', (state) => ({ count: state.count + 1 }), 'test-panel');
    const action = getAction('test.action.1');
    expect(action).toBeDefined();
    expect(action?.name).toBe('test.action.1');
    expect(action?.panelId).toBe('test-panel');
  });

  it('should throw on duplicate action registration', () => {
    registerAction('test.duplicate', (s: number) => s, 'panel-a');
    expect(() => registerAction('test.duplicate', (s: number) => s, 'panel-b')).toThrow('already registered');
  });

  it('should return undefined for non-existent action', () => {
    const action = getAction('nonexistent.action');
    expect(action).toBeUndefined();
  });

  it('should get all actions for a panel', () => {
    registerAction('panel1.action1', (s: number) => s, 'panel-1');
    registerAction('panel1.action2', (s: number) => s, 'panel-1');
    registerAction('panel2.action1', (s: number) => s, 'panel-2');

    const panel1Actions = getPanelActions('panel-1');
    expect(panel1Actions).toHaveLength(2);
    expect(panel1Actions.map(a => a.name)).toContain('panel1.action1');
    expect(panel1Actions.map(a => a.name)).toContain('panel1.action2');
  });

  it('should return empty array for panel with no actions', () => {
    const actions = getPanelActions('empty-panel');
    expect(actions).toEqual([]);
  });

  it('should get all registered action names', () => {
    const initialNames = getRegisteredActionNames();
    registerAction('test.names.action', (s: number) => s, 'test');
    const names = getRegisteredActionNames();
    expect(names).toContain('test.names.action');
    expect(names.length).toBeGreaterThanOrEqual(initialNames.length + 1);
  });
});
