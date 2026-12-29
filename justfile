# Site justfile, from the copier_site_plain template.
#
# Every recipe is one pnpm script from package.json, so the site builds the
# same way with or without just: pnpm is the only tool it needs, and pnpm
# fetches the pinned Node itself. This file belongs to the template and
# changes with `just update-template`; the site's own recipes go into
# local.just, imported below.
#
# Homebrew carries pnpm and copier on Kyell's machines and is appended,
# never prepended, to PATH.

import? 'local.just'

export PATH := env_var('PATH') + ":/home/linuxbrew/.linuxbrew/bin"

# Show all recipes
default:
    @just --list --unsorted

# Install the locked dependencies and the pinned Node, and wire the commit hook
[group('setup')]
setup:
    pnpm install --frozen-lockfile
    @if [ -d .git ]; then git config core.hooksPath scripts/git-hooks && echo "✅ the gate runs before every commit (scripts/git-hooks/pre-commit)"; fi

# Start the dev server at http://localhost:4321
[group('daily')]
dev:
    pnpm dev

alias c := check

# The gate: format and lint, house rules, keys and tokens, type check, build, then the checks on what was built (links, headings, weight)
[group('daily')]
check:
    pnpm check

# Format every file and apply the linter's safe fixes (Biome); then `just check`
[group('daily')]
fix:
    pnpm fix

# The built site in a browser: every page, language, theme and width (overflow, accessibility scan)
[group('daily')]
check-browser:
    pnpm check:browser

# Build the site into dist/ (what goes onto the webspace)
[group('daily')]
build:
    pnpm build

# Serve dist/ as built, at http://localhost:4321
[group('daily')]
preview:
    pnpm preview

# Pack the built site into one HTML file to send as a draft; look="<name>" builds src/styles/looks/<name>.css
[group('daily')]
draft label="Entwurf" out=".tmp/entwurf.html" look="":
    LOOK="{{ look }}" pnpm draft "{{ label }}" "{{ out }}"

# Has a locked package a known vulnerability? Asks the npm registry; not part of check, since an advisory appears without a commit (audit.yml runs it weekly)
[group('plumbing')]
audit:
    pnpm audit

# What CI runs: the gate, then the browser pass over what the gate built (a static site has no unit tests: the checks read what was built)
[group('plumbing')]
ci: check
    pnpm exec node scripts/check-browser.mjs

# Would the site still build on Windows? Start the windows workflow on GitHub for the pushed branch you are on: by hand, before a handover
[group('plumbing')]
check-windows:
    gh workflow run windows.yml --ref "$(git branch --show-current)"
    @echo "started — follow it with: gh run watch"

# Publish: start the deploy workflow on GitHub for the pushed main branch; smoke=false while the domain points elsewhere (docs/development/deploy.md)
[group('plumbing')]
deploy smoke="true":
    gh workflow run deploy.yml --ref main -f to=live -f smoke={{ smoke }}
    @echo "started — follow it with: gh run watch"

# Show one version of preview.json at its password-protected address: the deploy workflow for the pushed branch you are on
[group('plumbing')]
deploy-preview version smoke="true":
    gh workflow run deploy.yml --ref "$(git branch --show-current)" -f to=preview -f version={{ version }} -f smoke={{ smoke }}
    @echo "started — follow it with: gh run watch"

# Ask the live site whether it answers as it should (https, old addresses, headers); only reads
[group('plumbing')]
smoke *address:
    pnpm smoke {{ address }}

# Pull the newest template release (copier update, tag to tag); needs a clean tree
[group('plumbing')]
update-template *args:
    #!/usr/bin/env bash
    set -euo pipefail
    if [ -n "$(git status --porcelain)" ]; then
      echo "❌ the working tree is not clean — commit first, so the update is one reviewable diff" >&2
      exit 1
    fi
    copier update --skip-answered --conflict inline {{ args }}
    pnpm install
    echo "✅ updated — review 'git diff', resolve any <<<<<<< markers, then 'just check'"

# Remove build output and Astro's generated types
[group('plumbing')]
clean:
    rm -rf dist .astro
