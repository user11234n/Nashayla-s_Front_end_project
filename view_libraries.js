const API_ORIGIN = "https://6afcac74892984c4494bdc3e.mockapi.io/api/v1/libraries";
let allLibraries = [];
let showingSavedLibraries = false;
let searchBar = "";

function displayLibraries() {
  const container = document.getElementById("libraries");
  const savedIds = showingSavedLibraries ? getSavedLibraryIds() : [];
  const libraries = allLibraries.filter((library) => {
    const matchesSaved = !showingSavedLibraries || savedIds.includes(String(library.id));
    const matchesSearch = `${library.name} ${library.locations}`
      .toLowerCase()
      .includes(searchBar);
    return matchesSaved && matchesSearch;
  });

  container.replaceChildren();
  if (libraries.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = searchBar
      ? "No libraries match your search."
      : showingSavedLibraries
        ? "No saved libraries yet."
        : "No libraries found.";
    container.append(emptyMessage);
  }

  libraries.forEach((library) => {
    const card = document.createElement("article");
    card.className = "library_card";
    card.dataset.id = library.id;

    const image = document.createElement("img");
    image.src = library.libraryview;
    image.alt = library.name;

    const name = document.createElement("h3");
    name.textContent = library.name;

    const location = document.createElement("p");
    location.textContent = library.locations;

    const viewLink = document.createElement("a");
    viewLink.className = "card_edit_button";
    viewLink.href = `library.html?id=${encodeURIComponent(library.id)}`;
    viewLink.textContent = "View";

    card.append(image, name, location, viewLink);
    container.append(card);
  });
}

async function fetchLibraries() {
  const container = document.getElementById("libraries");
  if (!container) return;

  try {
    const response = await fetch(API_ORIGIN);
    if (!response.ok) throw new Error(`Library request failed (${response.status})`);

    allLibraries = await response.json();
    displayLibraries();
  } catch (error) {
    console.error(error);
    container.textContent = "Could not load libraries. Please try again later.";
  }
}

const librariesContainer = document.getElementById("libraries");
const savedLibrariesButton = document.getElementById("saved-libraries-toggle");
const searchInput = document.getElementById("search-input");
// This will filter through for the search bar
if (librariesContainer) {
  librariesContainer.addEventListener("click", (event) => {
    const card = event.target.closest(".library_card[data-id]");
    if (!card || event.target.closest(".card_edit_button")) return;
    window.location.href = `library.html?id=${encodeURIComponent(card.dataset.id)}`;
  });
}
// Switches between the main page displaying all libraries to the saved libraries page
if (savedLibrariesButton) {
  savedLibrariesButton.addEventListener("click", () => {
    showingSavedLibraries = !showingSavedLibraries;
    savedLibrariesButton.textContent = showingSavedLibraries
      ? "Show all libraries"
      : "Saved libraries";
    savedLibrariesButton.setAttribute("aria-pressed", String(showingSavedLibraries));
//Error handling I dont rlly understand actually
    try {
      displayLibraries();
    } catch (error) {
      console.error(error);
      librariesContainer.textContent = "Could not load saved libraries.";
    }
  });
}
//Search filter basically just goes through if you type upper the filter automatically puts it in lower
//also removes spaces trim is js version of strip in py
if (searchInput) {
  searchInput.addEventListener("input", () => {
    searchBar = searchInput.value.trim().toLowerCase();

    try {
      displayLibraries();
    } catch (error) {
      console.error(error);
      librariesContainer.textContent = "Could not filter libraries.";
    }
  });
}

window.addEventListener("load", fetchLibraries);
