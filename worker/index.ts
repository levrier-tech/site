import { handleApi } from "./api";
import { withSecurityHeaders } from "./headers";
import { d1Store } from "./store";

// The entry module exports the handler and nothing else: workerd refuses any
// other value among a Worker's exports.
export interface Env {
  ASSETS: Fetcher;
  /** The waiting list and the votes. Not bound on pull request Previews. */
  DB?: D1Database;
  /** Limits how many forms one address may send. Not bound on Previews. */
  SUBMISSIONS?: RateLimit;
}

/** The production host. Every other host serving this Worker is a Preview. */
const PRODUCTION_HOST = "levrier.tech";

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);

    // One canonical host.
    if (url.hostname === `www.${PRODUCTION_HOST}`) {
      url.hostname = PRODUCTION_HOST;
      return withSecurityHeaders(
        new Response(null, { status: 301, headers: { Location: url.href } }),
        url.pathname,
      );
    }

    const production = url.hostname === PRODUCTION_HOST;
    const response = withSecurityHeaders(
      url.pathname.startsWith("/api/")
        ? await handleApi(request, url.pathname, {
            store: env.DB ? d1Store(env.DB) : undefined,
            production,
            allow: async () => {
              if (!env.SUBMISSIONS) return true;
              const key = request.headers.get("CF-Connecting-IP") ?? "unknown";
              return (await env.SUBMISSIONS.limit({ key })).success;
            },
            waitUntil: (work) => ctx.waitUntil(work),
          })
        : await env.ASSETS.fetch(request),
      url.pathname,
    );

    // Pull request Previews (<name>.preview.levrier.tech) are public: keep
    // them out of search results. Cloudflare only does this for workers.dev
    // Previews.
    if (!production) {
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return response;
  },
};
