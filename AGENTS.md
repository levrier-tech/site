# AGENTS.md — Lévrier Tech `site`

This repository is the **public website** of Lévrier, at
[levrier.tech](https://levrier.tech). It inherits the
[canonical organization rules](https://github.com/levrier-tech/kennel/blob/main/AGENTS.md);
only what is specific to this repository is written here.

## Language

Code, comments, commits, issues and pull requests are in **English**. The pages
themselves are written in French first, then English: see _Content_ below.

## What the site is for

Lévrier is not open yet. Until it is, the site does three things: say what
Lévrier is in words anyone understands, collect the e-mail addresses of people
who want to be told when it opens, and let them vote on the tools to build next.

It must stay **beautiful, clean and clear**, with little on each page. Details
(how to connect an app, what is encrypted, how to install it) belong to the
guides, not to these pages: see _Guides_ below.

**Nothing may read as a fact when it is not one yet.** Do not add a date, a
hosting location, a payment term, an installation command or a link to a
repository until it exists and its owner has confirmed it. A sentence that
cannot be confirmed is left out, never replaced by a placeholder.

## Stack

- **Astro**, built as a fully static site: no server rendering, no client
  framework. A page ships the little JavaScript it needs (`src/scripts/`) and
  works without it, forms included.
- **Hand-written CSS.** The colours are tokens in `src/styles/tokens.css`,
  the shared parts are in `src/styles/global.css`, the rest sits in each
  component.
- **Nothing from a third party at run time.** The fonts (Space Grotesk, IBM
  Plex Sans, IBM Plex Mono, via Fontsource) are built into `dist/`. No
  analytics, no cookie, no CDN.
- **A Cloudflare Worker** (`worker/`) serves `dist/`, adds the security
  headers, and answers the two forms. They are stored in a **D1** database.

### Layout

| Path                        | Content                                                                         |
| --------------------------- | ------------------------------------------------------------------------------- |
| `src/i18n/routes.ts`        | The address of every page in every language                                     |
| `src/i18n/fr.ts`, `en.ts`   | Every sentence of the site; `en.ts` follows `fr.ts` key for key                 |
| `src/data/tools.ts`         | The two tools that open with the service, and the 50 ideas put to the vote      |
| `src/data/logo.ts`          | The mark, as two paths                                                          |
| `src/pages/[...path].astro` | One route per entry of `routes.ts` and per guide; each renders a view           |
| `src/views/`                | The content of each page: home, how it works, tools, pricing, self-hosting      |
| `src/content/guides/`       | The guides, in Markdown: one file per guide and per language                    |
| `src/lib/markdown.ts`       | What the Markdown of a guide gets on top: French spaces, framed code blocks     |
| `src/components/`           | Header, footer, waiting-list band, the circles drawing (`Orbit`), icons, logo   |
| `src/styles/tokens.css`     | The light theme, the dark theme and the night-blue band                         |
| `src/scripts/`              | Theme switch, menu, forms (`site.ts`), the vote (`votes.ts`), copy (`guide.ts`) |
| `public/theme.js`           | Applies the chosen theme before the page is drawn                               |
| `worker/`                   | Security headers, `www` redirect, `/api/waitlist`, `/api/votes`                 |
| `migrations/`               | The schema of the D1 database                                                   |
| `scripts/check-dist.mjs`    | Fails the build if a page needs an inline script or style                       |
| `scripts/og/og.html`        | Source of `public/og.png`                                                       |

### Content

- Written for the **general public**: no jargon, no acronym. Say "tool", not
  "module"; "your lives" (personal, work, community) before "identities".
- One price is shown, **€1 a month**. Never write "all the tools": heavier
  ones may cost more later.
- French is the source. A change to `fr.ts` comes with the same change to
  `en.ts`; TypeScript refuses a missing key, not a stale sentence.
- French punctuation spaces are added at build time (`src/lib/typography.ts`):
  type plain spaces in `fr.ts`.
- To add a language: add it to `Locale` (`src/data/tools.ts`), to `LOCALES` and
  `ROUTES` (`src/i18n/routes.ts`), write its dictionary, register it in
  `src/i18n/index.ts`, and translate `src/data/tools.ts`. The type checker
  lists what is missing.

### Guides

The guides (`/guides/`) are the technical side of the site, for people who are
comfortable with a terminal. Technical words are welcome there; the rule that
nothing reads as a fact before it is one applies in full.

- **Write for the reader, not for whoever built it.** A guide says what the
  reader needs and what they can do. It does not record what was ruled out
  along the way (a reader never wondered whether they would have to compile
  anything), nor the project's own order of work.
- One Markdown file per guide and per language:
  `src/content/guides/fr/install.md` and `en/install.md` are the same guide.
  The file name pairs the translations (a test refuses a guide written in one
  language only); `address` in the front matter is how the page's address ends,
  in its own language.
- `section` in the front matter says where the side menu lists the guide. The
  sections are in `src/data/guides.ts`, their names in the dictionaries
  (`guides.sections`); a section shows up once a guide belongs to it.
- **A guide documents what exists.** Every command in it has been run as
  written, on a blank machine, before it is published; the guide says on which
  systems and when. What is planned is labelled as planned, in its own section.
- **Requirements are stated, not scripted.** Say what the hardware must have,
  what the machine must support and which software must be installed, each
  with a link to its official page. No package-manager command: how to install
  something is the reader's choice, and differs on every system.
- Nothing is compiled on the reader's machine: a guide never asks for a build
  toolchain.
- `stage: preview` while a guide does not go all the way yet, and its first
  paragraph says where it stops. `updated` is the day it was last checked
  against what it describes, not the day of a typo fix.
- Code blocks name their language: `sh` for what the reader types (one command
  per line, no prompt, so that it can be copied), `text` for what the reader
  sees. Code is not coloured: the highlighter writes style attributes, which
  the security headers refuse.
- Rendered Markdown is cached in `.astro/`: after changing
  `src/lib/markdown.ts`, delete that folder before building.

### Design

- Three colours: night blue, fawn, cyan. Square corners, thin rules, small
  monospace labels: the look of a technical drawing.
- The light and dark themes are tuned separately. **Text is AAA** (7:1) on
  every background, frames and drawing colours reach 3:1:
  `src/styles/tokens.spec.ts` checks every pair, so a colour change that breaks
  contrast fails the tests.
- The dark theme is written twice in `tokens.css` (system preference, explicit
  choice); the same test checks the two copies are identical.
- The circles (`Orbit.astro`) are the idea of the product: you at the centre,
  one circle per life, none touching another, one account around them all.
- Interactive targets are at least 44 px; motion stops under
  `prefers-reduced-motion`.

### Security headers

The Worker sends `script-src 'self'; style-src 'self'`: **no inline script, no
inline `<style>`, no `style=""` attribute** in any page. `pnpm build` fails
otherwise. Position things with classes; load scripts as files.

## The forms

`POST /api/waitlist` and `POST /api/votes` (`worker/api.ts`) accept JSON from
the page's script, and a plain form post from a browser without JavaScript.

- Addresses are not verified: there is no confirmation e-mail yet. A vote is an
  indication of interest, and anyone who knows an address can replace its
  ballot. Do not present the counts as more than that.
- An idea's `id` is stored with every vote: never rename or reuse one.
- Pull request Previews have no database: they accept the forms and store
  nothing, and say so.
- Never log an e-mail address.

## Commands

```bash
pnpm install
pnpm dev                      # the pages alone, http://localhost:4321
pnpm build && pnpm preview    # the built site through the Worker, http://localhost:8787
pnpm typecheck && pnpm lint && pnpm test && pnpm fmt.check
```

The forms need the local database once:
`pnpm exec wrangler d1 migrations apply DB --local`.

## Deployment

- **Production**: `.github/workflows/deploy.yml` builds and runs
  `wrangler deploy` when `main` changes, then applies the database migrations.
  The database is found by name (`levrier-site`) and created on the first
  deploy.
- **Pull requests**: `.github/workflows/preview.yml` publishes each one as a
  Worker Preview at `https://pr-<number>.preview.levrier.tech`, comments the
  address on the pull request, and deletes the Preview when it is closed.
- Both need the repository secrets `CLOUDFLARE_API_TOKEN` and
  `CLOUDFLARE_ACCOUNT_ID`. The token needs to edit Workers scripts and D1.
- On Cloudflare, once: attach `levrier.tech` and `www.levrier.tech` to the
  Worker `levrier-site` as custom domains, and `preview.levrier.tech` for
  Previews only. Never enable Previews on the apex: its wildcard would catch
  every other subdomain of the zone.

## Commits

Conventional Commits with gitmoji, as in the organization rules. Scopes are
listed in `scopes.json`: `site`, `worker`, `i18n`, `ci`, `deps`, `ai`, `docs`.
