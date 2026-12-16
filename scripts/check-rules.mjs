// The house rules a machine can check, run before every build (`pnpm check`).
// Each finding names the file, the line and what to do instead.
//
//   language   Code, comments and identifiers are English. German belongs
//              in the text files: src/copy/, src/data/ (names, addresses)
//              and the page files of long texts in src/pages/. The check
//              looks for umlauts and sharp s elsewhere: a heuristic, which German
//              without them slips past.
//   look       Colours and typefaces are set in src/styles/theme.css and
//              src/styles/looks/ only; everywhere else a rule names a
//              custom property (var(--ink)).
//   contrast   The colour pairs a look declares are readable, in the light
//              and in the dark version: a comment line
//              `@contrast --ink on --ground` in theme.css (and in each
//              file of looks/) asks for 4.5:1, a number after it for
//              another ratio (`@contrast --rule-strong on --ground 3`).
//   mail       An e-mail address stands in a file of this repository only
//              when package.json approves it, with a reason
//              (mail-addresses.mjs). `rules-ok` does not excuse one.
//   agents     No CLAUDE.md beside AGENTS.md, AGENTS.md short enough to be
//              read whole, .tmp/ ignored by git.
//
// A line that must break a rule says why and carries the marker
// `rules-ok` in a comment.
//
// Part of the template: do not edit in a site.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, sep } from "node:path";
import { unapproved, unreasoned } from "./mail-addresses.mjs";

const findings = [];
const report = (file, line, message) => findings.push(`${file}:${line}  ${message}`);

function walk(dir) {
	if (!existsSync(dir)) return [];
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		return entry.isDirectory() ? walk(path) : [path];
	});
}

const posix = (path) => path.split(sep).join("/");
const under = (path, ...dirs) => dirs.some((dir) => posix(path).startsWith(dir));
const lines = (file) => readFileSync(file, "utf8").split("\n");

// ── language ──
// The German umlauts and sharp s, as escapes so that this file passes its own check
const GERMAN = /[\u00e4\u00f6\u00fc\u00c4\u00d6\u00dc\u00df]/;
const CODE = new Set([".astro", ".ts", ".mjs", ".js", ".css", ".yml", ".yaml", ".just", ""]);
const codeFiles = [
	...walk("src").filter((file) => !under(file, "src/copy/", "src/data/", "src/pages/", "src/assets/")),
	...walk("scripts"),
	...walk(".github"),
	...["justfile", "local.just", "astro.config.mjs"].filter(existsSync),
].filter((file) => CODE.has(extname(file)));

for (const file of codeFiles) {
	lines(file).forEach((text, index) => {
		if (GERMAN.test(text) && !text.includes("rules-ok")) {
			report(posix(file), index + 1, "German text in code: move it to src/copy/ (or src/data/ for a name or address)");
		}
	});
}

// ── look ──
const COLOUR = /(?<![\w&/"'#])#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|\b(?:rgba?|hsla?|oklch|oklab)\(/;
const FONT = /font-family\s*:(?!\s*(?:var\(|inherit|unset))/;
const styled = walk("src").filter(
	(file) =>
		[".css", ".astro"].includes(extname(file)) &&
		!under(file, "src/styles/looks/", "src/styles/arbo/", "src/core/") &&
		posix(file) !== "src/styles/theme.css",
);

for (const file of styled) {
	lines(file).forEach((text, index) => {
		if (text.includes("rules-ok")) return;
		if (COLOUR.test(text)) {
			report(
				posix(file),
				index + 1,
				"a colour outside theme.css: name a custom property, or add one there with a light and a dark value",
			);
		}
		if (FONT.test(text)) {
			report(posix(file), index + 1, "a typeface outside theme.css: use var(--body) or var(--display)");
		}
	});
}

// ── contrast ──
// WCAG 2 contrast of the pairs each look declares. A look is one file with
// a `:root` block and a `:root[data-theme="dark"]` block of the same names.
const looks = ["src/styles/theme.css", ...walk("src/styles/looks").map(posix)].filter(
	(file) => file.endsWith(".css") && existsSync(file),
);

function declarations(css, selector) {
	const found = {};
	const regex = new RegExp(selector.source, selector.flags.includes("g") ? selector.flags : `${selector.flags}g`);
	for (const match of css.matchAll(regex)) {
		const open = css.indexOf("{", match.index);
		if (open < 0) continue;
		let depth = 1;
		let pos = open + 1;
		while (pos < css.length && depth > 0) {
			if (css[pos] === "{") depth++;
			else if (css[pos] === "}") depth--;
			pos++;
		}
		const body = css.slice(open + 1, pos - 1);
		for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
			found[name] = value.trim();
		}
	}
	return Object.keys(found).length ? found : undefined;
}

/** Collect custom properties from relative @import stylesheets (e.g. arbo_design/tokens.css). */
function importedDeclarations(file, raw, selector) {
	const merged = {};
	const base = dirname(file);
	for (const [, ref] of raw.matchAll(/@import\s+["'](\.[^"']+)["']\s*;/g)) {
		const target = join(base, ref);
		if (!existsSync(target)) continue;
		const imported = readFileSync(target, "utf8").replace(/\/\*.*?\*\//gs, "");
		const decls = declarations(imported, selector);
		if (decls) Object.assign(merged, decls);
	}
	return merged;
}

/** Convert OKLCH (L in 0..1, C >= 0, H in degrees) to [r, g, b, alpha] in 0..255. */
function oklchToRgba(L, C, H, alpha) {
	const rad = (H * Math.PI) / 180;
	const a = C * Math.cos(rad);
	const b = C * Math.sin(rad);
	const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
	const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
	const s_ = L - 0.0894841775 * a - 1.291485548 * b;
	const l = l_ * l_ * l_;
	const m = m_ * m_ * m_;
	const s = s_ * s_ * s_;
	const lin = [
		+4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	];
	const gamma = (v) => {
		const c = Math.max(0, Math.min(1, v));
		return (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055) * 255;
	};
	return [...lin.map(gamma), alpha];
}

/** A colour as [r, g, b, alpha], channels 0 to 255; undefined when the notation is not read here. */
function colour(text) {
	const hex = text.match(/^#([0-9a-f]{3,8})$/i)?.[1];
	if (hex && [3, 4, 6, 8].includes(hex.length)) {
		const digits = hex.length < 6 ? [...hex].map((digit) => digit + digit) : hex.match(/../g);
		const [r, g, b, a = 255] = digits.map((pair) => parseInt(pair, 16));
		return [r, g, b, a / 255];
	}
	const rgb = text.match(/^rgba?\(([^)]+)\)$/i)?.[1];
	if (rgb) {
		const parts = rgb.split(/[\s,/]+/).filter(Boolean);
		const channel = (part) => (part.endsWith("%") ? (parseFloat(part) * 255) / 100 : parseFloat(part));
		const alpha =
			parts[3] === undefined ? 1 : parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
		const values = [...parts.slice(0, 3).map(channel), alpha];
		return values.length === 4 && values.every(Number.isFinite) ? values : undefined;
	}
	const ok = text.match(/^oklch\(([^)]+)\)$/i)?.[1];
	if (ok) {
		const parts = ok.split(/[\s,/]+/).filter(Boolean);
		if (parts.length < 3) return undefined;
		const L = parts[0].endsWith("%") ? parseFloat(parts[0]) / 100 : parseFloat(parts[0]);
		const C = parseFloat(parts[1]);
		const H = parseFloat(parts[2]);
		const alpha =
			parts[3] === undefined ? 1 : parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
		if ([L, C, H, alpha].every(Number.isFinite)) return oklchToRgba(L, C, H, alpha);
	}
	return undefined;
}

function resolveColour(name, values) {
	let value = values[name];
	for (let hop = 0; value && hop < 8; hop++) {
		const other = value.match(/^var\((--[\w-]+)\)$/)?.[1];
		if (!other) return colour(value);
		value = values[other];
	}
	return undefined;
}

const luminance = ([r, g, b]) =>
	[r, g, b]
		.map((channel) => channel / 255)
		.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
		.reduce((sum, c, index) => sum + c * [0.2126, 0.7152, 0.0722][index], 0);

function contrast(front, back) {
	// a see-through foreground is seen mixed with what lies behind it
	const mixed = front.slice(0, 3).map((channel, index) => channel * front[3] + back[index] * (1 - front[3]));
	const [light, dark] = [luminance(mixed), luminance(back)].sort((a, b) => b - a);
	return (light + 0.05) / (dark + 0.05);
}

let pairCount = 0;
for (const file of looks) {
	const raw = readFileSync(file, "utf8");
	const css = raw.replace(/\/\*.*?\*\//gs, "");
	const lightOwn = declarations(css, /^:root\s*\{/m);
	const darkOwn = declarations(css, /^:root\[data-theme=["']dark["']\]\s*\{/m);
	const lightImported = importedDeclarations(
		file,
		raw,
		/^(?::root|\[data-theme\$="light"\])(?:,\s*(?::root|\[data-theme\$="light"\]))*\s*\{/m,
	);
	const darkImported = importedDeclarations(file, raw, /^\[data-theme\$="dark"\]\s*\{/m);
	const light = lightOwn ? { ...lightImported, ...lightOwn } : undefined;
	const darkOnly = darkOwn
		? { ...darkImported, ...darkOwn }
		: Object.keys(darkImported).length
			? darkImported
			: undefined;
	const pairs = [...raw.matchAll(/@contrast\s+(--[\w-]+)\s+on\s+(--[\w-]+)(?:[ \t]+(\d+(?:\.\d+)?))?/g)];
	if (!light) {
		report(file, 1, "no `:root {` block at the start of a line: the contrast check reads the colours from it");
		continue;
	}
	if (!pairs.length) {
		report(
			file,
			1,
			"no colour pair declared: name each text colour with its ground in a comment, `@contrast --ink on --ground` (docs/development/look.md)",
		);
		continue;
	}
	const versions = [["light", light], ...(darkOnly ? [["dark", { ...light, ...darkOnly }]] : [])];
	for (const pair of pairs) {
		const [, front, back, wanted = "4.5"] = pair;
		const line = raw.slice(0, pair.index).split("\n").length;
		pairCount++;
		for (const [version, values] of versions) {
			const [frontColour, backColour] = [resolveColour(front, values), resolveColour(back, values)];
			const unread = [front, back].filter((_name, index) => ![frontColour, backColour][index]);
			if (unread.length) {
				report(
					file,
					line,
					`${unread.join(" and ")} cannot be read in the ${version} version: the check reads hex and rgb(), directly or through one var()`,
				);
			} else if (backColour[3] < 1) {
				report(
					file,
					line,
					`${back} is see-through in the ${version} version: declare the pair against the solid colour beneath it`,
				);
			} else {
				const ratio = contrast(frontColour, backColour);
				if (ratio < Number(wanted)) {
					report(
						file,
						line,
						`${front} on ${back} is ${ratio.toFixed(2)}:1 in the ${version} version, under ${wanted}:1`,
					);
				}
			}
		}
	}
}

// ── mail ──
const LOCKFILE = "pnpm-lock.yaml";
const GENERATED = new Set([".git", "node_modules", "dist", ".astro", ".tmp"]);

/** The files a commit could carry: tracked, or new and not ignored; where git does not answer, all but the generated ones. */
function repositoryFiles() {
	try {
		const names = execFileSync("git", ["ls-files", "-z", "-co", "--exclude-standard"], {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
		})
			.split("\0")
			.filter(Boolean);
		if (names.length) return names;
	} catch {
		// no git, or no repository yet
	}
	return readdirSync(".", { withFileTypes: true })
		.filter((entry) => !GENERATED.has(entry.name))
		.flatMap((entry) => (entry.isDirectory() ? walk(entry.name) : [entry.name]));
}

for (const file of repositoryFiles()) {
	if (file === LOCKFILE || !existsSync(file) || !statSync(file).isFile()) continue;
	const content = readFileSync(file);
	if (content.subarray(0, 8192).includes(0)) continue; // a picture, a font
	content
		.toString("utf8")
		.split("\n")
		.forEach((text, index) => {
			for (const address of unapproved(text)) {
				report(
					posix(file),
					index + 1,
					`${address} is not approved: take it out, or list it with the reason in package.json, checks.mailAddresses (docs/development/mail-addresses.md)`,
				);
			}
		});
}
for (const address of unreasoned) {
	report("package.json", 1, `checks.mailAddresses approves ${address} without a reason`);
}

// ── agents ──
for (const file of ["CLAUDE.md", ".claude/CLAUDE.md"]) {
	if (existsSync(file)) report(file, 1, "shadows AGENTS.md for Claude Code: remove it");
}
if (existsSync("AGENTS.md") && statSync("AGENTS.md").size > 24000) {
	report("AGENTS.md", 1, "over 24,000 bytes: some agents cut it off there; move reference material to docs/");
}
if (existsSync(".git") && existsSync(".gitignore") && !/^\.tmp\/?$/m.test(readFileSync(".gitignore", "utf8"))) {
	report(".gitignore", 1, ".tmp/ is not ignored: agent scratch would be committed");
}

if (findings.length) {
	console.error(`check-rules: ${findings.length} finding${findings.length === 1 ? "" : "s"}\n`);
	console.error(findings.join("\n"));
	console.error(
		"\nThe rules are in docs/development/; a deliberate exception carries `rules-ok` and a reason on its line.",
	);
	process.exit(1);
}
console.log(
	`check-rules: ${codeFiles.length} code files and ${styled.length} styled files follow the rules, ${pairCount} colour pairs are readable`,
);
