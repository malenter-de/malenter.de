// Write the template's part of dist/.htaccess, at the end of every build
// (`pnpm build`).
//
// public/.htaccess is the site's file: the error page, https and the one
// host name, the redirects from its old addresses. What is the same on
// every site is added below it here, so a site never copies it and an
// update of the template changes it everywhere:
//
//   address      always https, always the one host name the site was
//                built for (`site` in astro.config.mjs, or SITE_URL)
//   cache        files under /_astro/ carry a hash of their content in
//                the name and are kept for a year; pages are asked for
//                again each time, so an upload shows at once
//   charset      text files are announced as UTF-8
//   compression  text is sent compressed
//   headers      https only from now on (HSTS), no guessing of file
//                types, a short referrer, no camera or location, and a
//                Content-Security-Policy that allows this origin and the
//                inline scripts of this build, by their hashes
//
// The browser pass (scripts/check-browser.mjs) serves dist/ with these
// headers, so a script the policy refuses fails there; the smoke test
// (scripts/smoke.mjs) asks the live site for them. Every block stands in
// an <IfModule>: a server without the module serves the site without the
// header, not an error.
//
// With PREVIEW=1 in the environment the build is a preview, not the site:
// the server tells search engines not to index it, and robots.txt turns
// every crawler away. The password in front of it is the webspace's.
//
// Part of the template: do not edit in a site.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const FILE = join(DIST, ".htaccess");
const MARK = "# ── the template's part, written by scripts/build-htaccess.mjs at every build ──";

if (!existsSync(join(DIST, "index.html"))) {
	console.error(`build-htaccess: ${DIST}/index.html does not exist: run astro build first`);
	process.exit(1);
}

// Every inline script of every page, by the hash a browser computes of it.
// Data blocks (schema.org) are not run and need none.
const RUN = new Set(["", "module", "text/javascript"]);
const hashes = new Set();
for (const entry of readdirSync(DIST, { recursive: true, withFileTypes: true })) {
	if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
	const source = readFileSync(join(entry.parentPath, entry.name), "utf8");
	for (const [, attrs, body] of source.matchAll(/<script\b([^>]*)>(.*?)<\/script>/gs)) {
		const type = attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/)?.[1] ?? "";
		if (/\bsrc\s*=/.test(attrs) || !RUN.has(type.toLowerCase()) || !body) continue;
		hashes.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
	}
}

const policy = [
	"default-src 'self'",
	["script-src 'self'", ...[...hashes].sort()].join(" "),
	// style attributes and Astro's inlined small stylesheets
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data:",
	"font-src 'self'",
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'none'",
].join("; ");

// The address the site was built for, from the start page's own canonical
const built = readFileSync(join(DIST, "index.html"), "utf8").match(
	/<link rel="canonical" href="(https:\/\/[^"/]+)/,
)?.[1];
if (!built) {
	console.error("build-htaccess: the start page names no canonical https address: `site` in astro.config.mjs");
	process.exit(1);
}
const host = new URL(built).host;
const own = existsSync(FILE) ? readFileSync(FILE, "utf8").split(MARK)[0].trimEnd() : "";
if (/^\s*RewriteCond\s+%\{HTTP_HOST\}/m.test(own)) {
	console.error(
		"build-htaccess: public/.htaccess has a host-name rule of its own. Remove its https and host block: " +
			"the build writes that rule for the address it was built for, and a preview has another address.",
	);
	process.exit(1);
}
const preview = Boolean(process.env.PREVIEW);
if (preview) writeFileSync(join(DIST, "robots.txt"), "User-agent: *\nDisallow: /\n");

const part = `${MARK}

# Always https, always the one host name this build was made for
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{SERVER_PORT} !=443 [OR]
RewriteCond %{HTTP_HOST} !^${host.replaceAll(".", "\\.")}$ [NC]
RewriteRule ^(.*)$ https://${host}/$1 [R=301,L]
</IfModule>

# Text is UTF-8, also where the file cannot say so itself (llms.txt)
AddDefaultCharset utf-8

<IfModule mod_headers.c>
# A file under /_astro/ never changes under its name
<If "%{REQUEST_URI} =~ m#^/_astro/#">
Header set Cache-Control "public, max-age=31536000, immutable"
</If>
# A page is asked for again each time; unchanged, the answer is "not modified"
<FilesMatch "\\.(html|xml|txt)$">
Header set Cache-Control "no-cache"
</FilesMatch>

Header always set Strict-Transport-Security "max-age=31536000"
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), geolocation=(), microphone=()"
Header always set Content-Security-Policy "${policy}"${preview ? '\nHeader always set X-Robots-Tag "noindex, nofollow"' : ""}
</IfModule>

<IfModule mod_deflate.c>
<IfModule mod_filter.c>
AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml application/xml application/javascript application/json image/svg+xml
</IfModule>
</IfModule>
`;

writeFileSync(FILE, `${own ? `${own}\n\n` : ""}${part}`);
console.log(
	`build-htaccess: ${FILE} for ${host}${preview ? " as a preview, closed to search engines" : ""}, ` +
		`${hashes.size} inline script${hashes.size === 1 ? "" : "s"} allowed by hash`,
);
