# site

The public website of Lévrier, at [levrier.tech](https://levrier.tech), in
French and English.

A static Astro site with hand-written CSS, served by a Cloudflare Worker that
adds the security headers and stores the waiting list and the votes in a D1
database. It loads nothing from a third party. See [AGENTS.md](AGENTS.md) for
the layout, the content and design rules, and deployment.

```bash
pnpm install
pnpm dev                      # http://localhost:4321
pnpm build && pnpm preview    # the built site, through the Worker
```

## Licence

[AGPL-3.0-or-later](LICENSE).
