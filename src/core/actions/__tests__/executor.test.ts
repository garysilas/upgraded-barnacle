import { describe, it, expect, beforeEach } from 'vitest';
import { executeAction, executeActionOrThrow } from '../executor';
import { registerAction } from '../registry';

describe('action executor', () => {
  beforeEach(() => {
    // Tests use unique action names to avoid conflicts
  });

  describe('executeAction', () => {
    it('should execute action and return new state', () => {
      registerAction<{ value: number }>('exec.test', (state) => ({ value: state.value * 2 }), 'test');
      const result = executeAction('exec.test', { value: 5 });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.state.value).toBe(10);
      }
    });

    it('should return error for missing action', () => {
      const result = executeAction('missing.action', {});
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toContain('not found');
      }
    });

    it('should pass payload to handler', () => {
      registerAction<number, number>('exec.payload', (state, payload) => state + (payload ?? 0), 'test');
      const result = executeAction('exec.payload', 10, 5);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.state).toBe(15);
      }
    });

    it('should return error on handler exception', () => {
      registerAction('exec.error', () => { throw new Error('Test error'); }, 'test');
      const result = executeAction('exec.error', {});
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBe('Test error');
      }
    });
  });

  describe('executeActionOrThrow', () => {
    it('should return state on success', () => {
      registerAction('throw.test', (s: string) => s + '!', 'test');
      const state = executeActionOrThrow('throw.test', 'hello');
      expect(state).toBe('hello!');
    });

    it('should throw on missing action', () => {
      expect(() => executeActionOrThrow('missing.action', {})).toThrow('not found');
    });
  });
});
