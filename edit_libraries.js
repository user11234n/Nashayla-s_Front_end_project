const libraryId = new URLSearchParams(window.location.search).get("id");
//This isnt actually edit. the user shouldnt be able to, so its view instead
window.location.replace(
  libraryId
    ? `library.html?id=${encodeURIComponent(libraryId)}`
    : "view_libraries.html"
);
