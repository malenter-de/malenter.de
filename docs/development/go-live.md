# Going live: the checklist

Every line is decided one of two ways. **Gate:** a script decides it, and
the site does not go out while it is red. **By hand:** someone looks,
once, when the content stands, and the result goes into the site's
`README.md` under "Open before it goes live" — fixed, or accepted by the
owner with a date. Nothing here judges wording: text is read by people.

## What the gate holds

`just check` before every commit, `check` on GitHub on every push,
`just deploy` before every upload.

| What | Decided by |
|---|---|
| Code is English; colours and typefaces only in the look files | `check-rules` |
| Every declared colour pair is readable, light and dark | `check-rules` |
| No e-mail address stands in the repository or on a page that `package.json` does not approve | `check-rules`, `check-dist` |
| No key or token stands in a file a commit would carry | `check-secrets` (where gitleaks is installed, and on every push) |
| Every text exists in every language; every page has its row in the routes table | `astro check`, the build |
| Links, jump targets, images, `hreflang` and the preview picture arrive; one `h1`; a title and a description of its own; `alt`; `lang`; schema.org data parses | `check-dist` |
| Nothing is loaded from another origin | `check-dist` |
| No page is heavier than the limit | `check-dist` |
| Nothing is wider than the window at 320, 375 and 1280 px; the accessibility scan finds nothing; the browser refuses no script | `check-browser` (every push; `just check-browser` here) |
| The live site answers by https under one name, with its old addresses, headers and every page of the sitemap | `smoke` (after every upload; `just smoke`) |

## Content, with the owner — by hand

- [ ] The owner has chosen the look and approved every sentence in every
      language, in writing.
- [ ] A second language was written anew and read by someone fluent
      (`languages.md`).
- [ ] The facts in `src/data/` are confirmed: name, address, phone,
      prices, opening times; for a regulated trade its register and
      licence entries.
- [ ] Every photo: whose it is, permission in writing, the people in it
      agreed. A generated picture is named as one where the owner or the
      law asks for it.
- [ ] No placeholder is left: `grep -rni placeholder src/` is empty.
- [ ] The preview picture and the touch icon exist (`findability.md`);
      a link to the site sent to a phone shows them.

## Review passes — by hand, one each, after the content stands

A pass is one sitting with one question; an agent can do the reading, the
owner decides what is accepted.

- [ ] **Consistency:** the whole text read in one go, per language: no
      contradiction between pages, facts only from `src/data/`.
- [ ] **Legal:** imprint and privacy page for this host and this trade;
      what the trade has to tell a visitor at first contact; whether the
      accessibility act applies to the business; the label of a generated
      picture. The findings are a list of questions for the owner, not a
      legal opinion.
- [ ] **Security:** no secret in the repository or its history; no embed;
      the headers of `deploy.md` arrive (the smoke test asks).
- [ ] **Accessibility beyond the scan:** every page by keyboard alone;
      the start page and the way to the contact details with a screen
      reader; the page at 200 % zoom (`accessibility.md`).
- [ ] **Search and assistants:** titles and descriptions read as one
      list; the schema.org data in a validator; `llms.txt` read whole;
      what an assistant answers when asked about the business.
- [ ] **Devices:** a real phone and a real desktop browser, both themes,
      each language.
- [ ] **Windows:** `just check-windows` is green, if the owner may ever
      build the site on a Windows machine of their own.

## The server, once — by hand

- [ ] The data-processing agreement with the host is signed, and the
      privacy page names the host.
- [ ] The FTP user sees this site's folder and nothing above it; the
      three repository secrets are set (`deploy.md`).
- [ ] `public/.htaccess` has no host-name rule of its own; the build
      writes it.
- [ ] Every address of the old site has its line in `public/.htaccess`:
      `Redirect 301` to the new page, or `Redirect gone`. The old site's
      sitemap is the list.
- [ ] The mailboxes and the mail records of the domain are written down
      and exist at the new host before anything moves.
- [ ] Upload and server were rehearsed before the domain pointed here:
      a preview with a green smoke test (`deploy.md`, "A preview"), or,
      where there is no webspace for one, a first upload with
      `just deploy false`.

## The day of the move

- [ ] By hand: the lifetime (TTL) of the DNS records was lowered the day
      before.
- [ ] By hand: the domain points at the new webspace; the certificate
      covers the name with and without `www`.
- [ ] Gate: `just deploy` — the upload and the smoke test are green.
- [ ] By hand: a mail to and from the domain arrives.

## Afterwards — by hand

- [ ] The sitemap is handed to Google Search Console and Bing Webmaster
      Tools.
- [ ] The business profile at Google is claimed; name, address and phone
      there are the site's, letter for letter.
- [ ] The previews are taken down: their host names, folder, FTP user
      and the four `PREVIEW_` secrets.
- [ ] The old site is switched off, and its contract ends only after mail
      and redirects were seen working.
- [ ] The TTL is raised again; `just smoke` a week later is still green.
