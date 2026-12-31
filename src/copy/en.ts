// The English text of the site, British English. Written from what the
// German text says, not word for word, and it says nothing the German does
// not. It must fill the shape of de.ts: a missing text stops the build.

import type { Copy } from "./de";

export const en: Copy = {
	meta: {
		title: "Malenter – open information for Malente and its villages",
		description:
			"An independent, non-commercial open-source project for Malente: the open budget, election results and a calendar are online as prototypes. Further ideas – council meetings, participation and environmental data – are on the roadmap. Free of charge and clearly explained.",
	},
	ui: {
		skip: "Skip to content",
		mainNav: "Main navigation",
		languageNav: "Language",
		themeToggle: "Switch between light and dark view",
	},
	tagline: "Open information for Malente",
	sections: {
		live: { id: "online", label: "Online now" },
		idea: { id: "idea", label: "The idea" },
		plans: { id: "ideas", label: "Roadmap" },
		principles: { id: "principles", label: "Principles" },
		cooperation: { id: "cooperation", label: "Cooperation" },
	},
	hero: {
		status: "Three parts online",
		eyebrow: "Bad Malente-Gremsmühlen and the villages around it",
		titleLead: "What happens in Malente –",
		titleAccent: "open and easy to follow.",
		lede: "Malenter prepares what the municipality and other bodies publish and brings it together in one place. The budget, election results and local dates are online already; council meetings and data about our lakes and our environment are planned as ideas. Free of charge, with no subscription and no social media account, as an open project anyone can contribute to.",
		cta: "What is online already",
		ctaPlans: "Ideas on the roadmap",
		imageAlt: "Aerial view in spring: lakes, woods, fields and villages around Malente under a blue sky",
	},
	live: {
		label: "Online now",
		status: "Prototype",
		statement: "Three parts are online.",
		text: "Budget, elections and dates: each part has an address of its own and names the source of everything it shows. All three are prototypes that keep growing.",
		budget: {
			id: "budget",
			label: "Budget",
			title: "Open budget",
			text: "The municipality's income and spending across the budget years, planned and actual: as charts, with explanations and a glossary. Every figure is also available as open data, to download and through a documented API.",
			cta: "Open haushalt.malenter.de",
		},
		elections: {
			id: "elections",
			label: "Elections",
			title: "Elections and results",
			text: "How Malente has voted since the 1970s: municipality, district, state, federal and European, often down to the polling district, and for the villages over the years. Along with the municipal council, the next election dates and direct votes. What is still missing is named.",
			cta: "Open wahlen.malenter.de",
		},
		calendar: {
			id: "calendar",
			label: "Calendar",
			title: "Malenter calendar",
			text: "Public dates from the municipality and its villages in one place: events, clubs and church services, council meetings to follow. As a list or a month, filtered by village and kind, every date with its source.",
			cta: "Open kalender.malenter.de",
		},
		disclaimer: {
			title: "Please note: still prototypes",
			text: "Figures and dates are read and checked automatically from public sources. We can make mistakes in doing so: individual details may be wrong, out of date or incomplete. Only the official documents, and for dates the organisers, are authoritative; we point to them throughout.",
		},
		feedback: {
			title: "Found a mistake? We are glad to hear from you.",
			text: "Noticed a wrong value or date, found an explanation unclear, or have an idea for what we should show next? Write to us. Every hint, correction and suggestion makes Malenter better.",
			mail: "Feedback by e-mail",
			mailSubject: "Feedback on Malenter",
			issue: "Report a mistake on GitHub",
		},
	},
	idea: {
		statement: "Much of it is public – but spread out.",
		paragraphs: [
			"The municipality publishes a great deal: budget plans, meeting papers and decisions are in the council information system, complete and in the form the law provides for. Local dates and news are spread across notice boards, newspapers and social media groups as well. Getting an overview takes some time.",
			"And where data is openly available, on water levels or drinking water quality for instance, some context often helps: what does this value mean, and what can it be compared with?",
		],
		imageAlt: "Snow-covered houses and gardens between two lakes, seen from the air in winter",
	},
	plans: {
		statement: "More ideas on the roadmap.",
		lede: "Malenter grows step by step. These ideas come next on the roadmap. None of them is built yet, and what comes of them, when and in what form, is open. Your feedback helps decide.",
		planned: "Idea",
		items: [
			{
				label: "Council",
				title: "Council meetings and decisions",
				text: "Making the meetings of the municipal council and its committees easier to follow: what is on the agenda, explained clearly in advance, and the decisions summarised factually afterwards, each with a link to the official papers in the council information system.",
			},
			{
				label: "Voices",
				title: "Voices from local politics",
				text: "Room for contributions from every parliamentary group, from the council and from residents, in a blog format: side by side on equal terms and open to every side.",
			},
		],
		participation: {
			label: "Participation",
			title: "Residents' participation",
			text: "Informing in a balanced way on single topics, with sources and the arguments of every side. Along with that, a way to give an opinion, take part in surveys and support concerns. The results would be public and open to everyone, the municipal council included.",
			note: "Malenter has no power to decide and wants none: decisions are made by the municipal council, and rightly so. Participation on malenter.de would add to the existing ways, not replace them.",
		},
		data: {
			label: "Environment & open data",
			title: "Environmental data from the region, explained",
			text: "For instance on umwelt.malenter.de: waters and lake levels, drinking water, biodiversity, climate and whatever else matters here locally. An open data portal with an API and downloads, and at the same time a clear and attractive presentation: where each dataset comes from, what it measures and how to read it. A number without context helps no one.",
			imageAlt: "A kingfisher perched on a reed stem in front of a snow-covered jetty by the water",
		},
	},
	suggest: {
		title: "What are you missing?",
		text: "Looking for information about Malente and cannot find it? Or an idea for what malenter.de should offer next? Write to us. Your suggestions help decide what comes next.",
		mail: "Suggest by e-mail",
		mailSubject: "Suggestion for malenter.de",
		issue: "Suggest on GitHub",
	},
	principles: {
		statement: "Transparent, open, free of charge.",
		lede: "Malenter is an open-source project: the code is public on GitHub, and the prepared data is open data. Anyone can see how it is made, and help build it.",
		items: [
			{
				title: "Transparent",
				text: "Every figure gets its source, its context and an interpretation you can follow without expert knowledge. How the site calculates is open in the code.",
			},
			{
				title: "Open source and open data",
				text: "All of the code is free software on GitHub. The prepared data comes as downloads and through documented APIs, free to reuse, by other municipalities, by research and in applications of your own.",
			},
			{
				title: "Free of charge, no adverts",
				text: "Free to read, with no subscription, no sign-up and no advertising. For everyone who lives in Malente and everyone interested in it.",
			},
			{
				title: "Independent and non-partisan",
				text: "Not a service of the municipality or of any party, but a non-commercial project by people from Malente for people from Malente. We do not judge decisions and give no political recommendations: we prepare what is public, so that everyone can form their own view.",
			},
		],
		contribute: {
			title: "Contributions welcome",
			text: "Code, data, texts, ideas or a bug you found: contributions are welcome on GitHub.",
			cta: "Contribute on GitHub",
		},
	},
	cooperation: {
		statement: "Adding to what exists – and gladly making way.",
		paragraphs: [
			"The municipality already publishes its budget, its decisions and much of its data. Malenter builds on that: we additionally prepare these publications so that they are quick to take in on screen and can be processed by computers too.",
			"Every part of the platform is therefore meant as an addition. Should the municipality or another public body offer something comparable itself, we will gladly link to it and retire our part. That would be a fine success for us.",
		],
		offer: {
			title: "Open to cooperation",
			text: "We are glad to work with the municipality of Malente, the district of Ostholstein and other public bodies, wherever that is wanted. Ideas, code and data from malenter.de may be taken over freely; the open licences make that possible without obstacles.",
		},
	},
	openly: {
		title: "In the open: where and how we work",
		items: [
			{
				term: "Websites",
				text: "This site, the open budget, the elections and the calendar are static pages built with Astro and hosted by ALL-INKL.COM in Germany.",
			},
			{
				term: "Domain and DNS",
				text: "With Hetzner Online GmbH in Germany.",
			},
			{
				term: "Interactive parts",
				text: "Planned on a server of our own at Hetzner in Helsinki (Finland, EU).",
			},
			{
				term: "Artificial intelligence",
				text: "Where an AI is to help in future, for instance in suggesting dates, a person checks the result before it appears. We say where AI is in use.",
			},
			{
				term: "Development",
				text: "In public on GitHub, where every change can be traced. Code under the MIT licence, texts and data under CC BY 4.0.",
			},
			{
				term: "Visitor data",
				text: "No cookies, no tracking, no third-party content. Details in the privacy statement.",
			},
		],
	},
	footer: {
		note: "Malenter is an independent, non-commercial open-source project in the making. It is not a service of the municipality of Malente.",
		status: "As of December 2026 · budget, elections and calendar are online, further parts are ideas",
		imprint: "Legal notice",
		responsible: "Responsible",
		privacy: "Privacy",
		accessibility: "Accessibility",
		imprintPage: "Legal notice as a page",
		email: "E-mail",
		license: "Code: MIT · texts and data: CC BY 4.0",
		budget: "Open budget: haushalt.malenter.de (prototype)",
		elections: "Elections: wahlen.malenter.de (prototype)",
		calendar: "Calendar: kalender.malenter.de (prototype)",
		source: "Source code on GitHub",
	},
};
