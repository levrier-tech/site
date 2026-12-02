// Sends a form of the site to its /api/ address without leaving the page,
// and shows the answer where the form is. Without this script the form still
// works: the browser posts it and lands on the "thank you" page.

interface Answer {
  ok: boolean;
  stored?: boolean;
  error?: string;
}

interface Options {
  /** Returns the sentence to show instead of sending, or null to go on. */
  check?: (data: FormData) => string | null;
}

function show(
  status: HTMLElement,
  state: "ok" | "error" | "busy",
  text: string,
) {
  status.hidden = false;
  status.dataset.state = state;
  status.textContent = text;
}

export function wireForm(form: HTMLFormElement, options: Options = {}): void {
  const status = form.querySelector<HTMLElement>("[data-status]");
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
  if (!status || !button) return;

  const errors = JSON.parse(form.dataset.errors ?? "{}") as Record<
    string,
    string
  >;
  const fallback = errors.unavailable ?? "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);

    const refusal = options.check?.(data);
    if (refusal) {
      show(status, "error", refusal);
      return;
    }

    button.disabled = true;
    show(status, "busy", form.dataset.sending ?? "");

    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.get("email"),
        locale: data.get("locale"),
        website: data.get("website"),
        tools: data.getAll("tool"),
      }),
    })
      .then((response) => response.json() as Promise<Answer>)
      .then((answer) => {
        if (!answer.ok) {
          show(status, "error", errors[answer.error ?? ""] ?? fallback);
          button.disabled = false;
          return;
        }
        // A pull request Preview has no database: say so rather than thank.
        const text =
          answer.stored === false ? form.dataset.preview : form.dataset.success;
        show(status, "ok", text ?? "");
        form.dataset.sent = "";
      })
      .catch(() => {
        show(status, "error", errors.network ?? fallback);
        button.disabled = false;
      });
  });
}
