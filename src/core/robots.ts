// /robots.txt: everything on the site is meant to be found, by search
// engines and AI agents alike, and the sitemap says where. Written at
// build time so the address comes from astro.config.mjs and is in no
// second place.
//
// A site's src/pages/robots.txt.ts is one line:
//     export { GET } from "../core/robots";
//
// Part of the template (src/core/): do not edit in a site.
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) =>
	new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site).href}\n`, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
