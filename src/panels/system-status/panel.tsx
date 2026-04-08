import { getRegisteredPanels, getAllActionNames, getActiveEvents } from '../../core/agent';

function SystemStatusPanel() {
  const panels = getRegisteredPanels();
  const actions = getAllActionNames();
  const events = getActiveEvents();

  return (
    <section>
      <h3>System Status</h3>
      <p>Panels: {panels.length}</p>
      <ul>
        {panels.map((p) => (
          <li key={p.id}>{p.id}</li>
        ))}
      </ul>
      <p>Actions: {actions.length}</p>
      <p>Active events: {events.length}</p>
    </section>
  );
}

export default SystemStatusPanel;
