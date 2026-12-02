import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleApi, isBallot, isEmail, type ApiContext } from "./api";
import type { Store } from "./store";

/** A store that remembers what it was asked. */
function memoryStore() {
  const subscribers = new Map<string, { id: number; locale: string }>();
  const ballots = new Map<number, string[]>();
  const store: Store = {
    saveSubscriber(email, locale) {
      const known = subscribers.get(email);
      const id = known?.id ?? subscribers.size + 1;
      subscribers.set(email, { id, locale });
      return Promise.resolve(id);
    },
    replaceVotes(id, tools) {
      ballots.set(id, tools);
      return Promise.resolve();
    },
    countVotes() {
      const counts: Record<string, number> = {};
      for (const tools of ballots.values()) {
        for (const tool of tools) counts[tool] = (counts[tool] ?? 0) + 1;
      }
      return Promise.resolve(counts);
    },
  };
  return { store, subscribers, ballots };
}

function context(overrides: Partial<ApiContext> = {}): ApiContext {
  return {
    store: undefined,
    production: true,
    allow: () => Promise.resolve(true),
    waitUntil: () => {},
    ...overrides,
  };
}

function postJson(path: string, body: unknown): Request {
  return new Request(`https://levrier.tech${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function postForm(path: string, body: string): Request {
  return new Request(`https://levrier.tech${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
}

beforeEach(() => {
  // Node has no `caches.default`: nothing is ever in this one.
  vi.stubGlobal("caches", {
    default: {
      match: () => Promise.resolve(undefined),
      put: () => Promise.resolve(),
      delete: () => Promise.resolve(true),
    },
  });
});

describe("isEmail", () => {
  it.each(["ada@example.org", "a.b+c@sub.example.co"])(
    "accepts %s",
    (value) => {
      expect(isEmail(value)).toBe(true);
    },
  );
  it.each([
    "",
    "ada",
    "ada@",
    "ada@example",
    "a da@example.org",
    "@example.org",
  ])("refuses %j", (value) => {
    expect(isEmail(value)).toBe(false);
  });
  it("refuses an address longer than a mailbox can be", () => {
    expect(isEmail(`${"a".repeat(250)}@example.org`)).toBe(false);
  });
});

describe("isBallot", () => {
  it("accepts one to three known ideas", () => {
    expect(isBallot(["notes"])).toBe(true);
    expect(isBallot(["notes", "photos", "music"])).toBe(true);
  });
  it("refuses none, too many, twice the same, or an unknown idea", () => {
    expect(isBallot([])).toBe(false);
    expect(isBallot(["notes", "photos", "music", "calendar"])).toBe(false);
    expect(isBallot(["notes", "notes"])).toBe(false);
    expect(isBallot(["teleportation"])).toBe(false);
  });
});

describe("POST /api/waitlist", () => {
  it("saves the address, trimmed and in lower case", async () => {
    const memory = memoryStore();
    const response = await handleApi(
      postJson("/api/waitlist", { email: "  Ada@Example.org ", locale: "en" }),
      "/api/waitlist",
      context({ store: memory.store }),
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, stored: true });
    expect(memory.subscribers.get("ada@example.org")?.locale).toBe("en");
  });

  it("refuses what is not an address", async () => {
    const memory = memoryStore();
    const response = await handleApi(
      postJson("/api/waitlist", { email: "ada" }),
      "/api/waitlist",
      context({ store: memory.store }),
    );
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      ok: false,
      error: "invalid_email",
    });
    expect(memory.subscribers.size).toBe(0);
  });

  it("tells a robot all went well, and keeps nothing", async () => {
    const memory = memoryStore();
    const response = await handleApi(
      postJson("/api/waitlist", {
        email: "bot@example.org",
        website: "https://spam.example",
      }),
      "/api/waitlist",
      context({ store: memory.store }),
    );
    expect(await response.json()).toEqual({ ok: true, stored: false });
    expect(memory.subscribers.size).toBe(0);
  });

  it("sends a browser without JavaScript to the thank-you page", async () => {
    const memory = memoryStore();
    const response = await handleApi(
      postForm("/api/waitlist", "email=ada%40example.org&locale=en"),
      "/api/waitlist",
      context({ store: memory.store }),
    );
    expect(response.status).toBe(303);
    expect(response.headers.get("Location")).toBe(
      "https://levrier.tech/en/thanks/",
    );
    expect(memory.subscribers.has("ada@example.org")).toBe(true);
  });

  it("answers that browser in its language when the address is wrong", async () => {
    const response = await handleApi(
      postForm("/api/waitlist", "email=ada&locale=fr"),
      "/api/waitlist",
      context({ store: memoryStore().store }),
    );
    expect(response.status).toBe(400);
    expect(await response.text()).toContain("adresse e-mail");
  });

  it("stops a visitor who sends too many forms", async () => {
    const memory = memoryStore();
    const response = await handleApi(
      postJson("/api/waitlist", { email: "ada@example.org" }),
      "/api/waitlist",
      context({ store: memory.store, allow: () => Promise.resolve(false) }),
    );
    expect(response.status).toBe(429);
    expect(memory.subscribers.size).toBe(0);
  });

  it("refuses a form that is too long", async () => {
    const response = await handleApi(
      postJson("/api/waitlist", { email: `${"a".repeat(3000)}@example.org` }),
      "/api/waitlist",
      context({ store: memoryStore().store }),
    );
    expect(response.status).toBe(413);
  });

  it("says so when production has no database", async () => {
    const response = await handleApi(
      postJson("/api/waitlist", { email: "ada@example.org" }),
      "/api/waitlist",
      context({ store: undefined, production: true }),
    );
    expect(response.status).toBe(503);
  });

  it("accepts the form on a Preview, and stores nothing", async () => {
    const response = await handleApi(
      postJson("/api/waitlist", { email: "ada@example.org" }),
      "/api/waitlist",
      context({ store: undefined, production: false }),
    );
    expect(await response.json()).toEqual({ ok: true, stored: false });
  });

  it("does not leak the cause when the database fails", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const store: Store = {
      saveSubscriber: () => Promise.reject(new Error("no such table")),
      replaceVotes: () => Promise.resolve(),
      countVotes: () => Promise.resolve({}),
    };
    const response = await handleApi(
      postJson("/api/waitlist", { email: "ada@example.org" }),
      "/api/waitlist",
      context({ store }),
    );
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ ok: false, error: "unavailable" });
    expect(error).toHaveBeenCalledOnce();
    expect(String(error.mock.calls[0])).not.toContain("ada@example.org");
    error.mockRestore();
  });

  it("only answers POST", async () => {
    const response = await handleApi(
      new Request("https://levrier.tech/api/waitlist"),
      "/api/waitlist",
      context(),
    );
    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("POST");
  });
});

describe("/api/votes", () => {
  it("saves a ballot and counts it", async () => {
    const memory = memoryStore();
    const ctx = context({ store: memory.store });
    const vote = await handleApi(
      postJson("/api/votes", {
        email: "ada@example.org",
        tools: ["notes", "photos"],
      }),
      "/api/votes",
      ctx,
    );
    expect(await vote.json()).toEqual({ ok: true, stored: true });

    const counts = await handleApi(
      new Request("https://levrier.tech/api/votes"),
      "/api/votes",
      ctx,
    );
    expect(await counts.json()).toEqual({
      ok: true,
      counts: { notes: 1, photos: 1 },
    });
    expect(counts.headers.get("Cache-Control")).toBe("public, max-age=60");
  });

  it("forgets the cached counts once a ballot is saved", async () => {
    const forgotten: string[] = [];
    vi.stubGlobal("caches", {
      default: {
        delete: (key: Request) => {
          forgotten.push(key.url);
          return Promise.resolve(true);
        },
      },
    });
    const pending: Promise<unknown>[] = [];
    await handleApi(
      postJson("/api/votes", { email: "ada@example.org", tools: ["notes"] }),
      "/api/votes",
      context({
        store: memoryStore().store,
        waitUntil: (work) => pending.push(work),
      }),
    );
    await Promise.all(pending);
    expect(forgotten).toEqual(["https://levrier.tech/api/votes"]);
  });

  it("reads the checkboxes of a form posted without JavaScript", async () => {
    const memory = memoryStore();
    const response = await handleApi(
      postForm(
        "/api/votes",
        "email=ada%40example.org&locale=fr&tool=notes&tool=music",
      ),
      "/api/votes",
      context({ store: memory.store }),
    );
    expect(response.status).toBe(303);
    expect(response.headers.get("Location")).toBe(
      "https://levrier.tech/merci/",
    );
    expect(memory.ballots.get(1)).toEqual(["notes", "music"]);
  });

  it.each([
    ["no idea", []],
    ["four ideas", ["notes", "photos", "music", "calendar"]],
    ["an unknown idea", ["teleportation"]],
  ])("refuses a ballot with %s", async (_label, tools) => {
    const memory = memoryStore();
    const response = await handleApi(
      postJson("/api/votes", { email: "ada@example.org", tools }),
      "/api/votes",
      context({ store: memory.store }),
    );
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      ok: false,
      error: "invalid_tools",
    });
    expect(memory.subscribers.size).toBe(0);
  });

  it("leaves out the votes for an idea that was withdrawn", async () => {
    const store: Store = {
      saveSubscriber: () => Promise.resolve(1),
      replaceVotes: () => Promise.resolve(),
      countVotes: () => Promise.resolve({ notes: 4, "withdrawn-idea": 9 }),
    };
    const response = await handleApi(
      new Request("https://levrier.tech/api/votes"),
      "/api/votes",
      context({ store }),
    );
    expect(await response.json()).toEqual({ ok: true, counts: { notes: 4 } });
  });

  it("has no count to show on a Preview", async () => {
    const response = await handleApi(
      new Request("https://pr-1.preview.levrier.tech/api/votes"),
      "/api/votes",
      context({ store: undefined, production: false }),
    );
    expect(await response.json()).toEqual({ ok: true, counts: {} });
  });
});

describe("any other path under /api/", () => {
  it("is not found", async () => {
    const response = await handleApi(
      new Request("https://levrier.tech/api/nothing"),
      "/api/nothing",
      context(),
    );
    expect(response.status).toBe(404);
  });
});
