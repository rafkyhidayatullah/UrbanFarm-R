document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("plantSearch");
  const cards = [...document.querySelectorAll(".plant-card")];
  const chips = [...document.querySelectorAll(".chip")];
  const empty = document.getElementById("emptyPlants");
  let activeFilter = "all";

  function filterPlants() {
    const query = (search?.value || "").trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchesName = card.dataset.name.includes(query);
      const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
      const show = matchesName && matchesCategory;
      card.hidden = !show;
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  }
  search?.addEventListener("input", filterPlants);
  chips.forEach(chip => chip.addEventListener("click", () => {
    activeFilter = chip.dataset.filter;
    chips.forEach(item => item.classList.toggle("active", item === chip));
    filterPlants();
  }));
});
