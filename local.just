# Site-local recipes added by arbo_site_kit (imported by justfile).

# Sync generated design tokens from ~/code/packages/arbo_design/css/
[group('design')]
sync-design:
    cp ~/code/packages/arbo_design/css/tokens.css src/styles/arbo/tokens.css
    cp ~/code/packages/arbo_design/css/shadcn.css src/styles/arbo/shadcn.css
    cp ~/code/packages/arbo_design/css/site.css src/styles/arbo/site.css
    @echo "✅ synced arbo_design CSS tokens into src/styles/arbo/"

# Update the arbo_site_kit overlay layer
[group('plumbing')]
update-kit *args:
    #!/usr/bin/env bash
    set -euo pipefail
    if [ -n "$(git status --porcelain)" ]; then
      echo "❌ working tree is not clean — commit first" >&2
      exit 1
    fi
    copier update --answers-file .copier-answers.arbo-site.yml --skip-answered --conflict inline {{ args }}
    pnpm install
    echo "✅ arbo_site_kit updated — review git diff, then run just check"
