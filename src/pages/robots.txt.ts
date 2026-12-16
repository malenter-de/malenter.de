// TODO(launch): TEMPORARY since 2026-12-16; at launch this file goes back
// to the one line `export { GET } from "../core/robots";`.
//
// /robots.txt: while the site is not launched (site.prelaunch), every
// crawler is turned away, search engines and AI agents alike; once it is,
// the template's core writes it: everything may be found, and the sitemap
// says where.
import type { APIRoute } from "astro";
import { GET as launched } from "../core/robots";
import { site } from "../data/site";

const closed = `User-agent: *
Disallow: /
`;

export const GET: APIRoute = (context) =>
	site.prelaunch
		? new Response(closed, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
		: launched(context);
