# Drafts: one file to send

`pnpm draft "<label>" <out.html>` builds the site and packs every page, in
every language, into one HTML file with stylesheets, fonts and photos
inside. It opens from a mail attachment, without a server; the language
links and the light/dark button work in it. The label ("Entwurf B ·
modern") stands in a strip on top and in the title, so a reader comparing
drafts knows which one is open.

    just draft "Entwurf A · klassisch" .tmp/entwurf-a.html
    just draft "Entwurf B · modern" .tmp/entwurf-b.html modern

The third argument is a look (`src/styles/looks/modern.css`, see
`look.md`). Drafts go into `.tmp/`, which git ignores.

Inside the file every page is a block shown by the address's fragment
(`#en-imprint`), and every id carries its page's name (`#en--contact`), so
a link into a section of another page lands there.
