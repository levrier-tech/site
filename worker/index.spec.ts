import { describe, expect, it } from "vitest";
import worker, { type Env } from "./index";
import { CONTENT_SECURITY_POLICY } from "./headers";

const page = () =>
  new Response("<!doctype html>", {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });

function env(): Env {
  return {
    ASSETS: { fetch: () => Promise.resolve(page()) } as unknown as Fetcher,
  };
}

const ctx = {
  waitUntil: () => {},
  passThroughOnException: () => {},
} as unknown as ExecutionContext;

describe("the Worker", () => {
  it("serves the pages with the security headers", async () => {
    const response = await worker.fetch(
      new Request("https://levrier.tech/"),
      env(),
      ctx,
    );
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Security-Policy")).toBe(
      CONTENT_SECURITY_POLICY,
    );
    expect(response.headers.get("X-Frame-Options")).toBe("DENY");
    expect(response.headers.get("Strict-Transport-Security")).toContain(
      "max-age=",
    );
    expect(response.headers.get("X-Robots-Tag")).toBeNull();
  });

  it("allows no inline script and no inline style", () => {
    expect(CONTENT_SECURITY_POLICY).toContain("script-src 'self'");
    expect(CONTENT_SECURITY_POLICY).toContain("style-src 'self'");
    expect(CONTENT_SECURITY_POLICY).not.toContain("unsafe");
  });

  it("redirects www to the apex, path and query kept", async () => {
    const response = await worker.fetch(
      new Request("https://www.levrier.tech/en/pricing/?a=1"),
      env(),
      ctx,
    );
    expect(response.status).toBe(301);
    expect(response.headers.get("Location")).toBe(
      "https://levrier.tech/en/pricing/?a=1",
    );
  });

  it("keeps Previews out of search results", async () => {
    const response = await worker.fetch(
      new Request("https://pr-12.preview.levrier.tech/"),
      env(),
      ctx,
    );
    expect(response.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
  });

  it("caches hashed files for a year", async () => {
    const response = await worker.fetch(
      new Request("https://levrier.tech/_astro/site.abc123.css"),
      env(),
      ctx,
    );
    expect(response.headers.get("Cache-Control")).toBe(
      "public, max-age=31536000, immutable",
    );
  });

  it("answers the forms of a Preview without a database", async () => {
    const response = await worker.fetch(
      new Request("https://pr-12.preview.levrier.tech/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "ada@example.org" }),
      }),
      env(),
      ctx,
    );
    expect(await response.json()).toEqual({ ok: true, stored: false });
    expect(response.headers.get("Content-Security-Policy")).toBe(
      CONTENT_SECURITY_POLICY,
    );
  });
});
