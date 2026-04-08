import type { DockRegion, SizePreset } from '../../types/layout';
import type { PanelManifest } from '../../types/manifest';
import type { PanelRegistryEntry } from '../registry';

/**
 * Group panels by their preferred dock region from manifest.
 */
export function groupPanelsByDock(
  panels: PanelRegistryEntry[]
): Record<DockRegion, PanelRegistryEntry[]> {
  const grouped: Record<DockRegion, PanelRegistryEntry[]> = {
    left: [],
    right: [],
    bottom: [],
    center: []
  };

  for (const panel of panels) {
    const dock = panel.manifest.layout.dock;
    if (grouped[dock]) {
      grouped[dock].push(panel);
    }
  }

  return grouped;
}

/**
 * Get CSS class for dock region positioning.
 */
export function getDockClass(dock: DockRegion): string {
  return `dock-${dock}`;
}

/**
 * Get CSS class for size preset.
 */
export function getSizeClass(size: SizePreset): string {
  return `size-${size}`;
}

/**
 * Get all layout CSS classes for a panel.
 */
export function getPanelLayoutClasses(manifest: PanelManifest): string {
  const dockClass = getDockClass(manifest.layout.dock);
  const sizeClass = getSizeClass(manifest.layout.defaultSize);
  return `${dockClass} ${sizeClass}`;
}
