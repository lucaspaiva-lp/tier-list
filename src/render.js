export function render(state) {
  if (!state) return;

  const root = document.getElementById("app");
  if (!root) return;

  root.textContent = "";
}
