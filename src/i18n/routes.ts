// Every page and its address in each language. The language switch, the
// hreflang links and the sitemap read this table; the files in src/pages/
// must sit where it says ("/en/" is src/pages/en/index.astro).
// The legal notice stands in the footer of every page; its page repeats it
// under an address the applications on the subdomains link to.

import type { Locale } from "./locales";

export const routes = {
	home: { de: "/", en: "/en/" },
	imprint: { de: "/impressum/", en: "/en/legal-notice/" },
	privacy: { de: "/datenschutz/", en: "/en/privacy/" },
	accessibility: { de: "/barrierefreiheit/", en: "/en/accessibility/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof routes;
