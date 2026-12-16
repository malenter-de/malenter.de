// Facts every page shares, the same in every language. What the site says
// is text and lives in src/copy/. A fact changes here and nowhere else:
// pages, schema.org data and llms.txt all read this file.

export const site = {
	name: "Malenter",
	// TODO(launch): TEMPORARY since 2026-12-16, by Kyell's decision. Online,
	// but not yet to be found: every page says noindex, robots.txt turns
	// every crawler away and public/.htaccess sends X-Robots-Tag. At launch
	// set this to false and remove the X-Robots-Tag block from
	// public/.htaccess (AGENTS.md, "Before the site goes live").
	prelaunch: true,
	place: "Malente",
	region: "Schleswig-Holstein",
	github: "https://github.com/malenter-de/malenter.de",
	// The person responsible under § 5 DDG and § 18 MStV (the legal notice)
	owner: "Kyell Jensen",
	street: "Lindenweg 4",
	zip: "23714",
	city: "Timmdorf",
	// A forward at All-Inkl to Kyell's own address (all_inkl, mailforwards.yml)
	email: "malenter@kyelljensen.de",
} as const;
