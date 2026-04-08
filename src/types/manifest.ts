/**
 * Manifest types and validation utilities for the panel system.
 */

export type PanelManifest = {
  id: string;
  name: string;
  description: string;
  inputs: string[];
  outputs: string[];
  actions: Array<{
    name: string;
    description: string;
  }>;
  events: {
    emits: string[];
    listens: string[];
  };
  layout: {
    defaultSize: 'small' | 'medium' | 'large';
    dock: 'left' | 'right' | 'bottom' | 'center';
  };
};

export type ValidationResult =
  | { valid: true }
  | { valid: false; errors: string[] };
