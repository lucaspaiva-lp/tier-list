import { saveState, loadState } from "./storage.js";

// Fixed tiers
const fixedTierNames = ["S", "A", "B", "C", "D", "E"];
const defaultTiers = fixedTierNames.map(name => ({ name, items: [] }));

// Load persisted state
let state = loadState();

// If no state or invalid, use default
if (!state || !Array.isArray(state.tiers)) {
  state = { tiers: defaultTiers };
} else {
  // Ensure only fixed tiers exist, in correct order
  state.tiers = fixedTierNames.map(name => {
    const saved = state.tiers.find(t => t.name === name);
    return { name, items: Array.isArray(saved?.items) ? saved.items : [] };
  });
}

/**
 * Get the current state
 * @returns {Object} current state object
 */
export function getState() {
  return state;
}

/**
 * Update the state and persist it
 * @param {Object} newState - new state to replace current
 */
export function setState(newState) {
  state = newState;
  saveState(state);
}
