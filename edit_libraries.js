const API_ORIGIN = "https://6afcac74892984c4494bdc3e.mockapi.io/api/v1/libraries";
const libraryId = new URLSearchParams(window.location.search).get("id");
const form = document.getElementById("library-form");
const message = document.getElementById("form-message");
const deleteButton = document.getElementById("delete-button");

async function loadLibrary() {
  if (!libraryId) return;

  try {
    const response = await fetch(`${API_ORIGIN}/${encodeURIComponent(libraryId)}`);
    if (!response.ok) throw new Error(`Library request failed (${response.status})`);
    const library = await response.json();

    document.getElementById("page-title").textContent = "Edit library";
    form.elements.name.value = library.name ?? "";
    form.elements.locations.value = library.locations ?? "";
    form.elements.book_q.value = library.book_q ?? "";
    form.elements.libraryview.value = library.libraryview ?? "";
    deleteButton.hidden = false;
  } catch (error) {
    console.error(error);
    message.textContent = "Could not load this library.";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";

  const library = {
    name: form.elements.name.value.trim(),
    locations: form.elements.locations.value.trim(),
    book_q: Number(form.elements.book_q.value),
    libraryview: form.elements.libraryview.value.trim(),
  };

  try {
    const response = await fetch(
      libraryId ? `${API_ORIGIN}/${encodeURIComponent(libraryId)}` : API_ORIGIN,
      {
        method: libraryId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(library),
      }
    );
    if (!response.ok) throw new Error(`Save failed (${response.status})`);

    const savedLibrary = await response.json();
    window.location.href = `library.html?id=${encodeURIComponent(savedLibrary.id)}`;
  } catch (error) {
    console.error(error);
    message.textContent = "Could not save this library. Please try again.";
  }
});

deleteButton.addEventListener("click", async () => {
  if (!libraryId || !window.confirm("Delete this library?")) return;

  try {
    const response = await fetch(`${API_ORIGIN}/${encodeURIComponent(libraryId)}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error(`Delete failed (${response.status})`);
    window.location.href = "index.html";
  } catch (error) {
    console.error(error);
    message.textContent = "Could not delete this library. Please try again.";
  }
});

loadLibrary();
