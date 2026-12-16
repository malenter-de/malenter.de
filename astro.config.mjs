// @ts-check
import { defineConfig } from "astro/config";

// Which look the build shows: src/styles/theme.css, or with LOOK=<name>
// in the environment src/styles/looks/<name>.css, to put two looks side by
// side as drafts (docs/development/look.md). The cast spares the site a
// package of Node types for this one line.
const env = /** @type {Record<"process", Record<"env", Record<string, string | undefined>>>} */ (
	/** @type {unknown} */ (globalThis)
).process.env;
const look = env.LOOK ? `/src/styles/looks/${env.LOOK}.css` : "/src/styles/theme.css";

// Optional overlay hook: a site or overlay (such as arbo_site_kit) may ship
// astro.plugins.mjs exporting `vitePlugins` (e.g. Tailwind CSS 4) without
// taking ownership of this template file.
let extraVitePlugins = [];
try {
	const pluginsPath = "./astro.plugins.mjs";
	const mod = await import(/* @vite-ignore */ pluginsPath);
	extraVitePlugins = mod.vitePlugins ?? [];
} catch {}

// https://astro.build/config
export default defineConfig({
	// Production URL: canonical addresses, hreflang, sitemap, robots.txt and
	// the host rule of dist/.htaccess are built from it. A preview is built
	// for its own address with SITE_URL in the environment
	// (docs/development/deploy.md).
	site: env.SITE_URL || "https://malenter.de",

	// Astro 7 defaults to "jsx", which drops the whitespace between inline
	// expressions ("24354Rieseby"); keep the Astro 6 behaviour.
	compressHTML: true,

	// "@look" is what the layout imports for typeface and colours
	vite: {
		plugins: extraVitePlugins,
		resolve: { alias: { "@look": look } },
	},
});
