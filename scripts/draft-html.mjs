// Pack the built site into one HTML file that can be sent as a draft.
//
// Every page of dist/ goes into the file, in every language, with
// stylesheets, fonts and photos inlined. The pages are switched by the URL
// fragment and CSS `:target`, so the file needs no script of its own and no
// server: it opens from a mail attachment. The language links and the
// light/dark button work in it as they do on the site.
//
//     pnpm draft ["<label>" [<out.html>]]
//
// Part of the template: do not edit in a site.
//
// The label ("Entwurf B · modern") is shown in a strip above the page and in
// the title, so a reader comparing two drafts knows which one is open.

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, sep } from "node:path";

const DIST = "dist";
const START = "start";
const [label = "Entwurf", out = ".tmp/entwurf.html"] = process.argv.slice(2);

const MIME = {
	".webp": "image/webp",
	".jpg": "image/jpeg",
	".png": "image/png",
	".svg": "image/svg+xml",
	".woff2": "font/woff2",
};

// The strip and the page switch. A page shows when it is the target of the
// fragment or holds it ("#en--contact" is the contact section of the
// English start page). The start page is last in the file, so "an earlier
// page is shown" can hide it with a sibling selector.
const SHELL_CSS = `
.draft-strip{margin:0;padding:6px 12px;background:#2b2b2b;color:#f2f2f2;
font:500 12px/1.4 system-ui,sans-serif;letter-spacing:.04em;text-align:center}
.draft-page{display:none}
.draft-page:target,.draft-page:has(:target),#start{display:block}
.draft-page:not(#start):target~#start,.draft-page:not(#start):has(:target)~#start{display:none}
html{scroll-behavior:auto}
`;

function fail(message) {
	console.error(message);
	process.exit(1);
}

/** A file of the build, addressed the way the pages address it ("/_astro/x.webp"). */
function built(url) {
	return join(DIST, ...url.split("/").filter(Boolean));
}

function dataUri(url) {
	const mime = MIME[extname(url)];
	if (!mime) fail(`no MIME type known for ${url}`);
	return `data:${mime};base64,${readFileSync(built(url)).toString("base64")}`;
}

function escapeHtml(text) {
	return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Inline every url() of a stylesheet. */
function inlineCss(css) {
	return css.replace(/url\(["']?(\/[^)"']+)["']?\)/g, (_match, url) => `url(${dataUri(url)})`);
}

/**
 * Make one page's body fit into the shared file: its ids get the page's
 * name in front ("en--contact"), since two pages may use the same id; its
 * links point at the pages and sections in this file; its photos are inlined.
 */
function inlineBody(body, ids, page) {
	return body
		.replace(/(\s)id="([^"]+)"/g, (_match, space, id) => `${space}id="${page}--${id}"`)
		.replace(/href="#([^"]+)"/g, (_match, anchor) => `href="#${page}--${anchor}"`)
		.replace(/href="(\/[^"]*)"/g, (_match, href) => {
			const [path, anchor] = href.split("#");
			if (!(path in ids)) fail(`link to a page that is not in the build: ${href}`);
			return `href="#${anchor ? `${ids[path]}--${anchor}` : ids[path]}"`;
		})
		.replace(/<img\b[^>]*>/g, (tag) =>
			tag
				.replace(/\s(?:srcset|sizes|loading)="[^"]*"/g, "")
				.replace(/src="(\/[^"]+)"/, (_match, url) => `src="${dataUri(url)}"`),
		);
}

if (!existsSync(DIST)) fail(`${DIST}/ does not exist: build the site first (pnpm build)`);

// "/en/imprint/" for dist/en/imprint/index.html, "/" for dist/index.html
const paths = readdirSync(DIST, { recursive: true })
	.map((file) => String(file).split(sep).join("/"))
	.filter((file) => file === "index.html" || file.endsWith("/index.html"))
	.map((file) => `/${file.slice(0, -"index.html".length)}`)
	// the start page goes last, see SHELL_CSS
	.sort((a, b) => (a === "/") - (b === "/") || a.localeCompare(b));

const ids = Object.fromEntries(
	paths.map((path) => [path, path === "/" ? START : path.slice(1, -1).replaceAll("/", "-")]),
);

const sheets = [];
const scripts = [];
const sections = [];
for (const path of paths) {
	const source = readFileSync(built(`${path}index.html`), "utf8");
	for (const [, href] of source.matchAll(/<link rel="stylesheet" href="(\/[^"]+)"/g)) {
		const css = readFileSync(built(href), "utf8");
		if (!sheets.includes(css)) sheets.push(css);
	}
	for (const [, css] of source.matchAll(/<style[^>]*>(.*?)<\/style>/gs)) {
		if (!sheets.includes(css)) sheets.push(css);
	}
	const body = source.match(/<body[^>]*>(.*)<\/body>/s);
	if (!body) fail(`no <body> in the page ${path}`);
	// Every page carries the site's script; the file runs each once, or
	// one click on the light/dark button would switch once per page.
	const content = body[1].replace(/<script>(.*?)<\/script>/gs, (_match, script) => {
		if (!scripts.includes(script)) scripts.push(script);
		return "";
	});
	const lang = source.match(/<html[^>]*\slang="([^"]+)"/)?.[1] ?? "de";
	sections.push(
		`<div class="draft-page" id="${ids[path]}" lang="${lang}">${inlineBody(content, ids, ids[path])}</div>`,
	);
}

// The site's name, from the start page's own head
const siteName =
	readFileSync(built("/index.html"), "utf8").match(/<meta property="og:site_name" content="([^"]*)"/)?.[1] ?? "";

const icon = existsSync(built("/favicon.svg")) ? `<link rel="icon" href="${dataUri("/favicon.svg")}">` : "";
const css = sheets.map(inlineCss).join("\n") + SHELL_CSS;
const document =
	'<!doctype html><html lang="de"><head><meta charset="utf-8">' +
	'<meta name="viewport" content="width=device-width, initial-scale=1">' +
	'<meta name="robots" content="noindex">' +
	`<title>${siteName} – ${escapeHtml(label)}</title>${icon}` +
	`<style>${css}</style></head><body>` +
	scripts.map((script) => `<script>${script}</script>`).join("") +
	`<p class="draft-strip">${escapeHtml(label)}</p>` +
	`${sections.join("")}</body></html>\n`;

const leftover = document.match(/(?:src|href)="\/[^"]*"|url\(\/[^)]*\)/g);
if (leftover) fail(`still pointing at the server: ${[...new Set(leftover)].slice(0, 5).join(", ")}`);

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, document);
console.log(`${out}: ${paths.length} pages, ${Math.round(statSync(out).size / 1024)} KB`);
