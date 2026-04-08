import { describe, it, expect } from 'vitest';
import { validateManifest, assertValidManifest } from '../manifestValidator';
import type { PanelManifest } from '../../../types/manifest';

describe('manifestValidator', () => {
  const validManifest: PanelManifest = {
    id: 'test-panel',
    name: 'Test Panel',
    description: 'A test panel',
    inputs: [],
    outputs: [],
    actions: [],
    events: {
      emits: [],
      listens: []
    },
    layout: {
      defaultSize: 'medium',
      dock: 'center'
    }
  };

  describe('validateManifest', () => {
    it('should pass for valid manifest', () => {
      const result = validateManifest(validManifest);
      expect(result.valid).toBe(true);
    });

    it('should fail for missing id', () => {
      const result = validateManifest({ ...validManifest, id: undefined as unknown as string });
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors.some(e => e.includes('id'))).toBe(true);
    });

    it('should fail for missing name', () => {
      const result = validateManifest({ ...validManifest, name: undefined as unknown as string });
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors.some(e => e.includes('name'))).toBe(true);
    });

    it('should fail for missing description', () => {
      const result = validateManifest({ ...validManifest, description: undefined as unknown as string });
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors.some(e => e.includes('description'))).toBe(true);
    });

    it('should fail for invalid dock value', () => {
      const result = validateManifest({
        ...validManifest,
        layout: { ...validManifest.layout, dock: 'invalid' as 'center' }
      });
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors.some(e => e.includes('dock'))).toBe(true);
    });

    it('should fail for invalid size value', () => {
      const result = validateManifest({
        ...validManifest,
        layout: { ...validManifest.layout, defaultSize: 'huge' as 'medium' }
      });
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors.some(e => e.includes('defaultSize'))).toBe(true);
    });

    it('should fail for non-object manifest', () => {
      const result = validateManifest(null);
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors[0]).toContain('object');
    });

    it('should fail for invalid actions array', () => {
      const result = validateManifest({ ...validManifest, actions: 'not-array' as unknown as [] });
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors.some(e => e.includes('actions'))).toBe(true);
    });

    it('should fail for action missing name', () => {
      const result = validateManifest({
        ...validManifest,
        actions: [{ description: 'test' } as { name: string; description: string }]
      });
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors.some(e => e.includes('Action') && e.includes('name'))).toBe(true);
    });

    it('should fail for invalid events structure', () => {
      const result = validateManifest({ ...validManifest, events: 'invalid' as unknown as { emits: []; listens: [] } });
      expect(result.valid).toBe(false);
      expect(result.valid === false && result.errors.some(e => e.includes('events'))).toBe(true);
    });
  });

  describe('assertValidManifest', () => {
    it('should not throw for valid manifest', () => {
      expect(() => assertValidManifest(validManifest)).not.toThrow();
    });

    it('should throw for invalid manifest', () => {
      expect(() => assertValidManifest(null)).toThrow('Invalid manifest');
    });
  });
});
