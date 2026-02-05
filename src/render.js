import { getState, setState } from "./state.js";

export function render() {
  const root = document.getElementById("app");
  if (!root) return;

  root.textContent = "";

  const header = document.createElement("header");
  const title = document.createElement("h1");
  title.textContent = "Tier List";
  header.appendChild(title);

  const main = document.createElement("main");

  const tiers = getState().tiers;

  if (!tiers || tiers.length === 0) {
    const placeholder = document.createElement("p");
    placeholder.textContent = "Tiers will appear here.";
    main.appendChild(placeholder);
  } else {
    tiers.forEach((tier, index) => {
      const div = document.createElement("div");
      div.textContent = tier.name;

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        const current = getState();
        const newState = {
          ...current,
          tiers: current.tiers.filter((_, i) => i !== index)
        };
        setState(newState);
        render();
      });

      div.appendChild(removeBtn);
      main.appendChild(div);
    });
  }

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "New tier name";
  input.id = "tier-input";

  const addBtn = document.createElement("button");
  addBtn.textContent = "Add Tier";
  addBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) return;

    const current = getState();
    if (current.tiers.some(t => t.name === value)) return;

    const newState = {
      ...current,
      tiers: [...current.tiers, { name: value }]
    };
    setState(newState);
    render();
    input.value = "";
  });

  const resetBtn = document.createElement("button");
  resetBtn.textContent = "Reset Page";
  resetBtn.addEventListener("click", () => {
    const newState = { tiers: [], items: [] };
    setState(newState);
    render();
  });

  main.appendChild(input);
  main.appendChild(addBtn);
  main.appendChild(resetBtn);

  root.appendChild(header);
  root.appendChild(main);
}
