// Checks on the built site in dist/, run at the end of `pnpm check`. A
// static site has no unit tests; what can break is what was built, so the
// gate reads the result. Structure only, never wording.
//
//   links      every internal link, image, stylesheet and jump target
//              (#id) arrives; canonical, hreflang and og:image name files
//              that exist
//   pages      one <h1>, a title and a description of its own, lang on
//              <html>, alt on every image, schema.org data that parses
//   languages  hreflang points both ways
//   origin     nothing is loaded from another origin (a font, script,
//              frame or image added in passing fails here; a plain link
//              to another site is fine)
//   mail       an e-mail address is published only when package.json
//              approves it (mail-addresses.mjs)
//   weight     a page with its stylesheets, fonts and images stays under
//              a limit
//
// The weight limit is 1500 KB per page; a site sets its own in
// package.json: "checks": { "pageWeightKB": 2500 }.
//
// Part of the template: do not edit in a site.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, sep } from "node:path";
import { unapproved } from "./mail-addresses.mjs";

const DIST = "dist";
if (!existsSync(join(DIST, "index.html"))) {
	console.error(`check-dist: ${DIST}/index.html does not exist: build the site first`);
	process.exit(1);
}

const config = JSON.parse(readFileSync("package.json", "utf8")).checks ?? {};
const WEIGHT_KB = config.pageWeightKB ?? 1500;

const findings = [];
const report = (where, message) => findings.push(`${where}  ${message}`);

function walk(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		return entry.isDirectory() ? walk(path) : [path];
	});
}

const files = walk(DIST).map((file) => file.split(sep).join("/").slice(DIST.length));
const fileSet = new Set(files);
const size = (path) => statSync(join(DIST, ...path.split("/"))).size;

// ── reading a page ──

const decode = (text) =>
	text
		.replace(/&amp;/g, "&")
		.replace(/&quot;/g, '"')
		.replace(/&#39;|&#x27;/g, "'")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">");

function attributes(source) {
	const found = {};
	for (const [, name, double, single, bare] of source.matchAll(
		/([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g,
	)) {
		found[name.toLowerCase()] = decode(double ?? single ?? bare ?? "");
	}
	return found;
}

function readPage(path) {
	const source = readFileSync(join(DIST, ...path.split("/")), "utf8").replace(/<!--.*?-->/gs, "");
	const scripts = [...source.matchAll(/<script\b([^>]*)>(.*?)<\/script>/gs)].map(([, attrs, body]) => ({
		attrs: attributes(attrs),
		body,
	}));
	const styles = [...source.matchAll(/<style\b[^>]*>(.*?)<\/style>/gs)].map(([, body]) => body);
	// keep the opening tags (a script's src is a load), drop what they hold
	const markup = source.replace(/<(script|style)\b([^>]*)>.*?<\/\1>/gs, "<$1$2></$1>");
	const tags = [...markup.matchAll(/<([a-zA-Z][\w-]*)\b([^>]*)>/g)].map(([, name, attrs]) => ({
		name: name.toLowerCase(),
		attrs: attributes(attrs),
	}));
	const title = markup.match(/<title\b[^>]*>(.*?)<\/title>/s)?.[1].trim() ?? "";
	return { path, tags, scripts, styles, title };
}

// "/en/imprint/index.html" is the page "/en/imprint/"
const address = (path) => (path.endsWith("/index.html") ? path.slice(0, -"index.html".length) : path);
const pages = files.filter((file) => file.endsWith(".html")).map(readPage);
const byAddress = new Map(pages.map((page) => [address(page.path), page]));

const start = byAddress.get("/");
const canonicalOf = (page) => page.tags.find((tag) => tag.name === "link" && tag.attrs.rel === "canonical")?.attrs.href;
const origin = canonicalOf(start) ? new URL(canonicalOf(start)).origin : undefined;
if (!origin) report("/", "the start page names no canonical address: the site's own origin is unknown");

// ── where an address leads ──

const srcsetUrls = (value) =>
	value
		.split(",")
		.map((entry) => entry.trim().split(/\s+/)[0])
		.filter(Boolean);

/** The file in dist/ an internal address is served from, or undefined. */
function target(path) {
	const clean = decodeURI(path);
	const candidates = clean.endsWith("/")
		? [`${clean}index.html`]
		: extname(clean)
			? [clean]
			: [clean, `${clean}/index.html`, `${clean}.html`];
	return candidates.find((candidate) => fileSet.has(candidate));
}

/** Split a reference into what kind it is and, when internal, path and fragment. */
function resolve(reference, from) {
	if (/^(mailto:|tel:|sms:|data:|javascript:|blob:)/i.test(reference)) return { kind: "other" };
	let url;
	try {
		url = new URL(reference, `${origin ?? "https://site.invalid"}${address(from)}`);
	} catch {
		return { kind: "broken" };
	}
	if (origin && url.origin !== origin && url.origin !== "https://site.invalid") return { kind: "foreign", url };
	return { kind: "internal", path: url.pathname, fragment: decodeURIComponent(url.hash.slice(1)) };
}

const idsOf = new Map(pages.map((page) => [page.path, new Set(page.tags.map((tag) => tag.attrs.id).filter(Boolean))]));

function mustArrive(reference, from, what) {
	const where = resolve(reference, from);
	if (where.kind === "broken") return report(address(from), `${what} is not an address: ${reference}`);
	if (where.kind !== "internal") return where;
	const file = target(where.path);
	if (!file) {
		report(address(from), `${what} leads nowhere: ${reference}`);
	} else if (where.fragment && file.endsWith(".html") && !idsOf.get(file)?.has(where.fragment)) {
		report(address(from), `${what} jumps to #${where.fragment}, which ${address(file)} does not have: ${reference}`);
	}
	return { ...where, file };
}

// ── every page ──

// what a tag loads when the page is opened, as opposed to a link to follow
const LOADS = {
	script: ["src"],
	img: ["src"],
	source: ["src"],
	iframe: ["src"],
	video: ["src", "poster"],
	audio: ["src"],
	embed: ["src"],
	object: ["data"],
	track: ["src"],
};
const LOADING_RELS =
	/\b(stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest|prefetch|preconnect|dns-prefetch)\b/;

const seenTitles = new Map();
const seenDescriptions = new Map();
const weights = [];

for (const page of pages) {
	const here = address(page.path);
	const tagsNamed = (name) => page.tags.filter((tag) => tag.name === name);
	const meta = (key) =>
		tagsNamed("meta").find((tag) => tag.attrs.name === key || tag.attrs.property === key)?.attrs.content;
	const indexed = !/noindex/.test(meta("robots") ?? "");

	// pages
	if (!tagsNamed("html")[0]?.attrs.lang) report(here, "<html> has no lang");
	if (!page.title) report(here, "no <title>");
	if (!meta("description")) report(here, "no description");
	const headings = tagsNamed("h1").length;
	if (headings !== 1) report(here, `${headings} <h1> elements: a page has exactly one`);
	for (const image of tagsNamed("img")) {
		if (!("alt" in image.attrs)) report(here, `an image has no alt (alt="" for a decorative one): ${image.attrs.src}`);
	}
	if (indexed) {
		for (const [seen, value, what] of [
			[seenTitles, page.title, "title"],
			[seenDescriptions, meta("description"), "description"],
		]) {
			if (!value) continue;
			if (seen.has(value)) report(here, `shares its ${what} with ${seen.get(value)}`);
			else seen.set(value, here);
		}
	}
	for (const script of page.scripts) {
		if (script.attrs.type !== "application/ld+json") continue;
		try {
			JSON.parse(script.body);
		} catch (error) {
			report(here, `schema.org data does not parse: ${error.message}`);
		}
	}

	// links and origin
	let weight = size(page.path);
	const counted = new Set();
	const count = (file) => {
		if (file && !counted.has(file)) {
			counted.add(file);
			weight += size(file);
		}
	};
	// a stylesheet with the fonts and images it names
	const countStylesheet = (file) => {
		if (!file || counted.has(file)) return;
		count(file);
		const css = readFileSync(join(DIST, ...file.split("/")), "utf8");
		for (const [, reference] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
			const where = resolve(reference, file);
			if (where.kind === "internal") count(target(where.path));
		}
	};
	const foreign = (reference, what) =>
		report(here, `${what} is loaded from another origin: ${reference} (keep a copy in the repository)`);

	for (const tag of page.tags) {
		if (tag.name === "a" && "href" in tag.attrs) mustArrive(tag.attrs.href, page.path, "a link");
		if (tag.name === "link" && tag.attrs.href) {
			const where = mustArrive(tag.attrs.href, page.path, `<link rel="${tag.attrs.rel}">`);
			if (LOADING_RELS.test(tag.attrs.rel ?? "")) {
				if (where?.kind === "foreign") foreign(tag.attrs.href, `<link rel="${tag.attrs.rel}">`);
				if (/\bstylesheet\b/.test(tag.attrs.rel)) countStylesheet(where?.file);
			}
		}
		for (const attribute of LOADS[tag.name] ?? []) {
			if (!tag.attrs[attribute]) continue;
			const where = mustArrive(tag.attrs[attribute], page.path, `<${tag.name} ${attribute}>`);
			if (where?.kind === "foreign") foreign(tag.attrs[attribute], `<${tag.name}>`);
			if (tag.name === "img") count(where?.file);
		}
		if (tag.attrs.srcset) {
			for (const reference of srcsetUrls(tag.attrs.srcset)) {
				const where = mustArrive(reference, page.path, `<${tag.name} srcset>`);
				if (where?.kind === "foreign") foreign(reference, `<${tag.name}>`);
			}
		}
	}
	for (const key of ["og:image", "og:url"]) {
		if (meta(key)) mustArrive(meta(key), page.path, key);
	}
	for (const css of page.styles) {
		for (const [, reference] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
			const where = mustArrive(reference, page.path, "a stylesheet's url()");
			if (where?.kind === "foreign") foreign(reference, "a stylesheet's url()");
		}
	}
	weights.push({ here, kb: Math.round(weight / 1024) });

	// languages
	const alternates = tagsNamed("link").filter((tag) => tag.attrs.rel === "alternate" && tag.attrs.hreflang);
	for (const alternate of alternates) {
		if (alternate.attrs.hreflang === "x-default") continue;
		const where = resolve(alternate.attrs.href, page.path);
		const other = where.kind === "internal" ? byAddress.get(where.path) : undefined;
		if (!other || other === page) continue;
		const back = other.tags.some(
			(tag) =>
				tag.name === "link" &&
				tag.attrs.rel === "alternate" &&
				tag.attrs.hreflang &&
				resolve(tag.attrs.href, other.path).path === here,
		);
		if (!back) report(here, `hreflang names ${where.path}, which does not name this page back`);
	}
}

// stylesheets: nothing fetched from elsewhere, every url() arrives
for (const file of files.filter((name) => name.endsWith(".css"))) {
	const css = readFileSync(join(DIST, ...file.split("/")), "utf8");
	for (const [, reference] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
		const where = mustArrive(reference, file, "url()");
		if (where?.kind === "foreign") report(file, `url() is loaded from another origin: ${reference}`);
	}
	if (/@import\s+(?:url\()?["']?(?:https?:)?\/\//.test(css)) report(file, "@import from another origin");
}

// weight
for (const { here, kb } of weights) {
	if (kb > WEIGHT_KB) {
		report(
			here,
			`${kb} KB with stylesheets, fonts and images, over the limit of ${WEIGHT_KB} KB: smaller images, or fewer`,
		);
	}
}

// mail
for (const file of files.filter((name) => /\.(?:html|txt|xml|json|m?js|css|svg)$/i.test(name))) {
	for (const address of unapproved(readFileSync(join(DIST, ...file.split("/")), "utf8"))) {
		report(
			file,
			`${address} would be published and is not approved: list it with the reason in package.json, checks.mailAddresses`,
		);
	}
}

if (findings.length) {
	console.error(`check-dist: ${findings.length} finding${findings.length === 1 ? "" : "s"}\n`);
	console.error(findings.join("\n"));
	process.exit(1);
}
const heaviest = weights.reduce((a, b) => (b.kb > a.kb ? b : a));
console.log(`check-dist: ${pages.length} pages arrive, heaviest ${heaviest.here} with ${heaviest.kb} KB`);
