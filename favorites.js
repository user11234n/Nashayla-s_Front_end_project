const SAVED_LIBRARIES_KEY = "savedLibraryIds";
//Retreived the saved ids and returns them and their info but lists will have the same positional values as a string would
function getSavedLibraryIds() {
  const savedIds = JSON.parse(localStorage.getItem(SAVED_LIBRARIES_KEY) ?? "[]");
  if (!Array.isArray(savedIds)) {
    throw new Error("Saved library data is invalid.");
  }
  return savedIds.map(String);
}
// Libraries will be saved
function toggleSavedLibrary(id) {
  const savedIds = getSavedLibraryIds();
  const libraryId = String(id);
  const index = savedIds.indexOf(libraryId);

// This will add a library to the saved libraries but delete it if its already there
  if (index >= 0) {
    savedIds.splice(index, 1);
  } else {
    savedIds.push(libraryId);
  }
//This saves the id and converts the list 
  localStorage.setItem(SAVED_LIBRARIES_KEY, JSON.stringify(savedIds));
  return index < 0;
}
