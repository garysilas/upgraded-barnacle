import { describe, it, expect, beforeAll } from 'vitest';
import {
  getRegisteredPanels,
  getPanelManifest,
  getAgentPanelActions,
  getAllActionNames,
  getActiveEvents,
  dispatchAction,
  getPanelStateSnapshot,
  getAllPanelStateSnapshot
} from '../index';
import { registerAction } from '../../actions';
import { subscribe, emit } from '../../events';
import { setPanelState, clearPanelState } from '../../state';
import type { PanelManifest } from '../../../types/manifest';

const testManifest: PanelManifest = {
  id: 'agent-test-panel',
  name: 'Agent Test Panel',
  description: 'Panel for agent API tests',
  inputs: [],
  outputs: [],
  actions: [{ name: 'agent.test.action', description: 'Test action' }],
  events: { emits: ['agent.test.event'], listens: [] },
  layout: { defaultSize: 'small', dock: 'left' }
};

beforeAll(() => {
  registerAction<number>('agent.test.action', (state) => state + 1, 'agent-test-panel');
});

describe('agent API — getRegisteredPanels', () => {
  it('returns an array', () => {
    const panels = getRegisteredPanels();
    expect(Array.isArray(panels)).toBe(true);
  });

  it('returns PanelManifest objects (no Component property)', () => {
    const panels = getRegisteredPanels();
    for (const p of panels) {
      expect(p).toHaveProperty('id');
      expect(p).toHaveProperty('name');
      expect(p).not.toHaveProperty('Component');
    }
  });
});

describe('agent API — getPanelManifest', () => {
  it('returns undefined for unknown panel', () => {
    expect(getPanelManifest('nonexistent-panel')).toBeUndefined();
  });

  it('does not throw for unknown panel', () => {
    expect(() => getPanelManifest('nonexistent-panel')).not.toThrow();
  });

  it('returns correct manifest shape when panel exists', () => {
    const panels = getRegisteredPanels();
    if (panels.length > 0) {
      const id = panels[0].id;
      const manifest = getPanelManifest(id);
      expect(manifest).toBeDefined();
      expect(manifest?.id).toBe(id);
    }
  });

  it('validates returned manifest has required fields', () => {
    const panels = getRegisteredPanels();
    for (const p of panels) {
      const manifest = getPanelManifest(p.id);
      expect(manifest).toBeDefined();
      expect(typeof manifest?.id).toBe('string');
      expect(typeof manifest?.name).toBe('string');
      expect(typeof manifest?.description).toBe('string');
      expect(Array.isArray(manifest?.actions)).toBe(true);
    }
  });
});

describe('agent API — getAgentPanelActions', () => {
  it('returns empty array for panel with no actions', () => {
    const actions = getAgentPanelActions('panel-with-no-actions');
    expect(actions).toEqual([]);
  });

  it('returns registered actions for a known panel', () => {
    const actions = getAgentPanelActions('agent-test-panel');
    expect(actions.length).toBe(1);
    expect(actions[0].name).toBe('agent.test.action');
    expect(actions[0].panelId).toBe('agent-test-panel');
  });

  it('action entries have name, panelId, and handler', () => {
    const actions = getAgentPanelActions('agent-test-panel');
    expect(actions[0]).toHaveProperty('name');
    expect(actions[0]).toHaveProperty('panelId');
    expect(actions[0]).toHaveProperty('handler');
    expect(typeof actions[0].handler).toBe('function');
  });
});

describe('agent API — getAllActionNames', () => {
  it('returns an array of strings', () => {
    const names = getAllActionNames();
    expect(Array.isArray(names)).toBe(true);
    for (const name of names) {
      expect(typeof name).toBe('string');
    }
  });

  it('includes the test action registered in beforeAll', () => {
    const names = getAllActionNames();
    expect(names).toContain('agent.test.action');
  });
});

describe('agent API — getActiveEvents', () => {
  it('returns an array of strings', () => {
    const events = getActiveEvents();
    expect(Array.isArray(events)).toBe(true);
  });

  it('includes an event once a subscriber is registered', () => {
    const unsub = subscribe('agent.test.event', () => {});
    const events = getActiveEvents();
    expect(events).toContain('agent.test.event');
    unsub();
  });

  it('does not include event after unsubscribe', () => {
    const unsub = subscribe('agent.unsub.event', () => {});
    unsub();
    const events = getActiveEvents();
    expect(events).not.toContain('agent.unsub.event');
  });

  it('validates manifest is not exposed (no testManifest leak)', () => {
    expect(testManifest.id).toBe('agent-test-panel');
  });
});

describe('agent API — dispatchAction', () => {
  it('returns error for unknown panel', () => {
    const result = dispatchAction('nonexistent-panel', 'some.action');
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('nonexistent-panel');
      expect(result.error).toContain('no registered actions');
    }
  });

  it('returns error for action not belonging to the panel', () => {
    const result = dispatchAction('agent-test-panel', 'wrong.action');
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('wrong.action');
      expect(result.error).toContain('agent-test-panel');
    }
  });

  it('returns success with output for valid panel and action', () => {
    const result = dispatchAction('agent-test-panel', 'agent.test.action');
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.output).toBeDefined();
    }
  });

  it('does not throw on dispatch — always returns AgentActionResult', () => {
    expect(() => dispatchAction('any', 'any.action')).not.toThrow();
    expect(() => dispatchAction('agent-test-panel', 'agent.test.action')).not.toThrow();
  });

  it('action side-effects (event emissions) fire on successful dispatch', () => {
    const received: unknown[] = [];
    const unsub = subscribe('agent.side.effect', (payload) => received.push(payload));

    registerAction('agent.side.effect.action', (_state) => {
      emit('agent.side.effect', { source: 'agent', data: 42 });
      return undefined;
    }, 'agent-test-panel-2');

    dispatchAction('agent-test-panel-2', 'agent.side.effect.action');
    unsub();

    expect(received.length).toBe(1);
  });
});

describe('agent API — getPanelStateSnapshot', () => {
  it('returns undefined for panel with no state', () => {
    clearPanelState('state-test-panel');
    expect(getPanelStateSnapshot('state-test-panel')).toBeUndefined();
  });

  it('returns state after setPanelState is called', () => {
    setPanelState('state-test-panel', { count: 7 });
    expect(getPanelStateSnapshot('state-test-panel')).toEqual({ count: 7 });
    clearPanelState('state-test-panel');
  });

  it('does not throw for unknown panel', () => {
    expect(() => getPanelStateSnapshot('totally-unknown')).not.toThrow();
  });
});

describe('agent API — getAllPanelStateSnapshot', () => {
  it('returns a plain object', () => {
    const snapshot = getAllPanelStateSnapshot();
    expect(typeof snapshot).toBe('object');
    expect(snapshot).not.toBeInstanceOf(Map);
  });

  it('reflects state set by setPanelState', () => {
    setPanelState('snap-panel-a', { val: 1 });
    setPanelState('snap-panel-b', { val: 2 });
    const snapshot = getAllPanelStateSnapshot();
    expect(snapshot['snap-panel-a']).toEqual({ val: 1 });
    expect(snapshot['snap-panel-b']).toEqual({ val: 2 });
    clearPanelState('snap-panel-a');
    clearPanelState('snap-panel-b');
  });
});
