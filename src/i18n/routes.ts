// Every page and its address in each language. The language switch, the
// hreflang links and the sitemap read this table; the files in src/pages/
// must sit where it says ("/en/" is src/pages/en/index.astro).
// The landing page is the only page so far; the legal pages come before
// the site is announced (AGENTS.md, "Before the site goes live").

import type { Locale } from "./locales";

export const routes = {
	home: { de: "/", en: "/en/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof routes;
