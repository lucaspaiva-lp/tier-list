import { getState, setState } from "./state.js";

export function render() {
  const root = document.getElementById("app");
  if (!root) return;

  root.textContent = "";

  // Header
  const header = document.createElement("header");
  const title = document.createElement("h1");
  title.textContent = "Tier List";
  header.appendChild(title);

  // Main container
  const main = document.createElement("main");
  const state = getState();

  // Render fixed tiers
  state.tiers.forEach((tier, tierIndex) => {
    const tierDiv = document.createElement("div");
    tierDiv.className = "tier";
    tierDiv.dataset.tier = tier.name;

    const tierTitle = document.createElement("h2");
    tierTitle.textContent = tier.name;
    tierDiv.appendChild(tierTitle);

    // Enable tier as drop target
    tierDiv.addEventListener("dragover", e => e.preventDefault());
    tierDiv.addEventListener("drop", e => {
      const itemData = JSON.parse(e.dataTransfer.getData("text/plain"));
      moveItem(itemData.fromTier, tierIndex, itemData.itemIndex);
    });

    // Render items in tier
    tier.items.forEach((item, itemIndex) => {
      const itemDiv = document.createElement("div");
      itemDiv.textContent = item.name;
      itemDiv.draggable = true;

      // Drag start
      itemDiv.addEventListener("dragstart", e => {
        e.dataTransfer.setData(
          "text/plain",
          JSON.stringify({ fromTier: tierIndex, itemIndex })
        );
      });

      tierDiv.appendChild(itemDiv);
    });

    main.appendChild(tierDiv);
  });

  // Input for adding new item
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "New item name";
  input.id = "item-input";

  const addBtn = document.createElement("button");
  addBtn.textContent = "Add Item to S";
  addBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) return;

    const newState = getState();
    newState.tiers[0].items.push({ name: value });
    setState(newState);
    render();
    input.value = "";
  });

  // Reset page button
  const resetBtn = document.createElement("button");
  resetBtn.textContent = "Reset Page";
  resetBtn.addEventListener("click", () => {
    setState({ tiers: state.tiers.map(t => ({ name: t.name, items: [] })) });
    render();
  });

  // Controls container (input + buttons) BELOW the tiers
  const controls = document.createElement("div");
  controls.id = "controls";
  controls.appendChild(input);
  controls.appendChild(addBtn);
  controls.appendChild(resetBtn);

  // Append everything to root
  root.appendChild(header);
  root.appendChild(main);
  root.appendChild(controls);
}

// Move item between tiers
function moveItem(fromTier, toTier, itemIndex) {
  if (fromTier === toTier) return; // no-op if dropped in same tier
  const state = getState();
  const item = state.tiers[fromTier].items.splice(itemIndex, 1)[0];
  state.tiers[toTier].items.push(item);
  setState(state);
  render();
}
