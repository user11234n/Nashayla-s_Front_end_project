const SAVED_LIBRARIES_KEY = "savedLibraries";

function getSavedLibraries() {
  const savedLibraries = JSON.parse(localStorage.getItem(SAVED_LIBRARIES_KEY) ?? "[]");
  if (!Array.isArray(savedLibraries)) {
    throw new Error("Saved library data is invalid.");
  }
  return savedLibraries;
}

function toggleSavedLibrary(library) {
  const savedLibraries = getSavedLibraries();
  const libraryId = String(library.id);
  const index = savedLibraries.findIndex(
    (savedLibrary) => String(savedLibrary.id) === libraryId
  );

  if (index >= 0) {
    savedLibraries.splice(index, 1);
  } else {
    savedLibraries.push(library);
  }

  localStorage.setItem(SAVED_LIBRARIES_KEY, JSON.stringify(savedLibraries));
  return index < 0;
}
