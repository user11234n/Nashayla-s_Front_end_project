// The key used to store saved libraries in localStorage.
const SAVED_LIBRARIES_KEY = "savedLibraries";

// Reads the saved libraries from localStorage.
function getSavedLibraries() {
  // localStorage stores strings, so convert the saved JSON back into an array.
  // If nothing is saved, use an empty array instead.
  const savedLibraries = JSON.parse(localStorage.getItem(SAVED_LIBRARIES_KEY) ?? "[]");

  // Make sure the stored value is actually an array.
  if (!Array.isArray(savedLibraries)) {
    throw new Error("Saved library data is invalid.");
  }

  return savedLibraries;
}

// Adds or removes a library from the saved list.
function toggleSavedLibrary(library) {
  // Get the current saved libraries.
  const savedLibraries = getSavedLibraries();

  // Convert the library ID to a string so IDs like 1 and "1" match.
  const libraryId = String(library.id);

  // Find the position of this library in the saved array.
  const index = savedLibraries.findIndex(
    (savedLibrary) => String(savedLibrary.id) === libraryId
  );

  // If the library is already saved, remove it.
  if (index >= 0) {
    savedLibraries.splice(index, 1);
  } else {
    // Otherwise, add the library to the saved list.
    savedLibraries.push(library);
  }

  // Convert the updated array back into a string and save it.
  localStorage.setItem(SAVED_LIBRARIES_KEY, JSON.stringify(savedLibraries));

  // Return true when the library was added, or false when it was removed.
  return index < 0;
}
