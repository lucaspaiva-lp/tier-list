export function render(state) {
  const root = document.getElementById("app");
  if (!root) return;

  root.textContent = "";

  const title = document.createElement("h1");
  title.textContent = "Tier List";

  const placeholder = document.createElement("p");
  placeholder.textContent = "No tiers or items yet.";

  root.appendChild(title);
  root.appendChild(placeholder);
}
