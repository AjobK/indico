import * as actions from './actions';
import reducers from './reducers';

describe('navigation zoom', () => {
  it('starts at 1x and clamps zoom changes to the supported range', () => {
    let state = reducers.navigation(undefined, actions.zoomIn());
    expect(state.zoom).toBe(1.5);

    state = reducers.navigation(state, actions.zoomIn());
    state = reducers.navigation(state, actions.zoomIn());
    expect(state.zoom).toBe(2);

    state = reducers.navigation(state, actions.zoomOut());
    state = reducers.navigation(state, actions.zoomOut());
    state = reducers.navigation(state, actions.zoomOut());
    expect(state.zoom).toBe(0.5);
  });
});
