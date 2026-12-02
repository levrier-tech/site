// What every page needs: the theme switch, the menu of narrow screens and
// the waiting-list form. Each part is optional, the page reads fine without.
import { wireForm } from "./forms";

// -- Theme ------------------------------------------------------------------

const root = document.documentElement;

function currentTheme(): "light" | "dark" {
  const chosen = root.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

for (const toggle of document.querySelectorAll("[data-theme-toggle]")) {
  toggle.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage is blocked: the choice lasts for this page only.
    }
  });
}

// -- Menu ---------------------------------------------------------------------

const menuButton =
  document.querySelector<HTMLButtonElement>("[data-menu-button]");
const menu = document.querySelector<HTMLElement>("[data-menu]");

if (menuButton && menu) {
  const setOpen = (open: boolean) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menu.toggleAttribute("data-open", open);
  };

  menuButton.addEventListener("click", () => {
    setOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  // A link to a place in the same page (the waiting list) closes the menu.
  menu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a"))
      setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      setOpen(false);
      menuButton.focus();
    }
  });
}

// -- Waiting list -------------------------------------------------------------

for (const form of document.querySelectorAll<HTMLFormElement>(
  "form[data-form='waitlist']",
)) {
  wireForm(form);
}
