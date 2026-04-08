/**
 * Layout types for the panel positioning system.
 */

export type DockRegion = 'left' | 'right' | 'bottom' | 'center';
export type SizePreset = 'small' | 'medium' | 'large';

export const DOCK_REGIONS: DockRegion[] = ['left', 'right', 'bottom', 'center'];

/**
 * Size preset dimensions in pixels.
 */
export const SIZE_DIMENSIONS: Record<SizePreset, number> = {
  small: 300,
  medium: 500,
  large: 800
};

/**
 * Get CSS dimension style for a size preset.
 * For left/right: returns width
 * For bottom: returns height
 */
export function getSizeDimension(size: SizePreset): number {
  return SIZE_DIMENSIONS[size];
}
