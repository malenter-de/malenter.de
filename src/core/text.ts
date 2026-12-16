// Small helpers for the site's text.
//
// Part of the template (src/core/): do not edit in a site.

/** "a, b and c": a list as part of a sentence, with the language's "and". */
export function sentenceList(items: readonly string[], and: string): string {
	if (items.length < 2) return items.join("");
	return `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;
}

/** Fill "{name}" placeholders: fill("Open {address}", { address: "…" }). */
export function fill(text: string, values: Record<string, string | number>): string {
	return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
