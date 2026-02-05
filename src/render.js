export function render(state) {
  const root = document.getElementById("app");
  if (!root) return;

  root.textContent = "";

  const header = document.createElement("header");
  const title = document.createElement("h1");
  title.textContent = "Tier List";
  header.appendChild(title);

  const main = document.createElement("main");

  if (!state.tiers || state.tiers.length === 0) {
    const placeholder = document.createElement("p");
    placeholder.textContent = "Tiers will appear here.";
    main.appendChild(placeholder);
  } else {
    state.tiers.forEach(tier => {
      const div = document.createElement("div");
      div.textContent = tier.name;
      main.appendChild(div);
    });
  }

  root.appendChild(header);
  root.appendChild(main);
}
