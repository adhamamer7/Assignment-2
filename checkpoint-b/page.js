// Checkpoint B — your behaviour. Build it to checkpoint-b/spec.md.
//
// The data is given to you:
import { items } from "./items.js";

// Export renderItems(list), matching() and start(), as the spec describes.
// Nothing is started for you. Everything you need is in modules 00 to 13.

export function renderItems(list) {
  const listElement = document.querySelector("#list");
  listElement.textContent = "";

  for (const item of list) {
    const li = document.createElement("li");
    li.classList.add("listing");
    li.textContent = item.name;
    listElement.append(li);
  }
}

export function matching() {
  return items.filter((item) => item.category === "kitchen");
}

export function start() {
  renderItems(items);

  document.querySelector("#filter-button").addEventListener("click", () => {
    renderItems(matching());
  });
}