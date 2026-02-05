import { loadState, saveState } from './storage.js';

const defaultState = {
  tiers: [],
  items: []
};

let state = loadState() ?? defaultState;

export function getState() {
  return { ...state };
}

export function setState(nextState) {
  state = nextState;
  saveState(state);
}
