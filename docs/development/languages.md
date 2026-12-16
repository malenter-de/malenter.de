# Languages

The site's first language has the plain addresses; every other language
lives under its code (`/en/`) with paths in that language. Four layers,
each in one place:

| Layer | Where | Holds |
|---|---|---|
| Facts | `src/data/site.ts` | name, address, phone: the same in every language |
| Text | `src/copy/<code>.ts` | every sentence of the views, one file per language |
| Views | `src/views/` | a page's structure, once for all languages, taking `locale` |
| Routes | `src/pages/` | one thin file per page and language; the file name is the address |

`src/i18n/locales.ts` lists the languages, `src/i18n/routes.ts` every
page's address in each. The language links, `hreflang`, the sitemap and
the menu read that table.

## What stops the build

- A text that exists in one language only: every copy file must fill the
  shape of the first language's (`const en: Copy = …`).
- A page file the routes table does not list, or a table entry without its
  file (`src/core/sitemap.ts` compares them).
- German in code (`scripts/check-rules.mjs`): identifiers, comments and
  docs are English; German is content and lives in the text layer.

## Rules

- **The switch is plain links** (`LanguageLinks.astro`) to the same page in
  the other language. No detection by browser language, no redirect.
  **Why:** the address says which language a page is in, for readers and
  search engines alike, and a visitor is never moved against their will.
- **A second language is written, not translated.** Each text is written
  anew from what the original means, in the words a native speaker of the
  same standing would choose: a motto becomes a motto of that language, an
  idiom gives way to that language's own, and tone and ambition carry over,
  not word order. It still says nothing the original does not: no fact,
  promise or figure is added. A new or reworked text is read by someone
  fluent in that language (or an agent briefed as such an editor) before
  it goes live. **Why:** a word-for-word rendering reads as a translation
  and sells the people behind the site short (Kyell, 2026-12-06).
- **A change to one language** is made in the others in the same commit.
- **Long texts** (legal pages, `llms.txt`) are written in their page files,
  one per language. The German legal pages are the binding ones; a
  translation says so at its top (`.notice`).
- **Numbers and dates** are written by `Intl.NumberFormat` and
  `Intl.DateTimeFormat` with the page's `htmlLang`, not by hand.
- A page in a language carries `lang` on `<html>` (the layout does it); a
  passage in another language inside it carries its own `lang`.

## Adding or removing a language

One entry in `locales.ts`, one column in `routes.ts`, one copy file and
its page files under `src/pages/<code>/`. A site with one language keeps
the same layers; the language links and `hreflang` then render nothing.
