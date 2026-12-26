// Facts every page shares, the same in every language. What the site says
// is text and lives in src/copy/. A fact changes here and nowhere else:
// pages, schema.org data and llms.txt all read this file.

export const site = {
	name: "Malenter",
	place: "Malente",
	region: "Schleswig-Holstein",
	github: "https://github.com/malenter-de/malenter.de",
	// The first application of the platform, live as a prototype since
	// 2026-12-17; its code, and where mistakes in its figures are reported
	budget: { de: "https://haushalt.malenter.de/", en: "https://haushalt.malenter.de/en/" },
	// Live as a prototype since 2026-12-26
	elections: { de: "https://wahlen.malenter.de/", en: "https://wahlen.malenter.de/en/" },
	// Not online yet; reverting the commit that wrote this line presents it
	calendar: { de: "https://kalender.malenter.de/", en: "https://kalender.malenter.de/en/" },
	platformGithub: "https://github.com/malenter-de/malenter_platform",
	// The person responsible under § 5 DDG and § 18 MStV (the legal notice)
	owner: "Kyell Jensen",
	street: "Lindenweg 4",
	zip: "23714",
	city: "Timmdorf",
	// A forward at All-Inkl to Kyell's own address (all_inkl, mailforwards.yml)
	email: "malenter@kyelljensen.de",
} as const;
