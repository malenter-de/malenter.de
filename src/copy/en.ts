// The English text of the site, British English. Written from what the
// German text says, not word for word, and it says nothing the German does
// not. It must fill the shape of de.ts: a missing text stops the build.

import type { Copy } from "./de";

export const en: Copy = {
	meta: {
		title: "Malenter – open information for Malente and its villages",
		description:
			"An independent, non-profit open-source project in the making: the budget, council meetings, local dates, residents' participation and environmental data of Malente – in one place, free of charge and clearly explained.",
	},
	ui: {
		skip: "Skip to content",
		mainNav: "Main navigation",
		languageNav: "Language",
		themeToggle: "Switch between light and dark view",
	},
	tagline: "Open information for Malente",
	sections: {
		idea: { id: "idea", label: "The idea" },
		plans: { id: "plans", label: "What is coming" },
		principles: { id: "principles", label: "Principles" },
		cooperation: { id: "cooperation", label: "Cooperation" },
	},
	hero: {
		status: "In the making",
		eyebrow: "Bad Malente-Gremsmühlen and the villages around it",
		titleLead: "What happens in Malente –",
		titleAccent: "open and easy to follow.",
		lede: "Malenter brings together what is scattered today: the municipal budget, the council meetings, the local calendar and data about our lakes and our environment. Free of charge, with no subscription and no social media account, as an open project anyone can contribute to.",
		cta: "What is coming",
		imageAlt: "Aerial view in spring: lakes, woods, fields and villages around Malente under a blue sky",
	},
	idea: {
		statement: "Much of it is public – but hard to find.",
		paragraphs: [
			"Budgets sit in the council information system as long PDF files. Dates, decisions and news are spread across notice boards, paywalled newspapers and Facebook groups. Anyone who wants to know what is being decided locally has to go looking.",
			"And where data is openly available, on water levels or drinking water quality for instance, the explanation is usually missing: what does this value mean, what can it be compared with, is it good or bad?",
		],
		imageAlt: "Snow-covered houses and gardens between two lakes, seen from the air in winter",
	},
	plans: {
		statement: "Seven things, in one place.",
		lede: "The site grows step by step. This is the plan:",
		planned: "planned",
		items: [
			{
				label: "Budget",
				title: "Open budget",
				text: "On haushalt.malenter.de: the municipality's income and spending across every budget year, clearly presented, as charts and with an explanation of where the money goes. Every figure also as open data, to download and through a modern API.",
			},
			{
				label: "Elections",
				title: "Election results",
				text: "On wahlen.malenter.de: the results of every election since 2020 for Malente, at every level from the municipality through district and state to federal and European. Clear, comparable over the years and as open data with an API.",
			},
			{
				label: "Council",
				title: "Council meetings and minutes",
				text: "Making the meetings of the municipal council and its committees easier to follow: what is on the agenda, explained clearly in advance, and decisions and minutes briefly summarised afterwards. We push for standing orders that allow the meetings to be streamed live and recordings to be published.",
			},
			{
				label: "Calendar",
				title: "Malenter calendar",
				text: "Meetings, events and deadlines from Malente and its villages in one calendar. We gather dates from public sources, an AI suggests them, and a person checks every entry before it appears. To subscribe to on your phone: separately for politics and the town hall, for events, and for each village.",
			},
			{
				label: "Voices",
				title: "Voices from local politics",
				text: "Contributions from the parties, the council and residents in a blog format, side by side and open to every side.",
			},
		],
		participation: {
			label: "Participation",
			title: "Residents' participation",
			text: "On single topics we inform thoroughly, with sources and the arguments of every side. Residents can give their opinion, take part in polls and back concerns with their signature. We hand the results over to the municipal council.",
			note: "Malenter has no power to decide and wants none: decisions stay with the municipal council. The platform makes heard what moves people locally and carries it to where decisions are made.",
		},
		data: {
			label: "Environment & open data",
			title: "Environmental data from the region, explained",
			text: "On umwelt.malenter.de: waters and lake levels, drinking water, biodiversity, climate and whatever else matters here locally. An open data portal with an API and downloads, and at the same time a clear and attractive presentation: where each dataset comes from, what it measures and how to read it. A number without context helps no one.",
			imageAlt: "A kingfisher perched on a reed stem in front of a snow-covered jetty by the water",
		},
	},
	suggest: {
		title: "What are you missing?",
		text: "Looking for information about Malente and cannot find it? Data that exists only as a PDF, on paper or not publicly at all? Or an idea for what malenter.de should offer next? Write to us. Your suggestions help decide what comes next.",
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
				text: "All of the code is free software on GitHub. The prepared data comes as downloads and through modern, documented APIs, free to reuse, by other municipalities, by research and in applications of your own.",
			},
			{
				title: "Free of charge, no adverts",
				text: "Free to read, with no subscription, no sign-up and no advertising. For everyone who lives in Malente and everyone interested in it.",
			},
			{
				title: "Independent and non-partisan",
				text: "Not a service of the municipality or of any party, but a non-profit project by people from Malente for people from Malente.",
			},
		],
		contribute: {
			title: "Contributions welcome",
			text: "Code, data, texts, ideas or a bug you found: contributions are welcome on GitHub.",
			cta: "Contribute on GitHub",
		},
	},
	cooperation: {
		statement: "Closing a gap – and then making way.",
		paragraphs: [
			"Malenter exists because there is a gap today: the budget is published only as a PDF, decisions sit in the council information system, data is online without explanation. A PDF is tedious for residents to read and next to useless for computers to process.",
			"Every part of the platform is therefore meant as a bridge. As soon as the municipality or another public body offers something itself, openly, machine-readably and clearly explained, we link to it and retire our part. That would be our greatest success.",
		],
		offer: {
			title: "Open to cooperation",
			text: "We are glad to work with the municipality of Malente, the district of Ostholstein and other public bodies, and we help to carry ideas, code and data from malenter.de over into public digital services. The open licences make that possible without obstacles.",
		},
	},
	openly: {
		title: "In the open: where and how we work",
		items: [
			{
				term: "Website",
				text: "Static pages built with Astro, hosted by ALL-INKL.COM in Germany.",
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
				text: "Where an AI helps, for instance in suggesting dates, a person checks the result before it appears. We say where AI is in use.",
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
		note: "Malenter is an independent, non-profit open-source project in the making. It is not a service of the municipality of Malente.",
		status: "As of December 2026 · the site is being built",
		imprint: "Legal notice",
		responsible: "Responsible",
		privacy: "Privacy",
		email: "E-mail",
		license: "Code: MIT · texts and data: CC BY 4.0",
		source: "Source code on GitHub",
	},
};
