// The two forms of the site: the waiting list (POST /api/waitlist) and the
// vote on the next tools (POST and GET /api/votes).
//
// Both forms work in two ways. The page's script sends JSON and reads a JSON
// answer. Without JavaScript the browser posts the form itself, and is sent
// to the "thank you" page.
//
// Nobody is asked to confirm their address, so a vote is an indication of
// interest, not a verified ballot: anyone who knows an address can replace
// its three votes.

import { IDEA_IDS, MAX_VOTES, type Locale } from "../src/data/tools";
import { ROUTES } from "../src/i18n/routes";
import type { Store } from "./store";

export interface ApiContext {
  /** Missing where no database is bound: pull request Previews. */
  store: Store | undefined;
  /** False on Previews: they accept the forms and store nothing. */
  production: boolean;
  /** Answers false when this visitor has sent too many forms. */
  allow: () => Promise<boolean>;
  /** Runs after the answer is sent. */
  waitUntil: (work: Promise<unknown>) => void;
}

export type ApiError =
  | "invalid_email"
  | "invalid_tools"
  | "too_large"
  | "rate_limited"
  | "unavailable";

/** The largest form accepted, in characters. A full ballot is under 300. */
const MAX_BODY = 2048;

/** Seconds the vote counts are reused before the database is read again. */
const COUNTS_TTL_SECONDS = 60;

const PLAIN_ERRORS: Record<Locale, Record<ApiError, string>> = {
  fr: {
    invalid_email:
      "Cette adresse e-mail ne semble pas valide. Revenez à la page précédente pour la corriger.",
    invalid_tools: `Choisissez entre une et ${MAX_VOTES} idées. Revenez à la page précédente pour corriger.`,
    too_large: "Ce formulaire est trop long.",
    rate_limited: "Trop d’envois d’un coup. Réessayez dans une minute.",
    unavailable:
      "L’enregistrement ne répond pas pour le moment. Réessayez un peu plus tard.",
  },
  en: {
    invalid_email:
      "This email address does not look valid. Go back to the previous page to fix it.",
    invalid_tools: `Pick between one and ${MAX_VOTES} ideas. Go back to the previous page to fix it.`,
    too_large: "This form is too long.",
    rate_limited: "Too many submissions at once. Try again in a minute.",
    unavailable: "Saving is not answering right now. Try again a little later.",
  },
};

const STATUS: Record<ApiError, number> = {
  invalid_email: 400,
  invalid_tools: 400,
  too_large: 413,
  rate_limited: 429,
  unavailable: 503,
};

interface Submission {
  email: string;
  locale: Locale;
  tools: string[];
  /** A field people never see: only a robot fills it. */
  trap: string;
  /** True when the page's script sent the form and expects JSON back. */
  json: boolean;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

async function readSubmission(request: Request): Promise<Submission | null> {
  // Refused on its announced size, before anything is read.
  const announced = Number(request.headers.get("Content-Length") ?? 0);
  if (announced > MAX_BODY * 4) return null;
  const body = await request.text();
  if (body.length > MAX_BODY) return null;

  const json = (request.headers.get("Content-Type") ?? "").includes(
    "application/json",
  );
  let email: unknown;
  let locale: unknown;
  let tools: unknown[];
  let trap: unknown;
  if (json) {
    let data: Record<string, unknown> = {};
    try {
      const parsed: unknown = JSON.parse(body);
      if (parsed && typeof parsed === "object") {
        data = parsed as Record<string, unknown>;
      }
    } catch {
      // Left empty: the missing address is reported below.
    }
    email = data.email;
    locale = data.locale;
    tools = Array.isArray(data.tools) ? data.tools : [];
    trap = data.website;
  } else {
    const form = new URLSearchParams(body);
    email = form.get("email");
    locale = form.get("locale");
    tools = form.getAll("tool");
    trap = form.get("website");
  }

  return {
    email: asString(email).trim().toLowerCase(),
    locale: locale === "en" ? "en" : "fr",
    tools: tools.map(asString),
    trap: asString(trap),
    json,
  };
}

/** A deliberately loose check: one @, a dot after it, no space. */
export function isEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** One to three different ideas, all of them known. */
export function isBallot(tools: string[]): boolean {
  return (
    tools.length >= 1 &&
    tools.length <= MAX_VOTES &&
    new Set(tools).size === tools.length &&
    tools.every((tool) => IDEA_IDS.has(tool))
  );
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function failure(error: ApiError, submission: Submission | null): Response {
  if (!submission || submission.json) {
    return jsonResponse({ ok: false, error }, STATUS[error]);
  }
  return new Response(PLAIN_ERRORS[submission.locale][error], {
    status: STATUS[error],
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function success(
  submission: Submission,
  stored: boolean,
  request: Request,
): Response {
  if (submission.json) return jsonResponse({ ok: true, stored });
  return new Response(null, {
    status: 303,
    headers: {
      // Where the browser lands after a form posted without JavaScript.
      Location: new URL(ROUTES[submission.locale].thanks, request.url).href,
      "Cache-Control": "no-store",
    },
  });
}

async function submit(
  request: Request,
  context: ApiContext,
  withVotes: boolean,
): Promise<Response> {
  const submission = await readSubmission(request);
  if (!submission) return failure("too_large", null);
  if (!(await context.allow())) return failure("rate_limited", submission);

  // A robot filled the hidden field: it is told all went well, and nothing
  // is kept.
  if (submission.trap !== "") return success(submission, false, request);

  if (!isEmail(submission.email)) return failure("invalid_email", submission);
  if (withVotes && !isBallot(submission.tools)) {
    return failure("invalid_tools", submission);
  }

  if (!context.store) {
    return context.production
      ? failure("unavailable", submission)
      : success(submission, false, request);
  }

  try {
    const id = await context.store.saveSubscriber(
      submission.email,
      submission.locale,
    );
    if (withVotes) {
      await context.store.replaceVotes(id, submission.tools);
      // So that the voter sees their own votes in the counts right away.
      // Only this data centre forgets: the others catch up within a minute.
      context.waitUntil(caches.default.delete(countsKey(request)));
    }
  } catch (error) {
    // The cause, never the address.
    console.error("The form could not be saved:", String(error));
    return failure("unavailable", submission);
  }
  return success(submission, true, request);
}

/** The cache entry of the vote counts, one per host. */
function countsKey(request: Request): Request {
  return new Request(new URL("/api/votes", request.url).href);
}

async function voteCounts(
  request: Request,
  context: ApiContext,
): Promise<Response> {
  if (!context.store) return jsonResponse({ ok: true, counts: {} });

  // One reading a minute for everyone, however many visitors open the page.
  const cacheKey = countsKey(request);
  const cached = await caches.default.match(cacheKey);
  if (cached) return cached;

  let counts: Record<string, number>;
  try {
    const all = await context.store.countVotes();
    counts = Object.fromEntries(
      Object.entries(all).filter(([tool]) => IDEA_IDS.has(tool)),
    );
  } catch (error) {
    console.error("The votes could not be counted:", String(error));
    return jsonResponse({ ok: false, error: "unavailable" }, 503);
  }

  const response = new Response(JSON.stringify({ ok: true, counts }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": `public, max-age=${COUNTS_TTL_SECONDS}`,
    },
  });
  context.waitUntil(caches.default.put(cacheKey, response.clone()));
  return response;
}

function methodNotAllowed(allow: string): Response {
  return new Response("Method Not Allowed", {
    status: 405,
    headers: { Allow: allow },
  });
}

/** Answers a request whose path starts with /api/. */
export async function handleApi(
  request: Request,
  pathname: string,
  context: ApiContext,
): Promise<Response> {
  if (pathname === "/api/waitlist") {
    if (request.method !== "POST") return methodNotAllowed("POST");
    return submit(request, context, false);
  }
  if (pathname === "/api/votes") {
    if (request.method === "POST") return submit(request, context, true);
    if (request.method === "GET" || request.method === "HEAD") {
      return voteCounts(request, context);
    }
    return methodNotAllowed("GET, HEAD, POST");
  }
  return jsonResponse({ ok: false, error: "not_found" }, 404);
}
