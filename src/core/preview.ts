// The picture a shared link shows (og:image): 1200 × 630, the size the
// networks and messengers cut to anyway, taken from the middle of a photo
// of src/assets/. In a layout or page:
//
//     const image = await previewImage(photo, Astro.site);
//     <Head image={image} … />
//
// Part of the template (src/core/): do not edit in a site.

import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

/** The absolute address of the photo as a 1200 × 630 JPEG. */
export async function previewImage(photo: ImageMetadata, site: URL | undefined): Promise<string> {
	const { src } = await getImage({ src: photo, width: 1200, height: 630, fit: "cover", format: "jpg" });
	return new URL(src, site).href;
}
