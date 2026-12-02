// The vote of the tools page: counts the ticked ideas, stops at three, shows
// how many votes each idea has, and sends the ballot.
import { wireForm } from "./forms";

const form = document.querySelector<HTMLFormElement>("form[data-form='votes']");

if (form) {
  const max = Number(form.dataset.max ?? 3);
  const boxes = [
    ...form.querySelectorAll<HTMLInputElement>("input[name=tool]"),
  ];
  const counter = form.querySelector<HTMLElement>("[data-counter]");
  const full = form.querySelector<HTMLElement>("[data-full]");
  const status = form.querySelector<HTMLElement>("[data-status]");

  const refresh = () => {
    const used = boxes.filter((box) => box.checked).length;
    if (counter) {
      counter.textContent = (form.dataset.counterText ?? "")
        .replace("{n}", String(used))
        .replace("{max}", String(max));
    }
    // With every vote cast, the other ideas wait until one is taken back.
    for (const box of boxes) box.disabled = used >= max && !box.checked;
    if (full) full.hidden = used < max;
  };

  form.addEventListener("change", (event) => {
    refresh();
    // A remark about the ballot no longer holds once the ballot changes.
    if (
      status?.dataset.state === "error" &&
      event.target instanceof HTMLInputElement
    ) {
      status.hidden = true;
    }
  });
  refresh();

  wireForm(form, {
    check: (data) =>
      data.getAll("tool").length === 0 ? (form.dataset.empty ?? "") : null,
  });

  // The counts are a bonus: if they do not come, the list stays as it is.
  const plural = new Intl.PluralRules(document.documentElement.lang);
  fetch("/api/votes")
    .then(
      (response) =>
        response.json() as Promise<{ counts?: Record<string, number> }>,
    )
    .then(({ counts = {} }) => {
      for (const [tool, n] of Object.entries(counts)) {
        const slot = form.querySelector<HTMLElement>(
          `[data-count="${CSS.escape(tool)}"]`,
        );
        if (!slot || n < 1) continue;
        const text =
          plural.select(n) === "one"
            ? form.dataset.votesOne
            : form.dataset.votesOther;
        slot.textContent = (text ?? "").replace("{n}", String(n));
        slot.hidden = false;
      }
    })
    .catch(() => {});
}
