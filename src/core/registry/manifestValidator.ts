import type { PanelManifest, ValidationResult } from '../../types/manifest';

const VALID_SIZES = ['small', 'medium', 'large'] as const;
const VALID_DOCKS = ['left', 'right', 'bottom', 'center'] as const;

/**
 * Validates a panel manifest against the required schema.
 * Returns a deterministic ValidationResult.
 */
export function validateManifest(manifest: unknown): ValidationResult {
  const errors: string[] = [];

  // Type check
  if (!manifest || typeof manifest !== 'object') {
    return { valid: false, errors: ['Manifest must be an object'] };
  }

  const m = manifest as Record<string, unknown>;

  // Required string fields
  const requiredStrings = ['id', 'name', 'description'] as const;
  for (const field of requiredStrings) {
    if (!m[field] || typeof m[field] !== 'string') {
      errors.push(`Missing or invalid required string field: ${field}`);
    }
  }

  // Arrays validation
  if (!Array.isArray(m.inputs)) {
    errors.push('inputs must be an array');
  }
  if (!Array.isArray(m.outputs)) {
    errors.push('outputs must be an array');
  }

  // Actions validation
  if (!Array.isArray(m.actions)) {
    errors.push('actions must be an array');
  } else {
    for (let i = 0; i < m.actions.length; i++) {
      const action = (m.actions as unknown[])[i];
      if (!action || typeof action !== 'object') {
        errors.push(`Action at index ${i} must be an object`);
        continue;
      }
      const a = action as Record<string, unknown>;
      if (!a.name || typeof a.name !== 'string') {
        errors.push(`Action at index ${i} missing or invalid 'name'`);
      }
      if (!a.description || typeof a.description !== 'string') {
        errors.push(`Action at index ${i} missing or invalid 'description'`);
      }
    }
  }

  // Events validation
  if (!m.events || typeof m.events !== 'object') {
    errors.push('events must be an object');
  } else {
    const e = m.events as Record<string, unknown>;
    if (!Array.isArray(e.emits)) {
      errors.push('events.emits must be an array');
    }
    if (!Array.isArray(e.listens)) {
      errors.push('events.listens must be an array');
    }
  }

  // Layout validation
  if (!m.layout || typeof m.layout !== 'object') {
    errors.push('layout must be an object');
  } else {
    const l = m.layout as Record<string, unknown>;

    if (!l.defaultSize || typeof l.defaultSize !== 'string') {
      errors.push('layout.defaultSize is required and must be a string');
    } else if (!VALID_SIZES.includes(l.defaultSize as typeof VALID_SIZES[number])) {
      errors.push(
        `layout.defaultSize must be one of: ${VALID_SIZES.join(', ')} (got: ${l.defaultSize})`
      );
    }

    if (!l.dock || typeof l.dock !== 'string') {
      errors.push('layout.dock is required and must be a string');
    } else if (!VALID_DOCKS.includes(l.dock as typeof VALID_DOCKS[number])) {
      errors.push(
        `layout.dock must be one of: ${VALID_DOCKS.join(', ')} (got: ${l.dock})`
      );
    }
  }

  return errors.length === 0 ? { valid: true } : { valid: false, errors };
}

/**
 * Asserts that a manifest is valid, throwing a deterministic error if not.
 */
export function assertValidManifest(manifest: unknown): asserts manifest is PanelManifest {
  const result = validateManifest(manifest);
  if (!result.valid) {
    throw new Error(`Invalid manifest: ${result.errors.join('; ')}`);
  }
}
