// The site's text in every language, by locale.
import type { Locale } from "../i18n/locales";
import { type Copy, de } from "./de";
import { en } from "./en";

export const copy: Record<Locale, Copy> = { de, en };
export type { Copy };
