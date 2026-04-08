import type { ComponentType } from 'react';
import type { PanelManifest } from '../../types/manifest';
import { assertValidManifest } from './manifestValidator';
import panelsConfig from '../../config/panels.config.json';

export type { PanelManifest } from '../../types/manifest';

export type PanelRegistryEntry = {
  manifest: PanelManifest;
  Component: ComponentType;
};

const allManifests = import.meta.glob('../../panels/*/manifest.json', { eager: true });
const allPanels = import.meta.glob('../../panels/*/panel.tsx', { eager: true });
// Import actions for side-effects (registerAction calls) — not all panels have actions.ts
import.meta.glob('../../panels/*/actions.ts', { eager: true });

function getPanelIdFromPath(path: string): string {
  const match = path.match(/\/panels\/([^/]+)\//);
  return match ? match[1] : '';
}

const panelRegistry: PanelRegistryEntry[] = panelsConfig.panels.map((id) => {
  const manifestPath = Object.keys(allManifests).find(
    (p) => getPanelIdFromPath(p) === id
  );
  const componentPath = Object.keys(allPanels).find(
    (p) => getPanelIdFromPath(p) === id
  );

  if (!manifestPath || !componentPath) {
    throw new Error(
      `Panel "${id}" listed in panels.config.json has no matching folder under src/panels/`
    );
  }

  const manifest = (allManifests[manifestPath] as { default: unknown }).default;
  assertValidManifest(manifest);

  if (manifest.id !== id) {
    throw new Error(
      `Panel folder "${id}" manifest.id is "${manifest.id}"; they must match`
    );
  }

  const Component = (allPanels[componentPath] as { default: ComponentType }).default;

  return { manifest, Component };
});

export function getPanelRegistry(): PanelRegistryEntry[] {
  return panelRegistry;
}
