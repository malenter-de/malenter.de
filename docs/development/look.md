# Look: typeface and colours

Everything a style guide would name is in **`src/styles/theme.css`**: the
font files and families, every colour, the text size, the corner radius.
The rest of the site names custom properties (`var(--ink)`), never a colour
or a typeface. `scripts/check-rules.mjs` holds the site to that.

- **Light and dark:** each colour has a value on `:root` and one on
  `:root[data-theme="dark"]` under the same name. A colour that is the
  same in both is still a property. `ThemeScript.astro` sets the theme,
  `ThemeToggle.astro` is the button; without script the page is light.
- **Light is the default.** A visitor sees dark only after choosing it
  with the button; the device's setting is not followed (Kyell,
  2026-12-06). **Why:** the owner approves one look, and that is the one
  every first visit shows; the same rule keeps German the default language.
- **Contrast:** text on its ground reaches 4.5:1 in both themes (3:1 for
  text of 24 px and more), links are told from text by more than colour.
  Each look file declares its pairs in a comment, one per line —
  `@contrast --ink on --ground`, with a number after it for another ratio
  (`@contrast --title on --band 3`) — and `scripts/check-rules.mjs`
  computes each in the light and the dark version. A new text colour gets
  its line; the check reads hex and `rgb()` values, and wants a solid
  ground.
- **Fonts** are files in `src/assets/fonts/` with their licence beside
  them, named by `@font-face` at the top of `theme.css`. Nothing is loaded
  from another origin.
- **The names are the site's.** The template's core needs only `--focus`
  (the keyboard's outline) and `--header-height` (what a jump target must
  clear under a header that stays in the window).

## A second look, to show beside the first

Copy `theme.css` to `src/styles/looks/<name>.css` and change it there.
`LOOK=<name> pnpm build` (or `just draft "Entwurf B" out.html <name>`)
builds the site with that file in place of `theme.css`; the other look is
not in the output. When a look is chosen, it becomes `theme.css` and the
`looks/` file goes.

A look changes typeface and colours. A different structure (one page
instead of several, another start page) is a different set of views and
routes: keep it on a branch until one is chosen.
