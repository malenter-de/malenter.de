// The languages of the site. German is the default: its addresses carry no
// prefix, and it is what a search engine is pointed to for every other
// language (x-default). A further language is one entry here, one column
// in routes.ts and one file in src/copy/.

export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "de";

export const localeInfo: Record<Locale, { label: string; name: string; htmlLang: string; ogLocale: string }> = {
	de: { label: "DE", name: "Deutsch", htmlLang: "de", ogLocale: "de_DE" },
	en: { label: "EN", name: "English", htmlLang: "en-GB", ogLocale: "en_GB" },
};
