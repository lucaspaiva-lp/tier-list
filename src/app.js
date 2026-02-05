import { getState } from "./state.js";
import { render } from "./render.js";
import { load } from "./storage.js";

function init() {
  const persistedState = load();
  const state = persistedState ?? getState();

  render(state);
}

init();
