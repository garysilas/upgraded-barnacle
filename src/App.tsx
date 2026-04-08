import { getPanelRegistry } from './core/registry';
import { groupPanelsByDock, getPanelLayoutClasses } from './core/layout';

function App() {
  const panels = getPanelRegistry();
  const panelsByDock = groupPanelsByDock(panels);

  return (
    <main className="shell-layout">
      <section className="dock-left">
        <div className="shell-card">
          <h1>AI Application Shell</h1>
          <p>Left dock - {panelsByDock.left.length} panels</p>
        </div>
        {panelsByDock.left.map(({ manifest, Component }) => (
          <section key={manifest.id} className={`panel-card ${getPanelLayoutClasses(manifest)}`}>
            <h2>{manifest.name}</h2>
            <p>{manifest.description}</p>
            <Component />
          </section>
        ))}
      </section>

      <section className="dock-center">
        <div className="shell-card">
          <h1>Center</h1>
          <p>Center dock - {panelsByDock.center.length} panels</p>
        </div>
        {panelsByDock.center.map(({ manifest, Component }) => (
          <section key={manifest.id} className={`panel-card ${getPanelLayoutClasses(manifest)}`}>
            <h2>{manifest.name}</h2>
            <p>{manifest.description}</p>
            <Component />
          </section>
        ))}
      </section>

      <section className="dock-right">
        <div className="shell-card">
          <h1>Right</h1>
          <p>Right dock - {panelsByDock.right.length} panels</p>
        </div>
        {panelsByDock.right.map(({ manifest, Component }) => (
          <section key={manifest.id} className={`panel-card ${getPanelLayoutClasses(manifest)}`}>
            <h2>{manifest.name}</h2>
            <p>{manifest.description}</p>
            <Component />
          </section>
        ))}
      </section>

      <section className="dock-bottom">
        <div className="shell-card">
          <h1>Bottom</h1>
          <p>Bottom dock - {panelsByDock.bottom.length} panels</p>
        </div>
        {panelsByDock.bottom.map(({ manifest, Component }) => (
          <section key={manifest.id} className={`panel-card ${getPanelLayoutClasses(manifest)}`}>
            <h2>{manifest.name}</h2>
            <p>{manifest.description}</p>
            <Component />
          </section>
        ))}
      </section>
    </main>
  );
}

export default App;
