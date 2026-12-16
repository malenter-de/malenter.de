// Look at the built site in a browser: every page, in every language, in
// the light and the dark version, at three window widths
// (`pnpm check:browser`; the `check` workflow runs it on every push).
//
//   overflow       nothing is wider than the window at 320, 375 and
//                  1280 px
//   accessibility  the axe-core scan of WCAG 2.2 A and AA finds nothing
//   refused        the browser reports no error: a file that does not
//                  arrive, a script the Content-Security-Policy of
//                  dist/.htaccess refuses, an exception in a script
//
// It needs a Chrome, Chromium or Edge on the machine and no package:
// dist/ is served by this script with the headers of dist/.htaccess, the
// browser is driven over its DevTools protocol, and axe-core is fetched
// once from the npm registry, checked against the hash below and kept in
// node_modules/.cache/. Each theme and width is a tab of its own, in a
// browser context of its own (the theme lives in localStorage), and as many
// tabs run at once as the machine has cores. A scan finds what a machine can find; keyboard
// and screen reader stay a pass by hand (docs/development/accessibility.md).
//
//     pnpm check:browser          CHROME=/path/to/chrome to name the browser
//
// Part of the template: do not edit in a site.

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
	existsSync,
	mkdirSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { availableParallelism, homedir, tmpdir } from "node:os";
import { delimiter, extname, join, normalize, sep } from "node:path";
import { gunzipSync } from "node:zlib";

const DIST = "dist";
const WINDOWS = [
	{ width: 320, height: 640 },
	{ width: 375, height: 812 },
	{ width: 1280, height: 800 },
];
// `pnpm view axe-core@<version> dist.integrity` prints the hash to compare
const AXE = {
	version: "4.14.1",
	integrity: "sha512-FHfa+lmNjQZfJz1q8wKqIDwC6DExcHt/pkjNQb09a3NPjCKg2rhu5qb2S4r76ASyFNNtuFooJpZe37OgudVGtQ==",
};
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

function fail(message) {
	console.error(`check-browser: ${message}`);
	process.exit(1);
}

if (!existsSync(join(DIST, "index.html"))) fail(`${DIST}/index.html does not exist: build the site first`);

// ── the browser ──

function findBrowser() {
	const named = [process.env.CHROME, process.env.CHROME_BIN].filter(Boolean);
	const names = ["chrome-headless-shell", "google-chrome", "google-chrome-stable", "chromium", "chromium-browser"];
	const onPath = (process.env.PATH ?? "").split(delimiter).flatMap((dir) => names.map((name) => join(dir, name)));
	// what Playwright keeps, newest first
	const cache = join(homedir(), ".cache", "ms-playwright");
	const kept = existsSync(cache)
		? readdirSync(cache)
				.filter((name) => name.startsWith("chromium"))
				.sort()
				.reverse()
				.flatMap((name) => [
					join(cache, name, "chrome-headless-shell-linux64", "chrome-headless-shell"),
					join(cache, name, "chrome-linux64", "chrome"),
					join(cache, name, "chrome-linux", "chrome"),
				])
		: [];
	const installed = [
		"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
		"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
		"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
	];
	return [...named, ...onPath, ...kept, ...installed].find((path) => existsSync(path));
}

// ── axe-core, pinned by its hash ──

async function axeSource() {
	const file = join("node_modules", ".cache", "check-browser", `axe-core-${AXE.version}.min.js`);
	if (existsSync(file)) return readFileSync(file, "utf8");
	const url = `https://registry.npmjs.org/axe-core/-/axe-core-${AXE.version}.tgz`;
	const response = await fetch(url).catch((error) =>
		fail(`axe-core could not be fetched from ${url}: ${error.message}`),
	);
	if (!response.ok) fail(`axe-core could not be fetched from ${url}: ${response.status}`);
	const archive = Buffer.from(await response.arrayBuffer());
	const found = `sha512-${createHash("sha512").update(archive).digest("base64")}`;
	if (found !== AXE.integrity)
		fail(`axe-core ${AXE.version} from the registry does not have the pinned hash: not used`);
	// a tar archive: 512-byte headers, each followed by its file in 512-byte blocks
	const tar = gunzipSync(archive);
	for (let at = 0; at + 512 <= tar.length; ) {
		const name = tar.toString("utf8", at, at + 100).replace(/\0.*$/s, "");
		const length = parseInt(tar.toString("utf8", at + 124, at + 136), 8) || 0;
		if (name === "package/axe.min.js") {
			const source = tar.toString("utf8", at + 512, at + 512 + length);
			mkdirSync(join(file, ".."), { recursive: true });
			writeFileSync(file, source);
			return source;
		}
		at += 512 + Math.ceil(length / 512) * 512;
	}
	return fail(`axe-core ${AXE.version} holds no axe.min.js`);
}

// ── dist/ over http, with the headers the webspace will send ──

const TYPES = {
	".html": "text/html; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".mjs": "text/javascript; charset=utf-8",
	".json": "application/json",
	".xml": "application/xml",
	".txt": "text/plain; charset=utf-8",
	".svg": "image/svg+xml",
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
	".avif": "image/avif",
	".gif": "image/gif",
	".ico": "image/x-icon",
	".woff2": "font/woff2",
	".woff": "font/woff",
	".mp4": "video/mp4",
	".webmanifest": "application/manifest+json",
};

// `Header [always] set Name "value"` of dist/.htaccess. Cache rules and
// HSTS say nothing to a local http server.
const htaccess = existsSync(join(DIST, ".htaccess")) ? readFileSync(join(DIST, ".htaccess"), "utf8") : "";
const headers = Object.fromEntries(
	[...htaccess.matchAll(/^Header\s+(?:always\s+)?set\s+([\w-]+)\s+"([^"]*)"/gm)]
		.map(([, name, value]) => [name, value])
		.filter(([name]) => !["cache-control", "strict-transport-security"].includes(name.toLowerCase())),
);

const root = join(process.cwd(), DIST);
const server = createServer((request, response) => {
	const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
	let file = normalize(join(root, path));
	if (!file.startsWith(root)) file = root;
	if (existsSync(file) && statSync(file).isDirectory()) {
		if (!path.endsWith("/")) {
			response.writeHead(301, { Location: `${path}/` }).end();
			return;
		}
		file = join(file, "index.html");
	}
	const found = existsSync(file);
	if (!found) file = join(root, "404.html");
	if (!existsSync(file)) {
		response.writeHead(404, headers).end("not found");
		return;
	}
	response.writeHead(found ? 200 : 404, {
		...headers,
		"Content-Type": TYPES[extname(file).toLowerCase()] ?? "application/octet-stream",
	});
	response.end(readFileSync(file));
});

// ── the DevTools protocol, over Node's own WebSocket ──

function connect(url) {
	const socket = new WebSocket(url);
	const waiting = new Map();
	// "<sessionId> <method>" → listeners: each tab hears its own events only
	const listeners = new Map();
	let nextId = 0;
	socket.addEventListener("message", ({ data }) => {
		const message = JSON.parse(data);
		if (message.id !== undefined) {
			const { resolve, reject, method } = waiting.get(message.id);
			waiting.delete(message.id);
			if (message.error) reject(new Error(`${method}: ${message.error.message}`));
			else resolve(message.result);
		} else {
			for (const listener of listeners.get(`${message.sessionId} ${message.method}`) ?? []) listener(message.params);
		}
	});
	return new Promise((resolve, reject) => {
		socket.addEventListener("error", () => reject(new Error("the browser's DevTools socket did not open")));
		socket.addEventListener("open", () =>
			resolve({
				send: (method, params = {}, sessionId) =>
					new Promise((done, failed) => {
						const id = ++nextId;
						waiting.set(id, { resolve: done, reject: failed, method });
						socket.send(JSON.stringify({ id, method, params, sessionId }));
					}),
				on: (sessionId, method, listener) => {
					const key = `${sessionId} ${method}`;
					listeners.set(key, [...(listeners.get(key) ?? []), listener]);
				},
				once: (sessionId, method) =>
					new Promise((done) => {
						const key = `${sessionId} ${method}`;
						const listener = (params) => {
							listeners.set(
								key,
								listeners.get(key).filter((other) => other !== listener),
							);
							done(params);
						};
						listeners.set(key, [...(listeners.get(key) ?? []), listener]);
					}),
				close: () => socket.close(),
			}),
		);
	});
}

// The timer is cleared once the promise settles: a timer left running keeps
// Node alive until it fires, which held every pass open for half a minute
// after its last scan.
const within = (promise, ms, what) => {
	let timer;
	const timeout = new Promise((_done, reject) => {
		timer = setTimeout(() => reject(new Error(`${what} took over ${ms / 1000} s`)), ms);
	});
	return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

// ── what is asked of each page, in the page ──

// What makes the page wider than the window: the innermost elements that
// reach past its right edge, or, where every box fits, the ones whose
// content does not fit into them (a long word, an address without a break).
const OVERFLOW = `(() => {
	const width = document.documentElement.clientWidth;
	if (document.documentElement.scrollWidth <= width) return [];
	const all = [...document.body.querySelectorAll("*")];
	const name = (element) =>
		element.tagName.toLowerCase() + (element.id ? "#" + element.id : "") +
		[...element.classList].map((entry) => "." + entry).join("");
	const innermost = (found) => found.filter((element) => !found.some((other) => other !== element && element.contains(other)));
	const wide = innermost(all.filter((element) => {
		const box = element.getBoundingClientRect();
		return box.width > 0 && box.right > width + 1;
	}));
	if (wide.length) return wide.slice(0, 3).map(name);
	const full = innermost(all.filter((element) => element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 1));
	return full.length ? full.slice(0, 3).map((element) => "the text in " + name(element)) : ["the page"];
})()`;

const SCAN = `axe.run(document, { runOnly: { type: "tag", values: ${JSON.stringify(AXE_TAGS)} }, resultTypes: ["violations"] })
	.then((result) => result.violations.map((found) => ({
		id: found.id,
		help: found.help,
		count: found.nodes.length,
		first: found.nodes[0].target.join(" "),
	})))`;

// ── the pass ──

const pages = readdirSync(DIST, { recursive: true })
	.map((file) => String(file).split(sep).join("/"))
	.filter((file) => file.endsWith(".html"))
	.map((file) => `/${file.replace(/(^|\/)index\.html$/, "$1")}`)
	.sort();

const browserPath = findBrowser();
if (!browserPath) {
	fail(
		"no Chrome, Chromium or Edge found on this machine: name one with CHROME=/path/to/chrome. " +
			"The check workflow on GitHub runs this pass on every push.",
	);
}

const axe = await axeSource();
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const profile = mkdtempSync(join(tmpdir(), "check-browser-"));
// No sandbox: the browser opens nothing but this build from this machine,
// and a CI runner does not let an unprivileged process build one.
const browser = spawn(
	browserPath,
	[
		"--headless",
		"--remote-debugging-port=0",
		`--user-data-dir=${profile}`,
		"--no-sandbox",
		"--disable-gpu",
		"--no-first-run",
		// the tabs run side by side: none of them may be slowed as a background tab
		"--disable-background-timer-throttling",
		"--disable-backgrounding-occluded-windows",
		"--disable-renderer-backgrounding",
		"about:blank",
	],
	{ stdio: ["ignore", "ignore", "pipe"] },
);

// finding → the versions and widths it was seen in
const findings = new Map();
const note = (page, message, where) => {
	const key = `${page}  ${message}`;
	findings.set(key, [...(findings.get(key) ?? []), where]);
};

let loads = 0;
const themes = ["light"];
try {
	const socketUrl = await within(
		new Promise((resolve, reject) => {
			let output = "";
			browser.stderr.on("data", (chunk) => {
				output += chunk;
				const url = output.match(/DevTools listening on (ws:\/\/\S+)/)?.[1];
				if (url) resolve(url);
			});
			browser.on("exit", (code) =>
				reject(new Error(`the browser ended at once (exit ${code}): ${output.trim().slice(-300)}`)),
			);
			browser.on("error", reject);
		}),
		20000,
		"starting the browser",
	);
	const cdp = await connect(socketUrl);

	// A tab in a browser context of its own: its own localStorage, so its
	// theme is its own, and its own errors.
	const tab = async () => {
		const { browserContextId } = await cdp.send("Target.createBrowserContext");
		const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank", browserContextId });
		const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
		const send = (method, params) => cdp.send(method, params, sessionId);
		const evaluate = async (expression) => {
			const { result, exceptionDetails } = await send("Runtime.evaluate", {
				expression,
				awaitPromise: true,
				returnByValue: true,
			});
			if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
			return result.value;
		};
		const self = { send, evaluate, errors: [] };
		cdp.on(sessionId, "Log.entryAdded", ({ entry }) => {
			if (entry.level === "error")
				self.errors.push(`${entry.text}${entry.url ? ` (${entry.url.replace(origin, "")})` : ""}`);
		});
		cdp.on(sessionId, "Runtime.exceptionThrown", ({ exceptionDetails }) => {
			self.errors.push(
				`a script threw: ${exceptionDetails.exception?.description?.split("\n")[0] ?? exceptionDetails.text}`,
			);
		});
		await send("Page.enable");
		await send("Runtime.enable");
		await send("Log.enable");
		// Animation off, as for a visitor who asked for that: a scan of a
		// page in mid-fade judges colours nobody reads.
		await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
		self.open = async (path) => {
			self.errors = [];
			const loaded = cdp.once(sessionId, "Page.loadEventFired");
			await send("Page.navigate", { url: origin + path });
			await within(loaded, 20000, `loading ${path}`);
			await within(evaluate("document.fonts.ready.then(() => true)"), 20000, `the fonts of ${path}`);
			loads++;
		};
		// The visitor's choice, as the theme button stores it.
		self.choose = async (theme) => {
			await self.open("/");
			await evaluate(`localStorage.setItem("theme", ${JSON.stringify(theme)})`);
		};
		return self;
	};

	// A site has both themes when switching localStorage("theme") between
	// light and dark changes data-theme on <html>.
	const probe = await tab();
	await probe.choose("dark");
	await probe.open("/");
	if ((await probe.evaluate("document.documentElement.dataset.theme")) === "dark") themes.push("dark");

	const runs = themes.flatMap((theme) => WINDOWS.map((window) => ({ theme, ...window })));
	const pass = async ({ theme, width, height }) => {
		const view = await tab();
		await view.choose(theme);
		await view.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 700 });
		const where = `${theme} ${width}`;
		for (const page of pages) {
			await view.open(page);
			const shown = await view.evaluate('document.documentElement.dataset.theme ?? "light"');
			if (shown !== theme) note(page, `shows the ${shown} version where ${theme} was chosen`, where);
			for (const element of new Set(await view.evaluate(OVERFLOW)))
				note(page, `wider than the window: ${element}`, where);
			await view.evaluate(axe);
			for (const found of await within(view.evaluate(SCAN), 30000, `the scan of ${page}`)) {
				note(
					page,
					`${found.id}: ${found.help} (${found.count} place${found.count === 1 ? "" : "s"}, first: ${found.first})`,
					where,
				);
			}
			for (const error of new Set(view.errors)) note(page, error, where);
		}
	};
	// As many tabs at once as there are cores, each taking the next run.
	const queue = [...runs];
	const worker = async () => {
		for (let run = queue.shift(); run; run = queue.shift()) await pass(run);
	};
	await Promise.all(Array.from({ length: Math.min(runs.length, availableParallelism()) }, worker));
	cdp.close();
} catch (error) {
	note("the pass", `stopped: ${error.message}`, "");
} finally {
	browser.kill();
	server.close();
	rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}

if (findings.size) {
	console.error(`check-browser: ${findings.size} finding${findings.size === 1 ? "" : "s"}\n`);
	// sorted, so the report reads the same whichever tab finished first
	for (const [finding, seen] of [...findings].sort(([a], [b]) => a.localeCompare(b))) {
		// "dark 320", "dark 375" → "dark at 320, 375"
		const where = themes
			.map((theme) => [theme, WINDOWS.map(({ width }) => width).filter((width) => seen.includes(`${theme} ${width}`))])
			.filter(([, widths]) => widths.length)
			.map(([theme, widths]) => `${theme} at ${widths.join(", ")}`)
			.join("; ");
		console.error(`${finding}${where ? `  [${where}]` : ""}`);
	}
	console.error("\nWhat each rule asks and how to answer it: docs/development/accessibility.md.");
	process.exit(1);
}
console.log(
	`check-browser: ${pages.length} pages, ${themes.length > 1 ? "light and dark" : "light only (choosing dark changes nothing)"}, at ${WINDOWS.map(({ width }) => width).join(", ")} px ` +
		`(${loads} loads): nothing overflows, the scan finds nothing, the browser refuses nothing`,
);
