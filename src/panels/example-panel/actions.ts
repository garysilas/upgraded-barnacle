import { registerAction } from '../../core/actions';
import { emit } from '../../core/events';

export type ExamplePanelActionName = 'example.increment';

export type ExamplePanelState = {
  count: number;
};

export function runExamplePanelAction(
  action: ExamplePanelActionName,
  state: ExamplePanelState
): ExamplePanelState {
  if (action === 'example.increment') {
    return {
      count: state.count + 1
    };
  }

  return state;
}

// Register action at module load time
registerAction<ExamplePanelState>('example.increment', (state) => {
  const newState = {
    count: state.count + 1
  };

  // Emit event for other panels to consume
  emit('counter.changed', {
    source: 'example-panel',
    data: newState.count
  });

  return newState;
}, 'example-panel');
