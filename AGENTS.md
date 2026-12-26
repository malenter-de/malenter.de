# AGENTS.md — malenter.de

What applies in this repository: the website of Malenter. The house
rules for every repository are in the global agent layer; this file holds
the site's own and every deviation from them. Humans start at
[README.md](README.md).

**Commit default:** execute — atomic commits and their push without asking, deploys included (Kyell, 2026-12-16).

## What this site is

- **Static HTML** from Astro (`output: "static"`), uploaded as `dist/` to
  the webspace. No SSR, no adapter.
- **One script in the browser**, `src/core/ThemeScript.astro`: it sets the
  light or dark theme and answers the button that switches it. No client
  framework, no `client:*` island; an `application/ld+json` block is data.
- **No CSS framework.** Typeface and colours are `src/styles/theme.css`,
  the layout is `src/styles/global.css`; a page adds only what is its own
  in a scoped `<style>`.
- **Nothing is loaded from another origin**: fonts are files in
  `src/assets/fonts/`, there is no map embed and no form service.
  **Why:** every third-party request is a paragraph in the privacy
  statement and a consent question.

## Whose file is it

The site was rendered from `~/code/web/_templates/copier_site_plain` and
takes its releases with `just update-template`.

| Yours: change freely | The template's: change it there, not here |
|---|---|
| `src/styles/` (look and layout), `src/copy/` (text), `src/data/` (facts), `src/i18n/` (languages, addresses), `src/views/`, `src/pages/`, `src/layouts/`, `src/components/`, `src/assets/`, `public/`, `local.just`, this file, `README.md` | `src/core/`, `scripts/`, `docs/development/`, `justfile`, `biome.jsonc`, `start-windows.cmd`, `.github/workflows/`, `tsconfig.json` |

`package.json`, the pnpm files, `astro.config.mjs` and `.gitignore` are
merged on an update. The full table and the rules are in
[docs/development/template-updates.md](docs/development/template-updates.md).

## Where a change goes

| To change | Edit | Reference |
|---|---|---|
| Typeface, a colour, the dark version | `src/styles/theme.css` | [look.md](docs/development/look.md) |
| A sentence | `src/copy/de.ts` and the same key in every other language | [languages.md](docs/development/languages.md) |
| A phone number, an address | `src/data/site.ts`, once for all | |
| An e-mail address the site may show | `src/data/site.ts`, and its approval in `package.json` | [mail-addresses.md](docs/development/mail-addresses.md) |
| A page's structure | its view in `src/views/` | [accessibility.md](docs/development/accessibility.md) |
| A new page | a row in `src/i18n/routes.ts`, a view, one file per language in `src/pages/` | [languages.md](docs/development/languages.md) |
| Title, description, schema.org, `llms.txt` | the page's props, `src/data/schema.ts`, `src/pages/llms.txt.ts` | [findability.md](docs/development/findability.md) |
| A draft to send, two looks side by side | `just draft` | [drafts.md](docs/development/drafts.md) |
| Publishing | `just deploy` | [deploy.md](docs/development/deploy.md) |
| A version at a password-protected address, before it is live | `preview.json`, `just deploy-preview <version>` | [deploy.md](docs/development/deploy.md), "A preview" |
| Getting the site ready to go live | the checklist, line by line | [go-live.md](docs/development/go-live.md) |

`just check` is the gate, and the hook that `just setup` wires runs it
before every commit: format and lint (Biome, `biome.jsonc`; `just fix`
writes what it can), the house rules (`scripts/check-rules.mjs`: English
code, colours and typefaces only in `theme.css`, every declared colour
pair readable, no e-mail address that `package.json` does not approve),
the type check (a text missing in one language fails it),
the build (a page missing from the routes table fails it) and the checks
on what was built (`scripts/check-dist.mjs`: links, headings, `alt`,
nothing from another origin, page weight). A finding names the file or
page and what to do instead. `just check-browser` opens every page in a
browser at three widths in both themes; GitHub runs both on every push.
A second hook checks the commit message
([docs/development/commit.md](docs/development/commit.md)).
The site has no unit tests: what can break is the result, so the checks
read the result.

## Built to be left alone

The site may go years without an update, and whoever touches it next should
find little to repair.

- **Five packages, no more:** `astro`, `sharp` (it resizes the photos),
  `@astrojs/check`, `typescript` and `@biomejs/biome` (the gate). A sixth
  needs a reason that outweighs one more thing to break.
- **pnpm is the only tool the machine provides.** It downloads the Node
  pinned in `devEngines.runtime` and the packages in `pnpm-lock.yaml`, on
  Linux, macOS and Windows alike. The commands are the `package.json`
  scripts; the `justfile` only wraps them. Windows is checked by hand:
  `just check-windows`, before the site is handed over.
- **Not updating is safe.** What runs on the webspace is `dist/`: plain
  files, nothing a security fix could apply to. Update the toolchain when
  the build no longer installs, not on a schedule.
- **The way out:** `dist/` is a complete hand-editable site.

## Language

Repository content — code, identifiers, comments, docs, commit messages —
is English. The website's text is content: German and English in
`src/copy/`, and in the page files of the long texts, each of which names
its language in its first comment. The gate refuses German elsewhere.

## The platform: one application per subdomain

This repository is the landing page at `malenter.de` and nothing else.
Everything behind it lives in `~/code/apps/malenter_platform`
(github.com/malenter-de/malenter_platform), a monorepo from `copier_repo`: the project's vision, roadmap, architecture
and ideas, the data platform, and one package per application (the
budget, the council meetings, the calendar, elections, environment).
Each application runs under a subdomain of its own: a static one, as
`haushalt.malenter.de`, on the webspace at All-Inkl, one with a server on
sapling at Hetzner (zone in `~/code/infra/hetzner_cloud`). An idea for a new part goes there, not
here. **Why:** this site's template owns the root of its repository and
deploys to All-Inkl, so it cannot share a repository with the platform
(the platform's `ARCHITECTURE.md`, "Repository layout").

- **An application that processes personal data has a privacy statement
  of its own**, served on its subdomain and covering what it collects,
  why, on which legal basis and for how long. The landing page's
  statement covers `malenter.de` and the static applications that process
  nothing more than it does, today `haushalt.malenter.de`; what such an
  application stores in the browser is named there (its `localStorage`
  keys), and changes there first.
  **Why:** each application collects something different (a vote, a
  signature, a subscription), and one shared statement would have to
  change with every application and still describe none exactly
  (Kyell, 2026-12-16).
- The legal notice and the accessibility statement are shared: `/impressum/`
  and `/barrierefreiheit/` (English `/en/legal-notice/`,
  `/en/accessibility/`) cover every static application, and each links to
  them. **These four addresses and the two of the privacy statement never
  change**: other sites point at them.
- **"Nicht kommerziell", never "gemeinnützig"** ("non-commercial", not
  "non-profit"). **Why:** "gemeinnützig" is a status the tax office grants to
  a body; a private project that claims it misleads (2026-12-22).

## The look, and what it must not become

An open-information site for Malente and its villages, by residents for
residents: calm, factual, modern, for people of every age who want to know
what the municipality decides. It must not look like an official page of
the municipality, a party, a tourist office or a start-up.

- **Colours: `arbo_site_kit`, area `arbosphere`, for now** (Kyell,
  2026-12-16). They are a placeholder that is easy to change: every colour
  is a token in `src/styles/theme.css`. The interactive parts planned for
  subdomains (the budget first) may use `arbo_design` too, which brings a
  chart theme, so one look can carry both.
- **A one-page landing page** that says what is coming: no gallery, one to
  three photos of the region. The originals are in
  `~/data/480_Webdev/malenter.de/fotos_original/`; `src/assets/` holds
  only the web copies made with `phototools resize`.
- **Gendered German by writing both forms out** (Kyell, 2026-12-16):
  "Bürgerinnen und Bürger", "Malenterinnen und Malenter"; a neutral word
  where one reads naturally ("alle, die", "die Menschen im Ort"). No
  asterisk, colon or generic masculine. Legal terms keep their legal form
  (Bürgerentscheid).
- **Independent and non-partisan in tone**: the page names no party and
  blames no one. A project that takes sides loses the trust it lives on.
  Nothing on it may read as criticism of the administration or the
  council, as advocacy for a political demand or as stirring opinion: it
  says what the municipality already publishes, and adds to it (Kyell,
  2026-12-18). A mistake in a figure is the project's, never the source's.

## Launched

**Launched on 2026-12-18 (Kyell):** every page may be indexed, by search
engines and AI agents alike; `robots.txt` is the core's, and nothing sends
`noindex` or `X-Robots-Tag`. The open budget at `haushalt.malenter.de` is
the first application and went public the same day; `wahlen.malenter.de`
followed on 2026-12-26 (Kyell); `kalender.malenter.de` is announced and not
online yet. All are prototypes: the landing page links them first, says their figures and dates
may be wrong, and asks for corrections (mail, or an issue in
`malenter_platform`). Every other part is labelled an idea on the roadmap
until it is online. The legal notice, the privacy and the accessibility
statement cover the three portals too, as long as each is a static site that
processes nothing more than this one.

The portals link to their card here (`/#haushalt`, `/#wahlen`, `/#kalender`,
in English `/en/#budget`, `/en/#elections`, `/en/#calendar`), so these ids in
`src/copy/` stay as they are.

The landing page presents the three portals and the ideas behind them. The legal notice is a block in
the footer (`src/layouts/Layout.astro`, facts in `src/data/site.ts`), by
Kyell's decision (2026-12-16), and a page with the same facts since
2026-12-22, so that the open budget has an address to link to. The project is free and open source: the
repository is public on GitHub, contributions come through it, the code
is MIT (`LICENSE`), as across the whole project, texts and data are
CC BY 4.0 (`LICENSE-CC-BY-4.0`), and the photos are Kyell's, under
neither (Kyell, 2026-12-16; AGPL until MIT was chosen for every
repository the same day).

- **Contact:** `malenter@kyelljensen.de`, a forward at All-Inkl to Kyell's
  own address (`~/code/infra/all_inkl`, `mailforwards.yml`), so
  `malenter.de` needs no mailbox and keeps its zone at Hetzner.
- **Privacy statement:** `src/pages/datenschutz.astro`, with its English
  version. It names All-Inkl (hosting, logs, mail), Hetzner (DNS), the
  stored theme choice and the links to GitHub. Anything that later
  collects data on this landing page (a form, a map, an embed, an
  analytics tool) changes it in the same commit; an application on a
  subdomain brings its own (see "The platform").
- **Deploy:** the KAS host `malenter.de` and the FTP user
  `deploy-malenter` (login `f0197d9e`); the three `FTP_*` secrets are set
  in the GitHub repository ([deploy.md](docs/development/deploy.md)).
