const search = document.querySelector("#tool-search");
const category = document.querySelector("#tool-category");
const cards = document.querySelectorAll(".tool-card");
const emptyState = document.querySelector("#empty-state");

function filterTools() {
  const query = search.value.trim().toLocaleLowerCase("fr");
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesText = card.textContent.toLocaleLowerCase("fr").includes(query);
    const matchesCategory = !category.value || card.dataset.category === category.value;
    card.hidden = !matchesText || !matchesCategory;
    if (!card.hidden) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

search.addEventListener("input", filterTools);
category.addEventListener("change", filterTools);
