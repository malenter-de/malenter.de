// schema.org data for search engines and AI agents. Built from the same
// facts and text as the pages, so the two cannot drift apart. Only what
// the pages state. The thing is one in every language ("@id"); what is
// said about it comes in the page's language.

import { copy } from "../copy";
import { type Locale, localeInfo } from "../i18n/locales";
import { routes } from "../i18n/routes";
import { site } from "./site";

export function siteSchema(locale: Locale, origin: URL | undefined) {
	const t = copy[locale];
	const url = (path: string) => new URL(path, origin).href;
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": url("/#website"),
		inLanguage: localeInfo[locale].htmlLang,
		name: site.name,
		description: t.meta.description,
		url: url(routes.home[locale]),
		about: {
			"@type": "Place",
			name: site.place,
			address: {
				"@type": "PostalAddress",
				addressLocality: site.place,
				addressRegion: site.region,
				addressCountry: "DE",
			},
		},
	};
}
