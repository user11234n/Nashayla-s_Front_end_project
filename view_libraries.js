const API_ORIGIN = "https://6afcac74892984c4494bdc3e.mockapi.io/api/v1/libraries";
const READING_LIST_KEY = "readingList";
const LEGACY_SAVED_LIBRARIES_KEY = "savedLibraryIds";
let allLibraries = [];
let showingSavedLibraries = false;
let searchBar = "";
let editingReadingListIndex = null;
// Loads the reading list from local storage.
function getReadingList() {
  const readingList = JSON.parse(localStorage.getItem(READING_LIST_KEY) ?? "[]");
  if (!Array.isArray(readingList)) throw new Error("Reading list data is invalid.");
  return readingList;
}
// Displays each book in the reading list.
function displayReadingList() {
  const container = document.getElementById("reading-list");
  container.replaceChildren();
  getReadingList().forEach((book, index) => {
    const card = document.createElement("article");
    card.className = "reading-list-card";
    const cover = document.createElement("img");
    cover.src = book.coverUrl;
    cover.alt = `Cover of ${book.title}`;
    const title = document.createElement("h3");
    title.textContent = book.title;
    const author = document.createElement("p");
    author.textContent = `By ${book.author}`;
    const actions = document.createElement("div");
    actions.className = "reading-list-actions";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      editingReadingListIndex = index;
      readingListForm.elements.title.value = book.title;
      readingListForm.elements.author.value = book.author;
      readingListForm.elements.coverUrl.value = book.coverUrl;
      readingListForm.querySelector('button[type="submit"]').textContent = "Save changes";
      readingListMessage.textContent = `Editing ${book.title}.`;
      readingListForm.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      try {
        const readingList = getReadingList();
        readingList.splice(index, 1);
        localStorage.setItem(READING_LIST_KEY, JSON.stringify(readingList));
        if (editingReadingListIndex === index) {
          resetReadingListForm();
        } else if (editingReadingListIndex > index) {
          editingReadingListIndex -= 1;
        }

        readingListMessage.textContent = `${book.title} was deleted.`;
        displayReadingList();
      } catch (error) {
        console.error(error);
        readingListMessage.textContent = "Could not delete this book.";
      }
    });
    actions.append(editButton, deleteButton);
    card.append(cover, title, author, actions);
    container.append(card);
  });
}

function migrateSavedLibraries() {
  const storedLibraries = getSavedLibraries();
  const hasFullLibraryObjects = storedLibraries.every(
    (library) => library && typeof library === "object" && library.id !== undefined
  );
  if (hasFullLibraryObjects) return;

  const legacyIds = storedLibraries.length > 0
    ? storedLibraries
    : JSON.parse(localStorage.getItem(LEGACY_SAVED_LIBRARIES_KEY) ?? "[]");
  if (!Array.isArray(legacyIds)) return;

  const savedLibraries = allLibraries.filter((library) =>
    legacyIds.map(String).includes(String(library.id))
  );
  localStorage.setItem("savedLibraries", JSON.stringify(savedLibraries));
  localStorage.removeItem(LEGACY_SAVED_LIBRARIES_KEY);
}

// Shows everything on main page and saved page and makes sure the seach bar is visible on main
function displayLibraries() {
  const container = document.getElementById("libraries");
  const libraries = (showingSavedLibraries ? getSavedLibraries() : allLibraries)
    .filter((library) => {
      const matchesSearch = `${library.name} ${library.locations}`
        .toLowerCase()
        .includes(searchBar);
      return matchesSearch;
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

    card.append(image, name, location);
    if (showingSavedLibraries) {
      const bookCount = document.createElement("p");
      bookCount.textContent = `Book quantity: ${library.book_q}`;
      card.append(bookCount);
    } else {
      const viewLink = document.createElement("a");
      viewLink.className = "card_edit_button";
      viewLink.href = `library.html?id=${encodeURIComponent(library.id)}`;
      viewLink.textContent = "View";
      card.append(viewLink);
    }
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
    migrateSavedLibraries();
    displayLibraries();
  } catch (error) {
    console.error(error);
    container.textContent = "Could not load libraries. Please try again later.";
  }
}

const librariesContainer = document.getElementById("libraries");
const savedLibrariesButton = document.getElementById("saved-libraries-toggle");
const searchInput = document.getElementById("search-input");
const readingListButton = document.getElementById("reading-list-button");
const readingListForm = document.getElementById("reading-list-form");
const readingListMessage = document.getElementById("reading-list-message");

function resetReadingListForm() {
  editingReadingListIndex = null;
  readingListForm.reset();
  readingListForm.querySelector('button[type="submit"]').textContent = "Add book";
}
// This will filter through for the search bar
if (librariesContainer) {
  librariesContainer.addEventListener("click", (event) => {
    if (showingSavedLibraries) return;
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

if (readingListButton) {
  readingListButton.addEventListener("click", () => {
    window.location.href = "reading_list.html";
  });
}

if (readingListForm) {
  readingListForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(readingListForm);
    const book = {
      title: formData.get("title").trim(),
      author: formData.get("author").trim(),
      coverUrl: formData.get("coverUrl").trim(),
    };
    try {
      const readingList = getReadingList();
      if (editingReadingListIndex === null) {
        readingList.push(book);
      } else {
        readingList[editingReadingListIndex] = book;
      }
      localStorage.setItem(READING_LIST_KEY, JSON.stringify(readingList));
      const action = editingReadingListIndex === null ? "added to" : "updated in";
      readingListMessage.textContent = `${book.title} was ${action} your reading list.`;
      resetReadingListForm();
      displayReadingList();
    } catch (error) {
      console.error(error);
      readingListMessage.textContent = "Could not update your reading list.";
    }
  });
}

window.addEventListener("load", () => {
  fetchLibraries();
  if (document.getElementById("reading-list")) displayReadingList();
});
