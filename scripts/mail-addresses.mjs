// Which e-mail addresses a text holds, and which of them this site has
// approved. An address in a repository or on a page is a decision: one that
// is not listed in package.json, with the reason, fails the gate
// (docs/development/mail-addresses.md):
//
//   "checks": { "mailAddresses": { "kontakt@example.org": "the contact" } }
//
// check-rules.mjs asks this of every file a commit could carry,
// check-dist.mjs of what was built, where an address put together from
// parts shows first. No address is named here, so the check is the same in
// every site; what is nobody's mailbox passes without an approval.
//
// Part of the template: do not edit in a site.

import { readFileSync } from "node:fs";

const PATTERN = /[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/g;
// an address hidden from collectors is one all the same
const HIDDEN_AT = /&#0*64;|&#x0*40;|&commat;|%40/gi;
// the domains RFC 2606 and RFC 6761 reserve, and GitHub's commit addresses
const RESERVED =
	/(?:^|[@.])(?:example\.(?:com|org|net)|example|invalid|test|localhost|local|users\.noreply\.github\.com)$/;
// git@github.com is a remote, and a no-reply sender takes no mail
const NO_MAILBOX = /^(?:git|noreply|no-reply)@/;
// logo@2x.png has the shape of an address and is a file
const FILE_NAME = /\.(?:png|jpe?g|webp|gif|avif|svg|ico|pdf|css|m?js|ts|json)$/;

const listed = JSON.parse(readFileSync("package.json", "utf8")).checks?.mailAddresses ?? {};
const approved = new Set(Object.keys(listed).map((address) => address.toLowerCase()));

/** The approvals in package.json that give no reason. */
export const unreasoned = Object.keys(listed).filter(
	(address) => typeof listed[address] !== "string" || !listed[address].trim(),
);

/** The addresses in a text that nobody approved, each once, in lower case. */
export function unapproved(text) {
	const found = text.replace(HIDDEN_AT, "@").toLowerCase().match(PATTERN) ?? [];
	return [...new Set(found)].filter(
		(address) =>
			!approved.has(address) && !RESERVED.test(address) && !NO_MAILBOX.test(address) && !FILE_NAME.test(address),
	);
}
