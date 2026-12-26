// /en/llms.txt: the English version of src/pages/llms.txt.ts, built the
// same way from the facts and the English text. It covers what the German
// one covers and nothing more.
import type { APIRoute } from "astro";
import { en as t } from "../../copy/en";
import { site } from "../../data/site";
import { routes } from "../../i18n/routes";

export const GET: APIRoute = ({ site: origin }) => {
	const url = (path: string) => new URL(path, origin).href;
	const plans = [...t.plans.items, t.plans.participation, t.plans.data]
		.map((item) => `- ${item.title}: ${item.text}`)
		.join("\n");
	const parts = [
		{ ...t.live.budget, url: site.budget.en },
		{ ...t.live.elections, url: site.elections.en },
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

## Pages

- [Start page](${url(routes.home.en)})
- [Legal notice](${url(routes.imprint.en)})
- [Privacy](${url(routes.privacy.en)})
- [Accessibility](${url(routes.accessibility.en)})
- [Deutsche Fassung dieses Textes](${url("/llms.txt")})
`;

	return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
