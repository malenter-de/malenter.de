# Deploying

What runs on the webspace is `dist/`: plain files. Publishing is one
workflow, `.github/workflows/deploy.yml`, started by hand: **Actions →
deploy → Run workflow** on GitHub, or `just deploy` (which needs the `gh`
CLI). It checks out `main`, runs the gate (`pnpm check`), mirrors `dist/`
onto the webspace over FTPS and then asks the live site whether it answers
as it should (`pnpm smoke`). A push alone publishes nothing.

The same workflow shows a version of the site at a password-protected
address before it is live: [A preview](#a-preview), below.

**Why a workflow and not an upload from a laptop:** the password is a
repository secret that no file on any machine holds; what goes live is a
commit on `main` that passed the gate, built with the pinned toolchain;
and anyone with access to the repository can publish without installing
anything.

## Once per site

1. At the host, create an FTP user whose directory is this site's folder
   and nothing above it.
2. In the repository on GitHub, **Settings → Secrets and variables →
   Actions**, add `FTP_HOST` (the host's FTP server name), `FTP_USER` and
   `FTP_PASSWORD`. The password also goes into the password manager, as
   its own entry named after the service and this repository.
3. Rehearse upload and server with a [preview](#a-preview) where there
   is a webspace for one. Without one, run the workflow once before the
   domain points at the webspace, with the smoke test off
   (`just deploy false`, or untick it on GitHub): that proves the upload.
   The host's own preview address sends a visitor on to the real domain,
   so the look waits for step 4.
4. When the domain points here, run the workflow as it is. The smoke test
   then does what was a look by hand: `http://`, the other host name, an
   address that does not exist, the old addresses.

## A preview

One version of the site under a host name of its own, behind a password
and closed to search engines: what the owner opens in a browser before
anything is live, and the rehearsal of upload and server. It is a second
place the same workflow uploads to, not a stage on the way: nothing has
to pass through it to go live.

Once, at a host (it need not be the one the site will live at):

1. A folder for previews, with the host's password protection on it. The
   protection belongs on that folder, above the versions' own: the upload
   deletes what `dist/` does not have, and must never meet the password
   files.
2. An FTP user whose directory is this site's folder inside it.
3. Per version, a host name whose document root is
   `<this site's folder>/<version>/`, with a certificate.
4. Four repository secrets: `PREVIEW_FTP_HOST`, `PREVIEW_FTP_USER`,
   `PREVIEW_FTP_PASSWORD`, and `PREVIEW_AUTH` as `user:password` of the
   password protection, which the smoke test needs to get in.
5. `preview.json` beside `package.json`, the site's own file: each
   version's host name, and the build switches it takes.

```json
{
  "a": { "host": "example-a.developer.de" },
  "b": { "host": "example-b.developer.de", "env": { "LOOK": "modern" } }
}
```

Then `just deploy-preview a` uploads version `a` from the pushed branch
you are on; a preview may show any branch, only `main` goes live. The
build is made for the preview's address (`SITE_URL`), so canonical
addresses, the sitemap and the host-name rule are that host's. Three
things keep it out of search results, any one of which would do: the
password, the header `X-Robots-Tag: noindex, nofollow` on every answer,
and a `robots.txt` that turns every crawler away. The smoke test asks
for all three, and a preview that answers without a password is a
finding.

To ask a preview from here, build that version the same way first:

```sh
SITE_URL=https://example-a.developer.de PREVIEW=1 pnpm build
SMOKE_AUTH=user:password pnpm smoke https://example-a.developer.de
```

## The server's file

`dist/.htaccess` has two parts. The upper one is the site's
`public/.htaccess`: the error page, and one `Redirect 301 /old /new` (or
`Redirect gone /old`) for each address of the site that was there before.
The lower one is written at every build by `scripts/build-htaccess.mjs`
and is the same on every site: https and the one host name the build was
made for (`site` in `astro.config.mjs`; a preview's own); a year of
cache for the hashed files under `/_astro/` and none for pages, so an
upload shows at once; compression; UTF-8 for text files; and the security
headers, with a Content-Security-Policy that allows this origin and the
build's own inline scripts by their hashes. Change it in the template.

The lower part was tried on a stock Apache 2.4 and works there; a host's
own configuration is met with the first upload. Every block stands in an
`<IfModule>`, so a missing module costs a header, not the site. If the
site answers 500 after the first upload, the host does not allow a
directive: its error log names the line.

## What the smoke test asks

`just smoke` (or `pnpm smoke`, optionally with another address) sends a
handful of GET requests to the live site and reads only. A finding names
the address and what it answered:

| Finding | Where it is set |
|---|---|
| `/ is not the start page of dist/` | The upload went to another folder than the domain shows, or the domain still shows the old site. |
| `http://… answers …, not 301` | The host ignores the rewrite rule of the lower part, or the certificate at the host does not cover the name. |
| `/ answers 200 without a password` | A preview: the password protection at the host is off, or sits on another folder than the versions are in. |
| `asks for a password: SMOKE_AUTH=…` | A preview: the secret `PREVIEW_AUTH` is missing or no longer the host's. |
| `<old address> answers …, not 301` | Its `Redirect` line in `public/.htaccess`. |
| `/ is sent without <header>`, `uncompressed`, `without the long cache` | The host ignores that block of the lower part: a module it lacks, or headers it does not let `.htaccess` set. Ask the host; the site works without. |

## What the upload does

- TLS is required and the server's certificate is verified.
- Files that `dist/` no longer has are deleted on the webspace. Before
  that, the workflow looks at the target folder and refuses unless it is
  empty or already holds a site of this kind (`_astro/`): an FTP user that
  sees more than the site's folder stops there.
- Unchanged files are skipped by size, since every build sets new times.

A private repository's free GitHub minutes cover this many times over: a
run takes about two minutes.
