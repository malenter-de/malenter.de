// Every page and its address in each language. The language switch, the
// hreflang links and the sitemap read this table; the files in src/pages/
// must sit where it says ("/en/" is src/pages/en/index.astro).
// The legal notice is a block in the footer of every page, not a page.

import type { Locale } from "./locales";

export const routes = {
	home: { de: "/", en: "/en/" },
	privacy: { de: "/datenschutz/", en: "/en/privacy/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof routes;
