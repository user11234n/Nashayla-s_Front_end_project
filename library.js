const API_ORIGIN = "https://6afcac74892984c4494bdc3e.mockapi.io/api/v1/libraries";
const libraryId = new URLSearchParams(window.location.search).get("id");
const saveLibraryButton = document.getElementById("save-library");
const saveMessage = document.getElementById("save-message");
let currentLibrary = null;
//saved or not saved...
function updateSaveLibraryButton() {
  const isSaved = getSavedLibraries().some(
    (library) => String(library.id) === String(libraryId)
  );
  saveLibraryButton.textContent = isSaved
    ? "Remove from saved libraries"
    : "Save library";
  saveLibraryButton.setAttribute("aria-pressed", String(isSaved));
}
//pt2.
saveLibraryButton.addEventListener("click", () => {
  try {
    const isSaved = toggleSavedLibrary(currentLibrary);
    updateSaveLibraryButton();
    saveMessage.textContent = isSaved
      ? "Library saved."
      : "Library removed from saved libraries.";
  } catch (error) {
    console.error(error);
    saveMessage.textContent = "Could not update saved libraries.";
  }
});

async function loadLibrary() {
  try {
    const response = await fetch(`${API_ORIGIN}/${encodeURIComponent(libraryId)}`);
    if (!response.ok) throw new Error(`Library request failed (${response.status})`);
    const library = await response.json();
    currentLibrary = library;
//information from the json make sure to get rid of clubs
//also replaces the html version with the actual information
    document.title = library.name;
    document.getElementById("library-name").textContent = library.name;
    document.getElementById("library-location").textContent = library.locations;
    document.getElementById("library-book-count").textContent = library.book_q;

    const image = document.getElementById("library-image");
    image.src = library.libraryview;
    image.alt = library.name;
//takes away the hidden status when necessary
    document.getElementById("library-details").hidden = false;
    updateSaveLibraryButton();
  } catch (error) {
    console.error(error);
  }
}

loadLibrary();
