const API_ORIGIN = "https://6afcac74892984c4494bdc3e.mockapi.io/api/v1/libraries";

async function fetchLibraries() {
  const container = document.getElementById("libraries");
  if (!container) return;

  try {
    const response = await fetch(API_ORIGIN);
    if (!response.ok) throw new Error(`Library request failed (${response.status})`);

    const libraries = await response.json();
    container.replaceChildren();

    libraries.forEach((library) => {
      const card = document.createElement("article");
      card.className = "library_card";

      const image = document.createElement("img");
      image.src = library.libraryview;
      image.alt = library.name;

      const name = document.createElement("h3");
      name.textContent = library.name;

      const location = document.createElement("p");
      location.textContent = library.locations;

      const editLink = document.createElement("a");
      editLink.className = "card_edit_button";
      editLink.href = `edit_libraries.html?id=${encodeURIComponent(library.id)}`;
      editLink.textContent = "Edit";

      card.append(image, name, location, editLink);
      card.dataset.id = library.id;
      container.append(card);
    });

    const addLink = document.createElement("a");
    addLink.href = "edit_libraries.html";
    addLink.className = "library_card add_card";
    addLink.textContent = "Add a library";
    container.append(addLink);
  } catch (error) {
    console.error(error);
    container.textContent = "Could not load libraries. Please try again later.";
  }
}

const librariesContainer = document.getElementById("libraries");
if (librariesContainer) {
  librariesContainer.addEventListener("click", (event) => {
    const card = event.target.closest(".library_card[data-id]");
    if (!card || event.target.closest(".card_edit_button")) return;
    window.location.href = `library.html?id=${encodeURIComponent(card.dataset.id)}`;
  });
}

window.addEventListener("load", fetchLibraries);
