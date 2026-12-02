// Runs before the page is drawn, so a visitor who chose a theme never sees
// the other one flash by. Kept in public/ and loaded as a file: the site's
// Content-Security-Policy allows no inline script.
(function () {
  var root = document.documentElement;
  // Lets the styles show the parts that only work with JavaScript.
  root.classList.add("js");
  try {
    var choice = localStorage.getItem("theme");
    if (choice === "light" || choice === "dark") root.dataset.theme = choice;
  } catch (error) {
    // Storage is blocked: the system's preference applies.
  }
})();
