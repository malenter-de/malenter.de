# E-mail addresses

An e-mail address in the repository or on a page is a decision: whoever
collects addresses reads both, and what was once in the history stays
there. So the gate refuses every address this site has not approved. The
approvals are in `package.json`, each with the reason:

```json
"checks": {
	"mailAddresses": {
		"kontakt@example.org": "the site's contact address"
	}
}
```

- **What is looked at:** every file a commit could carry
  (`scripts/check-rules.mjs`), and every page as built
  (`scripts/check-dist.mjs`), where an address that the code puts together
  from parts shows first. An `@` written as `&#64;` or `%40` counts.
- **What passes without an approval:** the domains reserved for examples
  (`example.org`, `.test`, `.local` ...), `noreply@`, `git@` and a file
  name such as `logo@2x.png`.
- **One entry approves one address.** There is no entry for a whole
  domain, and the marker `rules-ok` does not excuse an address.
- **When the gate refuses an address:** take it out; list it only when it
  belongs in the site. The contact address changes in two places,
  `src/data/site.ts` and here.

The commit's author is not looked at: that is the machine's part, not
the site's.
