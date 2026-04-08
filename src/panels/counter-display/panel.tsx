import { useState, useEffect } from 'react';
import { subscribeToCounterChanges, initialState, type CounterDisplayState } from './events';

function CounterDisplay() {
  const [state, setState] = useState<CounterDisplayState>(initialState);

  useEffect(() => {
    // Subscribe to counter events on mount
    const unsubscribe = subscribeToCounterChanges((newState) => {
      setState(newState);
    });

    // Unsubscribe on unmount
    return unsubscribe;
  }, []);

  return (
    <section>
      <h3>Counter Display</h3>
      <p>Received count: {state.count}</p>
      {state.lastSource && (
        <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>
          Last update from: {state.lastSource}
        </p>
      )}
    </section>
  );
}

export default CounterDisplay;
