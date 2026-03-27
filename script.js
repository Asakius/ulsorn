const searchInput = document.getElementById("searchInput");
const countryCards = document.querySelectorAll(".country-card");
const countryCount = document.getElementById("countryCount");

let activeContinent = "all";

function updateCount() {
  let visibleCount = 0;

  countryCards.forEach((card) => {
    if (!card.classList.contains("hidden")) {
      visibleCount++;
    }
  });

  if (countryCount) {
    countryCount.textContent = visibleCount;
  }
}

function applyFilters() {
  const value = searchInput ? searchInput.value.toLowerCase().trim() : "";

  countryCards.forEach((card) => {
    const countryName = card.dataset.name.toLowerCase();
    const continentName = card.dataset.continent.toLowerCase();

    const matchesSearch =
      countryName.includes(value) || continentName.includes(value);

    const matchesContinent =
      activeContinent === "all" || card.dataset.continent === activeContinent;

    if (matchesSearch && matchesContinent) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });

  updateCount();
}

if (searchInput) {
  searchInput.addEventListener("input", applyFilters);
}

function filterCountries(continent, button) {
  activeContinent = continent;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  if (button) {
    button.classList.add("active");
  }

  applyFilters();
}

function showAllCountries() {
  activeContinent = "all";

  if (searchInput) {
    searchInput.value = "";
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  const allBtn = document.querySelector(".filter-btn");
  if (allBtn) {
    allBtn.classList.add("active");
  }

  applyFilters();
}

updateCount();