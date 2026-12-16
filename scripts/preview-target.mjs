// Read one version of preview.json and print what the deploy workflow needs
// to build and upload it as a preview: KEY=value lines for $GITHUB_ENV.
//
// preview.json is the site's own file. Each version is a host name that
// points at its own folder of the preview webspace, and the environment
// its build takes:
//
//     {
//       "a": { "host": "example-a.developer.de" },
//       "b": { "host": "example-b.developer.de", "env": { "LOOK": "modern" } }
//     }
//
//     node scripts/preview-target.mjs <version>
//
// Part of the template: do not edit in a site.

import { existsSync, readFileSync } from "node:fs";

function fail(message) {
	console.error(`preview-target: ${message}`);
	process.exit(1);
}

const version = process.argv[2] ?? "";
if (!existsSync("preview.json")) fail('this site has no preview.json (docs/development/deploy.md, "A preview")');
const versions = JSON.parse(readFileSync("preview.json", "utf8"));
const names = Object.keys(versions).join(", ");
// the name is also the folder on the webspace
if (!/^[a-z0-9][a-z0-9-]*$/.test(version)) fail(`name a version of preview.json: ${names}`);
const target = versions[version];
if (!target) fail(`preview.json has no version "${version}"; it has: ${names}`);
if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(target.host ?? "")) {
	fail(`version "${version}" needs a "host": a host name without https:// and without a path`);
}

// What a version may set: the build's own switches. Nothing that steers
// the runner, the upload or the smoke test.
const RESERVED =
	/^(PATH|HOME|SHELL|CI|NODE_.*|NPM_.*|PNPM_.*|LD_.*|GITHUB_.*|RUNNER_.*|FTP_.*|LFTP_.*|SMOKE_.*|SITE_URL|PREVIEW|REMOTE_DIR)$/;
const lines = [`SITE_URL=https://${target.host}`, "PREVIEW=1", `REMOTE_DIR=${version}`];
for (const [name, value] of Object.entries(target.env ?? {})) {
	if (!/^[A-Z][A-Z0-9_]*$/.test(name) || RESERVED.test(name)) fail(`version "${version}" may not set ${name}`);
	if (typeof value !== "string" || /[\r\n]/.test(value))
		fail(`${name} of version "${version}" must be one line of text`);
	lines.push(`${name}=${value}`);
}
console.log(lines.join("\n"));
