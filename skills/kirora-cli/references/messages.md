<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora messages

The message log holds every message Kirora sent or tried to send, from campaigns, journeys and transactional sends, with what became of it.

## kirora messages content <id>

Retrieve a message's content. `GET /v1/messages/{id}/content`, needs `messages:read`.

Returns the content of a transactional send as it was accepted, with merge tags unrendered. See [Message log and exports](https://kirora.io/docs/api/messages#retrieve-a-messages-content).

```text
API reference: https://kirora.io/docs/api/reference/getMessageContent
```

## kirora messages deliveries <id>

List a push message's deliveries. `GET /v1/messages/{id}/deliveries`, needs `messages:read`.

Lists what each device reported for one push message, one delivery per device. See [Push notifications](https://kirora.io/docs/api/push#list-a-push-messages-deliveries).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |

```text
API reference: https://kirora.io/docs/api/reference/listMessageDeliveries
```

## kirora messages exports create

Export sent messages as CSV. `POST /v1/messages/exports`, needs `messages:read`.

Queues a CSV export of the message log, filtered the same way as listing messages. See [Message log and exports](https://kirora.io/docs/api/messages#export-sent-messages-as-csv).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--status <value>` | Only messages in this status. One of `queued`, `sending`, `skipped`, `sent`, `failed`, `delivered`, `bounced`, `complained`. |
| `--channel <value>` | Only messages on this channel. One of `email`, `push`, `sms`. |
| `--recipient <value>` | The exact address the message went to. |
| `--query <value>` | Part of the recipient's email address or name, matched against the contact the message went to. |
| `--message-type <value>` | Only messages of this type: `marketing` or `transactional`. One of `marketing`, `transactional`. |
| `--campaign-id <id>` | Only messages from this campaign. |
| `--journey-id <id>` | Only messages from this journey. |
| `--step-id <id>` | With `journeyId`, only messages from the journey's step with this id, in every version of its steps. |
| `--template-id <id>` | Only transactional sends from this stored template; no other message records one. |
| `--correlation-id <id>` | Only the transactional sends that carried this `correlationId`. |
| `--created-after <date-time>` | Only messages accepted at or after this time (inclusive). |
| `--created-before <date-time>` | Only messages accepted before this time (exclusive). |
| `--counted-after <date-time>` | Only messages the send reports count at or after this time (inclusive). |
| `--counted-before <date-time>` | Only messages the send reports count before this time (exclusive), in the same sense. |

```text
Examples:
  Export this month’s marketing email:
    $ kirora messages exports create -d '{"channel":"email","messageType":"marketing","createdAfter":"2026-10-01T00:00:00.000Z"}'

API reference: https://kirora.io/docs/api/reference/createMessageExport
```

## kirora messages exports download <id>

Download a message export. `GET /v1/messages/exports/{id}/download`, needs `messages:read`.

Downloads a ready export as a CSV file, one row per message, newest first. Returns `409 EXPORT_UNAVAILABLE` until the export is ready and `410 EXPORT_UNAVAILABLE` once it has expired. See [Message log and exports](https://kirora.io/docs/api/messages#download-a-message-export).

```text
API reference: https://kirora.io/docs/api/reference/downloadMessageExport
```

## kirora messages exports get <id>

Retrieve a message export. `GET /v1/messages/exports/{id}`, needs `messages:read`.

Returns the progress of a message export, from `queued` to `ready`. See [Message log and exports](https://kirora.io/docs/api/messages#retrieve-a-message-export).

```text
API reference: https://kirora.io/docs/api/reference/getMessageExport
```

## kirora messages get <id>

Retrieve an outbound message. `GET /v1/messages/{id}`, needs `messages:read`.

Returns any outbound message in the message log, whatever its source and status, as the log lists it. See [Message log and exports](https://kirora.io/docs/api/messages#retrieve-an-outbound-message).

```text
API reference: https://kirora.io/docs/api/reference/getMessage
```

## kirora messages list

List outbound messages. `GET /v1/messages`, needs `messages:read`.

Lists the workspace message log, one row per outbound message from campaigns, journeys and transactional sends, newest first. See [Message log and exports](https://kirora.io/docs/api/messages#list-outbound-messages).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--status <value>` | Only messages in this status. One of `queued`, `sending`, `skipped`, `sent`, `failed`, `delivered`, `bounced`, `complained`. |
| `--channel <value>` | Only messages on this channel. One of `email`, `push`, `sms`. |
| `--recipient <value>` | The exact address the message went to. |
| `--query <value>` | Part of the recipient's email address or name, matched against the contact the message went to. |
| `--message-type <value>` | Only messages of this type: `marketing` or `transactional`. One of `marketing`, `transactional`. |
| `--campaign-id <id>` | Only messages from this campaign. |
| `--journey-id <id>` | Only messages from this journey. |
| `--step-id <id>` | With `journeyId`, only messages from the journey's step with this id, in every version of its steps. |
| `--template-id <id>` | Only transactional sends from this stored template; no other message records one. |
| `--correlation-id <id>` | Only the transactional sends that carried this `correlationId`. |
| `--sent`, `--no-sent` | `true`: handed to the provider, whatever happened after; `false`: never sent (queued, failed before sending or skipped). |
| `--delivered`, `--no-delivered` | `true`: delivery was confirmed, even if a complaint or bounce came later; `false`: never confirmed. |
| `--bounced`, `--no-bounced` | `true`: a hard bounce was recorded, even if a complaint came later; `false`: none. A test send's acted-out bounce is no recorded bounce. |
| `--complained`, `--no-complained` | `true`: a complaint was recorded; `false`: none. A test send's acted-out complaint is no recorded complaint. |
| `--opened`, `--no-opened` | `true`: opened (or clicked) at least once; `false`: never. |
| `--clicked`, `--no-clicked` | `true`: a link clicked at least once; `false`: never. |
| `--created-after <date-time>` | Only messages accepted at or after this time (inclusive). |
| `--created-before <date-time>` | Only messages accepted before this time (exclusive). |
| `--counted-after <date-time>` | Only messages the send reports count at or after this time (inclusive). |
| `--counted-before <date-time>` | Only messages the send reports count before this time (exclusive), in the same sense. |

```text
API reference: https://kirora.io/docs/api/reference/listMessages
```
