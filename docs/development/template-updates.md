# Template updates

This site was rendered from the `copier_site_plain` template;
`.copier-answers.yml` records the release and the answers and is written by
copier only. This page is the template's own and arrives with every update.

`just update-template` runs `copier update` from the release recorded there
to the newest one, then `pnpm install`. Commit first: it refuses a dirty
tree, so the update is one reviewable diff. Review `git diff`, resolve any
`<<<<<<<` markers, run `just check`, commit.

## Who owns which file

| Class | Files | On update |
|---|---|---|
| **Template** | `src/core/`, `scripts/`, `docs/development/`, `justfile`, `biome.jsonc`, `start-windows.cmd`, `.github/workflows/`, `tsconfig.json`, `.gitattributes` | the template's version arrives; keep them unedited here |
| **Merged** | `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `astro.config.mjs`, `.gitignore` | 3-way merge: the template's lines arrive, this site's edits stay; a clash is marked inline |
| **Site** | everything else: `src/copy/`, `src/data/`, `src/i18n/`, `src/styles/`, `src/layouts/`, `src/components/`, `src/views/`, `src/pages/`, `src/assets/`, `public/`, `local.just`, `AGENTS.md`, `README.md` | never touched; a file deleted here stays deleted |

The site class has one owner, the `_exclude` block in the template's
`copier.yml`; this table follows it.

## Rules

- A fix to a template or merged file belongs in the template, as its own
  commit there; this site gets it with the next release. **Why:** a fix
  made only here is lost with the next update, and the other sites never
  get it.
- A site's own recipes go into `local.just`, its own script into a new
  file under `scripts/` whose name the template does not use.
- A lockfile clash: take the template's `pnpm-lock.yaml`, then
  `pnpm install` adds this site's own packages back from `package.json`.
- Never `copier update --vcs-ref` an untagged template state: the answers
  file then records a version the next update cannot resolve.
