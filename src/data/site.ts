// Facts every page shares, the same in every language. What the site says
// is text and lives in src/copy/. A fact changes here and nowhere else:
// pages, schema.org data and llms.txt all read this file.

export const site = {
	name: "Malenter",
	place: "Malente",
	region: "Schleswig-Holstein",
	github: "https://github.com/kyellsen/malenter.de",
	// The person responsible under § 5 DDG and § 18 MStV (the legal notice)
	owner: "Kyell Jensen",
	street: "Lindenweg 4",
	zip: "23714",
	city: "Timmdorf",
} as const;
