<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora suppressions

A suppression is a block on an email address, held whether or not a contact has it, with its reason.

## kirora suppressions add

Add suppressed email addresses or phones. `POST /v1/suppressions`, needs `suppressions:write`.

Blocks email addresses and phones from SMS, for example opt-outs carried over from another platform. Nothing is sent to anyone. See [Contacts](https://kirora.io/docs/api/contacts#add-suppressed-email-addresses-or-phones).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--emails <values...>` | Email addresses to block, up to 10,000; trimmed and lowercased. |
| `--phones <values...>` | Phones to block from SMS, up to 10,000, in E.164; trimmed. |

```text
Examples:
  Opt-outs carried over from another platform:
    $ kirora suppressions add -d '{"emails":["optout@example.com","Old.Customer@Example.com","not-an-address"]}'

API reference: https://kirora.io/docs/api/reference/addSuppressions
```

## kirora suppressions delete

Delete suppressed email addresses or phones. `POST /v1/suppressions/delete`, needs `suppressions:write`.

Unblocks email addresses and phones from SMS that you blocked yourself. Bounces, complaints and unsubscribes stay blocked. See [Contacts](https://kirora.io/docs/api/contacts#delete-suppressed-email-addresses-or-phones).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.
- Without a terminal it needs `--yes`: only for a deletion the user asked for.

| Flag | |
| --- | --- |
| `--emails <values...>` | Email addresses to unblock, up to 100; trimmed and lowercased. |
| `--phones <values...>` | Phones to unblock from SMS, up to 100, in E.164. |

```text
Examples:
  Unblock addresses blocked by mistake:
    $ kirora suppressions delete -d '{"emails":["optout@example.com","bounced@example.com","never@example.com"]}'

API reference: https://kirora.io/docs/api/reference/deleteSuppressions
```

## kirora suppressions list

List suppressed email addresses or phones. `GET /v1/suppressions`, needs `suppressions:read`.

Lists the email addresses this workspace blocks, newest first, or with `channel=sms` the phones it blocks from SMS. See [Contacts](https://kirora.io/docs/api/contacts#list-suppressed-email-addresses-or-phones).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--channel <value>` | The list to read: `email` addresses (the default) or `sms` phones. One of `email`, `sms`. |
| `--email <value>` | One address, matched trimmed and without case: is it blocked? The `email` list only. |
| `--phone <value>` | One phone, in E.164: is it blocked? The `sms` list only. |
| `--query <value>` | Case-insensitive part of the address or phone. |
| `--reason <value>` | Only blocks with this reason. One of `manual`, `imported`, `unsubscribed`, `bounced`, `complained`, `complained_transactional`. |
| `--created-after <date-time>` | Only blocks made at or after this time (inclusive). |
| `--created-before <date-time>` | Only blocks made before this time (exclusive). |

```text
API reference: https://kirora.io/docs/api/reference/listSuppressions
```
