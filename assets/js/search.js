(function () {
  var index;

  function loadIndex(url) {
    if (!index) {
      index = fetch(url).then(function (response) {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json();
      }).then(function (entries) {
        entries.forEach(function (entry) {
          entry.searchText = [entry.title, entry.summary, entry.body].join(" ").toLowerCase();
        });
        return entries;
      }).catch(function (error) {
        index = undefined;
        throw error;
      });
    }
    return index;
  }

  document.querySelectorAll("[data-search]").forEach(function (field) {
    var input = field.querySelector("[data-search-query]");
    var status = field.querySelector("[data-search-status]");
    var results = field.querySelector("[data-search-results]");

    var request = 0;
    input.addEventListener("input", async function () {
      var currentRequest = ++request;
      var query = input.value.trim().toLowerCase();
      results.replaceChildren();
      status.textContent = "";
      if (!query) return;

      try {
        var entries = await loadIndex(field.dataset.searchIndex);
        if (currentRequest !== request) return;

        var terms = query.split(/\s+/);
        var matches = entries.filter(function (entry) {
          return terms.every(function (term) {
            return entry.searchText.includes(term);
          });
        });

        matches.forEach(function (entry) {
          var item = document.createElement("li");
          var link = document.createElement("a");
          link.href = entry.url;
          link.textContent = entry.title;
          item.append(link);
          results.append(item);
        });

        status.textContent = matches.length
          ? matches.length + (matches.length === 1 ? " result" : " results")
          : "No results found.";
      } catch (error) {
        if (currentRequest === request) {
          status.textContent = "Search is unavailable. Try again.";
        }
      }
    });
  });

  var dialog = document.querySelector("[data-search-dialog]");
  if (!dialog || typeof dialog.showModal !== "function") return;
  var input = dialog.querySelector("[data-search-query]");

  function openSearch() {
    if (!dialog.open) dialog.showModal();
    input.focus();
  }

  document.querySelectorAll("[data-search-open]").forEach(function (link) {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-keyshortcuts", "/");
    link.querySelector(".search-shortcut").hidden = false;
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      openSearch();
    });
  });

  document.addEventListener("keydown", function (event) {
    var editing = event.target instanceof Element &&
      event.target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])");
    if (event.key !== "/" || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        event.altKey || editing || dialog.open) return;
    event.preventDefault();
    openSearch();
  });
})();
