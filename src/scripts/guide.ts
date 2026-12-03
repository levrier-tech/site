// A guide's code blocks get a "Copy" button. Without JavaScript, or without
// access to the clipboard, the blocks are simply selected by hand.

for (const prose of document.querySelectorAll<HTMLElement>(".prose")) {
  const { copy, copied } = prose.dataset;
  if (!copy || !copied || !navigator.clipboard) continue;

  for (const bar of prose.querySelectorAll(".code__bar")) {
    const code = bar.parentElement?.querySelector("pre");
    if (!code) continue;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "code__copy";
    button.textContent = copy;
    // What a screen reader hears when the name of the button changes.
    button.setAttribute("aria-live", "polite");

    let reset: number | undefined;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent.trimEnd());
      } catch {
        // The browser refused: the text can still be selected.
        return;
      }
      button.textContent = copied;
      button.toggleAttribute("data-done", true);
      clearTimeout(reset);
      reset = window.setTimeout(() => {
        button.textContent = copy;
        button.toggleAttribute("data-done", false);
      }, 2000);
    });

    bar.append(button);
  }
}
