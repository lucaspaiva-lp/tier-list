import { setState, getState } from "./state.js";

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
    tiers.forEach(tier => {
      const div = document.createElement("div");
      div.textContent = tier.name;
    main.appendChild(div);
    });
  }

    const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "New tier name";
        input.id = "tier-input";

    const button = document.createElement("button");
        button.textContent = "Add Tier";
        button.addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) return;

    const current = getState();
    const newState = {
        ...current,
        tiers: [...current.tiers, { name: value }]
    };
    setState(newState);
    render();
    input.value = "";
  });

    main.appendChild(input);
    main.appendChild(button);

    root.appendChild(header);
    root.appendChild(main);
}
