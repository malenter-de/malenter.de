// /llms.txt: the site as one short Markdown text, for AI agents that answer
// someone looking for what the site offers (the llmstxt.org convention).
// Written at build time from the facts and the German text, so it says
// what the pages say. The English version is src/pages/en/llms.txt.ts: a
// change to what this text covers is made there too.
import type { APIRoute } from "astro";
import { de as t } from "../copy/de";
import { site } from "../data/site";
import { routes } from "../i18n/routes";

export const GET: APIRoute = ({ site: origin }) => {
	const url = (path: string) => new URL(path, origin).href;
	const plans = [...t.plans.items, t.plans.participation, t.plans.data]
		.map((item) => `- ${item.title}: ${item.text}`)
		.join("\n");
	const parts = [
		{ ...t.live.budget, url: site.budget.de },
		{ ...t.live.elections, url: site.elections.de },
	]
		.map((part) => `- ${part.title}: ${part.text} ${part.url}`)
		.concat(`- ${t.live.soon}: ${t.live.calendar.title}. ${t.live.calendar.text}`)
		.join("\n");

	const text = `# ${site.name} – ${t.tagline}

> ${t.meta.description}

${t.footer.note}

${t.principles.lede} ${site.github}

## ${t.live.statement} (${t.live.status})

${t.live.text}

${parts}

${t.live.disclaimer.title}: ${t.live.disclaimer.text}

${t.live.feedback.title} ${t.live.feedback.text} ${site.email}, ${site.platformGithub}/issues

## ${t.cooperation.statement}

${t.cooperation.paragraphs.join("\n\n")}

${t.cooperation.offer.text}

## ${t.openly.title}

${t.openly.items.map((item) => `- ${item.term}: ${item.text}`).join("\n")}

${t.footer.imprint}: ${site.owner}, ${site.street}, ${site.zip} ${site.city}, ${site.email}

## ${t.plans.statement}

${t.plans.lede}

${plans}

## Seiten

- [Startseite](${url(routes.home.de)})
- [Impressum](${url(routes.imprint.de)})
- [Datenschutz](${url(routes.privacy.de)})
- [Barrierefreiheit](${url(routes.accessibility.de)})
- [English version of this text](${url(`${routes.home.en}llms.txt`)})
`;

	return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
