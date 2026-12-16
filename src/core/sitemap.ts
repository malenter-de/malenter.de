// /sitemap.xml, written at build time from the routes table: every page in
// every language, each naming its other-language versions. No package: a
// handful of addresses need none. It also holds the table to the files: a
// page file the table does not know, or a table entry without its file,
// stops the build.
//
// A site's src/pages/sitemap.xml.ts is one line:
//     export { GET } from "../core/sitemap";
//
// Part of the template (src/core/): do not edit in a site.
import type { APIRoute } from "astro";
import { defaultLocale, locales } from "../i18n/locales";
import { routes } from "../i18n/routes";

// "/src/pages/en/imprint.astro" is "/en/imprint/", ".../index.astro" is "/".
// Dynamic routes ("[slug].astro") are checked by their directory part only:
// the table lists what they produce.
const files = Object.keys(import.meta.glob("/src/pages/**/*.astro"))
	.map((file) => file.slice("/src/pages".length, -".astro".length))
	.filter((path) => path !== "/404")
	.map((path) => (path.endsWith("/index") ? path.slice(0, -"index".length) : `${path}/`));

const declared = Object.values(routes).flatMap((route) => Object.values(route) as string[]);

// "/[slug]/" matches "/ferienwohnung-1/"
const matches = (file: string, path: string) =>
	new RegExp(`^${file.replace(/[.*+?^${}()|\\]/g, "\\$&").replace(/\\?\[[^\]/]+\\?\]/g, "[^/]+")}$`).test(path);

const unknownFiles = files.filter((file) => !declared.some((path) => matches(file, path)));
const missingFiles = declared.filter((path) => !files.some((file) => matches(file, path)));
if (unknownFiles.length || missingFiles.length) {
	throw new Error(
		"src/i18n/routes.ts and the files in src/pages/ disagree." +
			(unknownFiles.length ? `\n  page files the table does not list: ${unknownFiles.join(" ")}` : "") +
			(missingFiles.length ? `\n  addresses in the table without a page file: ${missingFiles.join(" ")}` : ""),
	);
}

export const GET: APIRoute = ({ site }) => {
	const url = (path: string) => new URL(path, site).href;
	const entries = Object.values(routes).flatMap((route) =>
		locales.map((locale) => {
			const alternates =
				locales.length > 1
					? [
							...locales.map((code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${url(route[code])}"/>`),
							`<xhtml:link rel="alternate" hreflang="x-default" href="${url(route[defaultLocale])}"/>`,
						]
					: [];
			return [
				"\t<url>",
				`\t\t<loc>${url(route[locale])}</loc>`,
				...alternates.map((line) => `\t\t${line}`),
				"\t</url>",
			].join("\n");
		}),
	);
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
};
