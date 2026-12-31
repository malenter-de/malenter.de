// Keys and tokens in the files a commit could carry, found by gitleaks
// (`pnpm check`). A finding names the file, the line and the rule, never the
// value.
//
// gitleaks is a program of its own, not an npm package. Where it is not
// installed the check says so and passes, so a site builds with pnpm alone;
// the workflow check.yml installs it, so GitHub always looks.
//
// Its rule for any long value beside the word "key" is off: it reported
// citation keys, checksums and test values and no secret. What stays knows a
// provider's format, so a password in a plain variable is not found.
//
// A value that is no secret: the comment gitleaks:allow on its line, or a
// line <file>:<rule>:<line> in .gitleaksignore, with the reason above it.
//
// Part of the template: do not edit in a site.

import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const CONFIG = '[extend]\nuseDefault = true\ndisabledRules = ["generic-api-key"]\n';
const MAX_BYTES = 2_000_000;

if (spawnSync("gitleaks", ["version"]).error) {
	console.log("check-secrets: skipped, gitleaks is not installed (brew install gitleaks)");
	process.exit(0);
}

let listed;
try {
	listed = execFileSync("git", ["ls-files", "-z", "-co", "--exclude-standard"], { encoding: "utf8", stdio: "pipe" });
} catch {
	console.log("check-secrets: skipped, not a git repository");
	process.exit(0);
}

// gitleaks reads a directory whole, node_modules included, and takes no list
// of files: what git tracks or would add is copied for it.
const scratch = mkdtempSync(join(tmpdir(), "check-secrets-"));
let result;
let findings = [];
try {
	const copy = join(scratch, "files");
	mkdirSync(copy);
	for (const file of new Set(listed.split("\0").filter(Boolean))) {
		const stat = lstatSync(file, { throwIfNoEntry: false });
		if (!stat?.isFile() || stat.size > MAX_BYTES) continue;
		mkdirSync(dirname(join(copy, file)), { recursive: true });
		copyFileSync(file, join(copy, file));
	}
	const report = join(scratch, "report.json");
	result = spawnSync(
		"gitleaks",
		["dir", ".", "--no-banner", "--redact", "--log-level=error", "--report-format=json", `--report-path=${report}`],
		{ cwd: copy, env: { ...process.env, GITLEAKS_CONFIG_TOML: CONFIG }, stdio: "inherit" },
	);
	if (lstatSync(report, { throwIfNoEntry: false })) findings = JSON.parse(readFileSync(report, "utf8"));
} finally {
	rmSync(scratch, { recursive: true, force: true });
}

for (const { File, StartLine, RuleID } of findings) console.error(`${File}:${StartLine}  ${RuleID}`);
if (result.status !== 0) {
	console.error("check-secrets: take the value out, and revoke it if it was ever committed or pushed");
	process.exit(1);
}
console.log("check-secrets: no key or token");
