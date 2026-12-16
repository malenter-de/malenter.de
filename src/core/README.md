# src/core — the template's part of the site

Everything in this directory comes from the `copier_site_plain` template
and is replaced by `just update-template`. Do not edit it in a site: a fix
belongs in the template, where every site gets it. The site's own files
are everything else under `src/`.

| File | Does |
|---|---|
| `Head.astro` | Everything in `<head>`: title, description, canonical, `hreflang`, link-preview tags, icons, the pointer to `llms.txt` |
| `ThemeScript.astro` | The one script in the browser: light or dark, the visitor's choice remembered |
| `ThemeToggle.astro` | The button that script answers |
| `LanguageLinks.astro` | The links to the same page in the other languages |
| `core.css` | Reset and the accessibility ground rules; no colour, no typeface |
| `preview.ts` | The picture a shared link shows, cut to 1200 × 630 from a photo |
| `touch-icon.ts` | The favicon as the 180 px picture for a phone's home screen |
| `sitemap.ts`, `robots.ts` | `/sitemap.xml` and `/robots.txt`, written from the routes table |
| `look.d.ts` | Tells the type check that `@look`, the chosen stylesheet, exists |
| `text.ts` | Small helpers for text: a list as a sentence, a placeholder filled |

What they expect from the site is in `docs/development/languages.md` and
`docs/development/look.md`.
