import { useState } from 'react';
import { executeActionOrThrow } from '../../core/actions';
import type { ExamplePanelState } from './actions';

function ExamplePanel() {
  const [state, setState] = useState<ExamplePanelState>({
    count: 0
  });

  const handleIncrement = () => {
    setState((currentState) =>
      executeActionOrThrow('example.increment', currentState)
    );
  };

  return (
    <section>
      <p>Count: {state.count}</p>
      <button type="button" onClick={handleIncrement}>
        Increment
      </button>
    </section>
  );
}

export default ExamplePanel;
