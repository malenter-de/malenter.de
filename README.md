# malenter.de

Open information for Malente and its villages: the municipal budget,
council meetings, the local calendar, voices from local politics and
open environmental data from the region, each explained in context. An
independent, non-commercial, free and open-source project; this repository
holds the website, in German and English. A static site built with
[Astro](https://astro.build); the build output in `dist/` is plain HTML,
CSS and images for any webspace.

It presents the first application, the open budget at
[haushalt.malenter.de](https://haushalt.malenter.de), and the ideas behind it,
and holds the legal notice, the privacy and the accessibility statement of both.

## Contributing

Code, data, texts, ideas and bug reports are welcome as issues and pull
requests on GitHub. The rules for working in the repository are in
[AGENTS.md](AGENTS.md).

## Licence

- **Code:** [MIT](LICENSE).
- **Texts and data:** [Creative Commons Attribution 4.0 International](LICENSE-CC-BY-4.0)
  (CC BY 4.0).
- **Photos** in `src/assets/`: © Kyell Jensen, all rights reserved; they
  fall under neither licence.

## Working on it

pnpm is the only tool to install. It fetches the Node version pinned in
`package.json` and the five packages pinned in `pnpm-lock.yaml`; nothing
else on the machine is used, and a Node already installed is ignored.

```bash
pnpm install --frozen-lockfile   # once, and after every update of the repository
pnpm dev                         # the site at http://localhost:4321, reloading on save
pnpm check                       # the gate: format and lint, house rules, type check, build, checks on the result
pnpm fix                         # format every file and apply the linter's safe fixes
pnpm check:browser               # every page in a browser, three widths, both themes (needs a Chrome)
pnpm build                       # write dist/, the files for the webspace
pnpm draft                       # the whole site as one HTML file, to send as a draft
```

Where `just` is installed, `just --list` shows the same commands as recipes.

### On Windows 11

1. Get the folder. On the repository's GitHub page, signed in with an
   account that was invited to it: **Code → Download ZIP**, then extract
   the ZIP. (With Git installed, `git clone` and later `git pull` do the
   same and keep the folder current.)
2. Double-click **`start-windows.cmd`** in the folder. It installs pnpm
   through winget if it is missing, lets pnpm fetch Node and the packages
   into the folder, and opens the site in the browser. Closing its window
   stops the site.

   For a file from a downloaded ZIP, Windows asks once whether to run it:
   **More info → Run anyway**.

To write the finished site to `dist\` instead, run
`start-windows.cmd build` in a Terminal opened in the folder.

Whether this still works is checked by hand, not on every change:
`just check-windows` starts the `windows` workflow on GitHub, which runs
the script on a clean Windows machine (winget, the install and `build`;
not the browser and not a Windows 11 desktop).

## Changing the look or a text

- **Another typeface or other colours:** `src/styles/theme.css`. Every
  colour has a light and a dark value under the same name.
- **Another sentence:** `src/copy/de.ts`, and the same line in `en.ts`. The
  build stops when a text exists in one language only.
- **Another phone number or address:** `src/data/site.ts`, once for both
  languages and every page.

## Where things are

| Path | Holds |
|---|---|
| `src/styles/theme.css` | Typeface and colours, each colour in a light and a dark value |
| `src/copy/` | Every sentence, one file per language |
| `src/data/site.ts` | The facts, the same in every language |
| `src/pages/` | One file per page and language; the file name is the address. The legal texts are written here |
| `src/views/` | The pages' structure, once for all languages |
| `src/i18n/` | The languages and the table of every page's address in each |
| `src/layouts/`, `src/components/` | The frame every page shares, and its parts |
| `src/core/`, `scripts/`, `docs/development/` | The template's part: language mechanics, light/dark, head tags, draft export, the gate, and how each works |
| `public/` | Copied as it is: the icon, the Apache rules |

## Publishing

`just deploy`, or **Actions → deploy → Run workflow** on GitHub:
[docs/development/deploy.md](docs/development/deploy.md). A version of the
site at a password-protected address, before it is live, is
`just deploy-preview <version>` (the same page, "A preview").
