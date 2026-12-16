# Accessibility: the ground rules

The aim is WCAG 2.2 AA. `src/core/core.css` and the core components carry
the mechanical part; the rest is how pages are written.

- **One `<h1>` per page**, headings in order without gaps; a section's
  small label is a heading too if it names the section.
- **Landmarks:** `<header>`, `<nav aria-label>`, `<main id="main">`,
  `<footer>`. The first focusable element is the skip link to `#main`.
- **Everything works by keyboard**, and the focus is always visible
  (`:focus-visible` in `core.css`, colour `--focus`).
- **Targets** are at least 24 × 24 px, the main ones 44 px.
- **Text** is 18 px by default and scales with the browser's setting; no
  text in images; lines of running text stay under about 70 characters.
- **Contrast** 4.5:1 in both themes; the pairs are declared in the look
  file and checked (`look.md`).
- **Images:** `alt` says what the image shows to someone who cannot see
  it; a decorative one has `alt=""`. Width and height are set (Astro's
  `<Image>` does it), so nothing jumps while loading.
- **Links say where they lead**: no "here", no bare address read aloud
  letter by letter where a name will do. `tel:` and `mailto:` links open
  the visitor's own phone and mail program.
- **Language:** `<html lang>` per page, `lang` on a passage in another
  language.
- **Motion:** none that the content needs; `prefers-reduced-motion` turns
  off what there is.
- **No horizontal scrolling at 320 px.** Look at every change at desktop
  width and at 375 px, in both themes.

## What a machine checks, and what it cannot

`just check` reads the built pages (`scripts/check-dist.mjs`): one `<h1>`,
`lang`, `alt` on every image, and the contrast of the declared colour
pairs. `just check-browser` opens every page in a browser, in each
language and theme, at 320, 375 and 1280 px (`scripts/check-browser.mjs`;
GitHub runs it on every push): nothing may be wider than the window, and
the axe-core scan of WCAG 2.2 A and AA may find nothing. It needs a
Chrome, Chromium or Edge on the machine.

A finding names the page, the rule, the first place and where it was
seen. The ones that come up:

| Finding | Answer |
|---|---|
| `wider than the window: <element>` | The element named does not shrink: a fixed width, a long word or address without a break, a table. Let it wrap or scroll inside its own box. |
| `color-contrast` | A text colour on a ground the look file does not declare as a pair, or text on a photo. Fix the colour in `theme.css` and add the pair there. |
| `label-content-name-mismatch` | An `aria-label` that does not contain the text the element shows. Drop the label, or begin it with the visible text. |
| `link-name`, `button-name`, `image-alt` | Something to click or see without a name: give it text, or `alt`. |
| `Executing inline script violates … Content Security Policy` | A script the server will refuse: an `onclick=` attribute, or a script added after the build. Scripts belong in a component's `<script>`. |

A scan finds what can be measured, and much of the standard cannot be.
The rest is a pass by hand before going live (`go-live.md`): every
page by keyboard alone, the main path with a screen reader, the page at
200 % zoom.
