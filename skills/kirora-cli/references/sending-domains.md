<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora sending-domains

A sending domain is a domain your email is sent from, with the DNS records that prove you own it.

## kirora sending-domains check <id>

Check a sending domain. `POST /v1/sending-domains/{id}/check`, needs `domains:write`.

Re-reads DNS and updates the domain's `status`, `checks` and each record's `matches` and `reason`. Call this after publishing the records; while DNS propagates, the first check can find nothing yet. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#check-a-sending-domain).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/checkSendingDomain
```

## kirora sending-domains create

Add a sending domain. `POST /v1/sending-domains`, needs `domains:write`.

Registers a domain to send from and returns the DNS records to publish. It cannot send until `status` is `verified`. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#add-a-sending-domain).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--domain <value>` | **Required.** The domain to send from, such as `mail.example.com`. A Unicode name is stored in its punycode form. |

```text
Examples:
  Register a subdomain to send from:
    $ kirora sending-domains create -d '{"domain":"mail.acme-shop.com"}'

API reference: https://kirora.io/docs/api/reference/createSendingDomain
```

## kirora sending-domains delete <id>

Delete a sending domain. `DELETE /v1/sending-domains/{id}`, needs `domains:write`.

Removes a sending domain. Refused with 409 `IN_USE` while a campaign, journey, template or the default sender still uses it. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#delete-a-sending-domain).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteSendingDomain
```

## kirora sending-domains get <id>

Retrieve a sending domain. `GET /v1/sending-domains/{id}`, needs `domains:read`.

Returns one domain, its `status`, and the DNS records it expects with whether each was found. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-a-sending-domain).

```text
API reference: https://kirora.io/docs/api/reference/getSendingDomain
```

## kirora sending-domains list

List sending domains. `GET /v1/sending-domains`, needs `domains:read`.

Returns the sending domains in this workspace with each one's `status`. Results are cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it comes back `null`. The cursor is opaque — do not construct or parse one. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-sending-domains).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |

```text
API reference: https://kirora.io/docs/api/reference/listSendingDomains
```

## kirora sending-domains request-review <id>

Ask for a sending domain review again. `POST /v1/sending-domains/{id}/review`, needs `domains:write`.

Asks Kirora to review a declined sending domain again, once you have changed what its `review.declineReason` names. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#ask-for-a-sending-domain-review-again).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/requestSendingDomainReview
```

## kirora sending-domains usage <id>

Retrieve a sending domain's usage. `GET /v1/sending-domains/{id}/usage`, needs `domains:read`.

Lists the campaigns, journeys, templates and default sender that use this domain, which deleting it is refused for. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-a-sending-domains-usage).

```text
API reference: https://kirora.io/docs/api/reference/getSendingDomainUsage
```
