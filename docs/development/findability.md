# Found by search engines and AI agents

Everything below is written at build time from `src/data/site.ts`,
`src/copy/` and `src/i18n/routes.ts`, so a fact or a sentence changes
there and nowhere else.

- **`Head.astro`** gives every page its title, description, canonical
  address, `hreflang` for each language and link-preview tags. A page
  passes its own title and description; none shares another's.
- **The preview picture** a shared link shows is `image` on `<Head>`:
  `previewImage(photo, Astro.site)` from `src/core/preview.ts` cuts a
  photo of `src/assets/` to 1200 × 630. **The touch icon**, what a phone
  puts on its home screen, is the favicon as a 180 px PNG: the page file
  `src/pages/apple-touch-icon.png.ts` switches it on
  (`src/core/touch-icon.ts` says how).
- **`/sitemap.xml`** lists every page in every language with its
  other-language versions; **`/robots.txt`** allows every crawler and
  names the sitemap.
- **`src/data/schema.ts`** is schema.org data on the start page, in the
  page's language, with one `@id` for the thing in every language.
- **`/llms.txt`** (and `/en/llms.txt`) is the site as one short Markdown
  text for AI agents: who, what, for whom, how to reach, which pages.
- **Addresses are stable.** A page that moves gets a `Redirect 301` in
  `public/.htaccess`; one that is gone for good answers 410.

Put into none of them what the pages do not say: no ratings, opening
hours, coordinates, prices or claims that are not on a page. **Why:** an
agent repeats what it is given, and a search engine penalises markup the
page does not back.
