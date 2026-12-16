// Ask the live site whether it answers as it should, after an upload
// (`pnpm smoke`; the deploy workflow runs it as its last step).
//
//   build      the start page is the one of dist/, when dist/ is there:
//              the upload arrived where the domain points
//   https      http:// and the other host name (with or without www) are
//              sent on to the one address, with 301; a preview has one
//              name and answers 401 to whoever brings no password
//   pages      every address of the sitemap answers 200, an invented one
//              404, robots.txt is the build's (it names the sitemap; a
//              preview's turns every crawler away)
//   old        each `Redirect` of public/.htaccess answers as written:
//              301 to its target, or 410
//   headers    what scripts/build-htaccess.mjs asks the server to send is
//              sent: the security headers, compression, the long cache
//              for /_astro/
//
// It only reads: a handful of GET requests. A preview behind a password
// is asked with SMOKE_AUTH=user:password in the environment.
//
//     pnpm smoke [https://other-address]     default: SITE_URL, else `site` of astro.config.mjs
//
// Part of the template: do not edit in a site.

import { existsSync, readFileSync } from "node:fs";

const read = (file) => (existsSync(file) ? readFileSync(file, "utf8") : "");

const configured = read("astro.config.mjs").match(/\bsite:\s*(?:env\.SITE_URL\s*\|\|\s*)?["']([^"']+)["']/)?.[1];
const origin = (process.argv[2] || process.env.SITE_URL || configured || "").replace(/\/$/, "");
if (!/^https:\/\/[^/]+$/.test(origin)) {
	console.error("smoke: no address to ask: `site` in astro.config.mjs, or pass one (https://example.de)");
	process.exit(1);
}
const host = new URL(origin).host;

// the password of a preview, sent to this site's own host names only
const auth = process.env.SMOKE_AUTH
	? { Authorization: `Basic ${Buffer.from(process.env.SMOKE_AUTH).toString("base64")}` }
	: {};

const findings = [];
const notes = [];
let asked = 0;

async function get(url, headers = auth) {
	asked++;
	try {
		const response = await fetch(url, {
			redirect: "manual",
			signal: AbortSignal.timeout(20000),
			headers: { "User-Agent": "smoke-test", "Accept-Encoding": "gzip, br", ...headers },
		});
		return { status: response.status, headers: response.headers, body: await response.text() };
	} catch (error) {
		return {
			status: 0,
			headers: new Headers(),
			body: "",
			error: error.cause?.code ?? error.cause?.message ?? error.message,
		};
	}
}

const path = (url) => url.replace(origin, "") || "/";

// ── build ──
const start = await get(`${origin}/`);
if (start.status === 0) {
	// no answer at all: every further line would say the same
	console.error(`smoke: ${origin} does not answer: ${start.error}`);
	process.exit(1);
} else if (start.status === 401) {
	console.error(`smoke: ${origin} asks for a password: SMOKE_AUTH=user:password`);
	process.exit(1);
} else if (start.status !== 200) {
	findings.push(`/  answers ${start.status}, not 200`);
} else if (existsSync("dist/index.html") && start.body !== read("dist/index.html")) {
	findings.push(
		"/  is not the start page of dist/: the upload did not arrive where the domain points, or the domain still shows the old site",
	);
}

// ── https and the one host name ──
const sentOn = async (from, what) => {
	const answer = await get(from);
	const to = answer.headers.get("location") ?? "";
	if (answer.status === 0) notes.push(`${from} does not answer (${answer.error}): ${what} not checked`);
	else if (answer.status !== 301 || !to.startsWith(`${origin}/`)) {
		findings.push(`${from}  answers ${answer.status}${to ? ` to ${to}` : ""}, not 301 to ${origin}/`);
	}
};
await sentOn(`http://${host}/`, "http");
// a preview is a build that tells search engines to stay away (scripts/build-htaccess.mjs)
const preview = /^Header\s+always\s+set\s+X-Robots-Tag\b/m.test(read("dist/.htaccess"));
if (preview) {
	// it has one host name, and nobody reads it without the password
	const open = await get(`${origin}/`, {});
	if (open.status !== 401)
		findings.push(
			`/  answers ${open.status || open.error} without a password, not 401: the preview is open to everyone`,
		);
} else {
	const other = host.startsWith("www.") ? host.slice(4) : `www.${host}`;
	await sentOn(`https://${other}/`, "the other host name");
}

// ── pages ──
const sitemap = read("dist/sitemap.xml") || (await get(`${origin}/sitemap.xml`)).body;
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.trim());
if (!pages.length) findings.push("/sitemap.xml  names no page");
for (const url of pages) {
	const answer = await get(url);
	if (answer.status !== 200) findings.push(`${path(url)}  answers ${answer.status || answer.error}, not 200`);
}
const unknown = await get(`${origin}/smoke-test-no-such-page/`);
if (unknown.status !== 404) findings.push(`an invented address answers ${unknown.status || unknown.error}, not 404`);
const robots = await get(`${origin}/robots.txt`);
if (robots.status !== 200) findings.push(`/robots.txt  answers ${robots.status || robots.error}, not 200`);
else if (
	existsSync("dist/robots.txt") ? robots.body !== read("dist/robots.txt") : !/^(sitemap|disallow):/im.test(robots.body)
) {
	findings.push("/robots.txt  is not the build's");
}

// ── old addresses ──
// `Redirect 301 /old /new`, `Redirect permanent /old /new`, `Redirect gone /old`, `Redirect 410 /old`
for (const [, kind, from, to] of read("public/.htaccess").matchAll(
	/^\s*Redirect\s+(\S+)\s+(\/\S*)(?:\s+(\S+))?\s*$/gim,
)) {
	const wanted = { permanent: 301, gone: 410, temp: 302, seeother: 303 }[kind.toLowerCase()] ?? Number(kind);
	const answer = await get(origin + from);
	const location = answer.headers.get("location");
	if (answer.status !== wanted) findings.push(`${from}  answers ${answer.status || answer.error}, not ${wanted}`);
	else if (to && new URL(location ?? "", origin).href !== new URL(to, origin).href) {
		findings.push(`${from}  is sent to ${location}, not to ${to}`);
	}
}

// ── headers ──
if (start.status === 200) {
	// what this build asks for, or the names alone when dist/ is not there
	const asks = [...read("dist/.htaccess").matchAll(/^Header\s+always\s+set\s+([\w-]+)\s+"([^"]*)"/gm)].map(
		([, name, value]) => [name, value],
	);
	const wanted = asks.length
		? asks
		: ["Strict-Transport-Security", "X-Content-Type-Options", "Referrer-Policy", "Content-Security-Policy"].map(
				(name) => [name],
			);
	for (const [name, value] of wanted) {
		const sent = start.headers.get(name);
		if (sent === null) findings.push(`/  is sent without ${name}`);
		else if (value !== undefined && sent !== value)
			findings.push(`/  ${name} is not this build's: ${sent.slice(0, 80)}`);
	}
	if (!start.headers.get("content-encoding")) findings.push("/  is sent uncompressed");
	if (!/no-cache/.test(start.headers.get("cache-control") ?? ""))
		findings.push("/  is sent without `Cache-Control: no-cache`: an upload may not show at once");
	const asset = start.body.match(/(?:href|src)="(\/_astro\/[^"]+)"/)?.[1];
	if (asset) {
		const answer = await get(origin + asset);
		if (answer.status !== 200) findings.push(`${asset}  answers ${answer.status || answer.error}, not 200`);
		else if (!/immutable/.test(answer.headers.get("cache-control") ?? ""))
			findings.push(`${asset}  is sent without the long cache for /_astro/`);
	}
}

for (const note of notes) console.log(`smoke: ${note}`);
if (findings.length) {
	console.error(`smoke: ${origin} — ${findings.length} finding${findings.length === 1 ? "" : "s"}\n`);
	console.error(findings.join("\n"));
	console.error("\nWhat each line means and where it is set: docs/development/deploy.md.");
	process.exit(1);
}
console.log(`smoke: ${origin} answers as it should (${asked} requests, ${pages.length} pages)`);
