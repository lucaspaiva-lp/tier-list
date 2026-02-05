export function render(state) {
  const root = document.getElementById("app");
  if (!root) return;

  root.textContent = "";

  const header = document.createElement("header");
  const title = document.createElement("h1");
  title.textContent = "Tier List";
  header.appendChild(title);

  const main = document.createElement("main");
  const tiersPlaceholder = document.createElement("p");
  tiersPlaceholder.textContent = "Tiers will appear here.";
  main.appendChild(tiersPlaceholder);

  root.appendChild(header);
  root.appendChild(main);
}
