const API_ORIGIN = "https://6afcac74892984c4494bdc3e.mockapi.io/api/v1/libraries";
const libraryId = new URLSearchParams(window.location.search).get("id");

async function loadLibrary() {
  const message = document.getElementById("library-message");
  if (!libraryId) {
    message.textContent = "Choose a library from the list to see its details.";
    return;
  }

  try {
    const response = await fetch(`${API_ORIGIN}/${encodeURIComponent(libraryId)}`);
    if (!response.ok) throw new Error(`Library request failed (${response.status})`);
    const library = await response.json();

    document.title = library.name;
    document.getElementById("library-name").textContent = library.name;
    document.getElementById("library-location").textContent = library.locations;
    document.getElementById("library-book-count").textContent = library.book_q;

    const image = document.getElementById("library-image");
    image.src = library.libraryview;
    image.alt = library.name;

    document.getElementById("edit-library").href =
      `edit_libraries.html?id=${encodeURIComponent(library.id)}`;
    document.getElementById("library-details").hidden = false;
  } catch (error) {
    console.error(error);
    message.textContent = "Could not load this library.";
  }
}

loadLibrary();
