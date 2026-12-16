// The favicon as the 180 px picture a phone puts on its home screen and a
// browser into its list of tabs: public/favicon.svg, drawn once at build.
// A site switches it on with one page file, src/pages/apple-touch-icon.png.ts:
//
//     export { touchIcon as GET } from "../core/touch-icon";
//
// and <Head> then names it. A see-through favicon stands on white here: a
// phone would put it on black.
//
// Part of the template (src/core/): do not edit in a site.
import type { APIRoute } from "astro";
import sharp from "sharp";
import favicon from "../../public/favicon.svg?raw";

export const touchIcon: APIRoute = async () => {
	const picture = await sharp(new TextEncoder().encode(favicon), { density: 400 })
		.resize(180, 180, { fit: "contain", background: "#ffffff" })
		.flatten({ background: "#ffffff" })
		.png()
		.toBuffer();
	return new Response(new Uint8Array(picture), { headers: { "Content-Type": "image/png" } });
};
