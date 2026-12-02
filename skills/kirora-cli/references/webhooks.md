<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora webhooks

A webhook is an endpoint of yours that receives Kirora's events, such as `message.delivered`.

## kirora webhooks create

Create a webhook. `POST /v1/webhooks`, needs `webhooks:write`.

Registers an HTTPS endpoint to receive the events you list, signed with the returned `secret`. See [Webhooks](https://kirora.io/docs/api/webhooks#create-a-webhook).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | Tells the endpoint apart in Data › Destinations; defaults to the URL’s host. |
| `--url <url>` | **Required.** The HTTPS endpoint that receives deliveries; it must resolve to a public host. |
| `--events <values...>` | **Required.** Event types to receive, or `["*"]` alone for every event, including future ones. |
| `--source <value>` | The tool subscribing, so the dashboard can say who made it. One of `zapier`, `n8n`. |

```text
Examples:
  Listen for new and unsubscribed contacts:
    $ kirora webhooks create -d '{"name":"Acme Shop receiver","url":"https://hooks.acme-shop.com/kirora","events":["contact.created","contact.unsubscribed"]}'

API reference: https://kirora.io/docs/api/reference/createWebhook
```

## kirora webhooks delete <id>

Delete a webhook. `DELETE /v1/webhooks/{id}`, needs `webhooks:write`.

Deletes the webhook; nothing more is delivered to it. See [Webhooks](https://kirora.io/docs/api/webhooks#delete-a-webhook).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteWebhook
```

## kirora webhooks deliveries get <id>

Retrieve a webhook delivery. `GET /v1/webhooks/deliveries/{id}`, needs `webhooks:read`.

Returns one delivery: the one a test or a redelivery queued, to watch it move from `pending` to `delivered` or `failed`. See [Webhooks](https://kirora.io/docs/api/webhooks#retrieve-a-webhook-delivery).

```text
API reference: https://kirora.io/docs/api/reference/getWebhookDelivery
```

## kirora webhooks deliveries list

List webhook deliveries. `GET /v1/webhooks/deliveries`, needs `webhooks:read`.

Lists outbound webhook deliveries, newest first, so you can see what was sent and whether it arrived. See [Webhooks](https://kirora.io/docs/api/webhooks#list-webhook-deliveries).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--webhook-id <id>` | Only deliveries to this webhook. |
| `--status <value>` | Only deliveries in this state: `failed` lists what to resend. One of `pending`, `delivered`, `failed`. |
| `--event-type <value>` | Only deliveries of this event type. One of `contact.created`, `contact.unsubscribed`, `contact.consent_changed`, `form.submitted`, `campaign.sent`, `journey.enrolled`, `message.delivered`, `message.bounced`, `message.complained`, `message.opened`, `message.clicked`, `message.replied`, `message.failed`, `message.skipped`, `message.sent`, `journey.action_reached`, `webhook.test`. |
| `--event-id <id>` | Only this event's deliveries: one per webhook it went to. |

```text
API reference: https://kirora.io/docs/api/reference/listWebhookDeliveries
```

## kirora webhooks deliveries redeliver <delivery-id>

Redeliver a webhook delivery. `POST /v1/webhooks/deliveries/{deliveryId}/redeliver`, needs `webhooks:write`.

Re-queues a failed delivery as the same event and returns it so you can watch it. See [Webhooks](https://kirora.io/docs/api/webhooks#redeliver-a-webhook-delivery).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/redeliverWebhookDelivery
```

## kirora webhooks events

List webhook events. `GET /v1/webhooks/events`.

Lists the event types a webhook can listen for, each with what fires it and an example delivery body. See [Webhooks](https://kirora.io/docs/api/webhooks#list-webhook-events).

```text
API reference: https://kirora.io/docs/api/reference/listWebhookEvents
```

## kirora webhooks get <id>

Retrieve a webhook. `GET /v1/webhooks/{id}`, needs `webhooks:read`.

Returns one webhook subscription: its URL, events and status. The secret is never returned by a read. See [Webhooks](https://kirora.io/docs/api/webhooks#retrieve-a-webhook).

```text
API reference: https://kirora.io/docs/api/reference/getWebhook
```

## kirora webhooks list

List webhooks. `GET /v1/webhooks`, needs `webhooks:read`.

Lists the workspace's webhook subscriptions, newest first, a page at a time; `source` narrows to the ones an integration made. Secrets are never returned by a read. See [Webhooks](https://kirora.io/docs/api/webhooks#list-webhooks).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--source <value>` | Only webhooks made by this integration. One of `zapier`, `n8n`. |

```text
API reference: https://kirora.io/docs/api/reference/listWebhooks
```

## kirora webhooks rotate-secret <id>

Rotate a webhook signing secret. `POST /v1/webhooks/{id}/rotate-secret`, needs `webhooks:write`.

Issues a new signing secret for a webhook, and keeps the old one signing for 24 hours. See [Webhooks](https://kirora.io/docs/api/webhooks#rotate-a-webhook-signing-secret).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/rotateWebhookSecret
```

## kirora webhooks test <id>

Send a test webhook delivery. `POST /v1/webhooks/{id}/test`, needs `webhooks:write`.

Sends a `webhook.test` event to this endpoint now and returns what the endpoint replied. See [Webhooks](https://kirora.io/docs/api/webhooks#send-a-test-webhook-delivery).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/testWebhook
```

## kirora webhooks update <id>

Update a webhook. `PATCH /v1/webhooks/{id}`, needs `webhooks:write`.

Changes the URL or events of a webhook, or pauses or resumes it. See [Webhooks](https://kirora.io/docs/api/webhooks#update-a-webhook).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` | Tells the endpoint apart in Data › Destinations; unique among the workspace’s destinations, ignoring case. |
| `--url <url>` | The HTTPS endpoint that receives deliveries; it must resolve to a public host. |
| `--events <values...>` | Event types to receive, or `["*"]` alone for every event, including future ones. |
| `--status <value>` | `paused` stops deliveries. `active` resumes them, and also re-enables a webhook the platform disabled. One of `active`, `paused`. |

```text
Examples:
  Pause deliveries:
    $ kirora webhooks update <id> -d '{"status":"paused"}'

API reference: https://kirora.io/docs/api/reference/updateWebhook
```
