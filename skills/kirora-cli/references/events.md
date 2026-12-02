<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora events

An event is something a contact did, such as `Order Completed`, with properties describing it.

## kirora events catalog define <name>

Define or describe an event name. `PUT /v1/events/catalog/{name}`, needs `events:write`.

Adds an event name to the catalogue before the app sends it, or sets the description of a name already listed. See [Events](https://kirora.io/docs/api/events#define-or-describe-an-event-name).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--description <value>`, `--no-description` (clears it) | **Required.** What the event means, at most 255 characters: shown in the lists and pickers, and read by Kiro. `null` removes it. |

```text
Examples:
  Define a name before the app sends it:
    $ kirora events catalog define <name> -d '{"description":"A contact moved to a paid plan."}'

API reference: https://kirora.io/docs/api/reference/defineEventName
```

## kirora events catalog delete <name>

Delete an event name and its events. `DELETE /v1/events/catalog/{name}`, needs `events:delete`.

Deletes an event name and every event tracked under it, for a name sent by mistake. It cannot be undone. See [Events](https://kirora.io/docs/api/events#delete-an-event-name-and-its-events).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteEventName
```

## kirora events catalog list

List the event catalogue. `GET /v1/events/catalog`, needs `events:read`.

Lists the workspace's event names with how often each is used and when it was last seen. See [Events](https://kirora.io/docs/api/events#list-the-event-catalogue).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Only names containing this, ignoring case. |
| `--origin <value>` | Only names of this origin. One of `system`, `standard`, `custom`. |
| `--recorded`, `--no-recorded` | `true`: only names with events; `false`: only names without, such as one defined before it was sent. |
| `--sort <value>` | A field ascending, or `-field` descending; ties go by name. A name with no events sorts last by `lastSeenAt` either way. One of `-lastSeenAt`, `lastSeenAt`, `-last30DaysCount`, `last30DaysCount`, `name`, `-name`. |

```text
API reference: https://kirora.io/docs/api/reference/listEventCatalog
```

## kirora events get <event-id>

Get an event. `GET /v1/events/{eventId}`, needs `events:read`.

Returns one event by its `id`, accepted or rejected, in the shape `GET /events` lists it. See [Events](https://kirora.io/docs/api/events#get-an-event).

```text
API reference: https://kirora.io/docs/api/reference/getEvent
```

## kirora events list

List events. `GET /v1/events`, needs `events:read`.

Lists every event the workspace tracked, accepted or rejected, newest first, so you can check whether an integration's event arrived and, if not, why. See [Events](https://kirora.io/docs/api/events#list-events).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--name <value>` | Only events of this name. |
| `--status <value>` | Only `accepted` events, or only `rejected` ones (refused, kept with the error). One of `accepted`, `rejected`. |
| `--source <value>` | Only events that came in this way. Nothing indexes it, so a page polling for new events also sets `occurredAfter`. One of `api`, `web`, `ios`, `android`, `react_native`, `flutter`, `system`, `stripe`, `typeform`, `tally`, `zapier`, `n8n`, `segment`, `posthog`. |
| `--source-id <id>` | Only events this source sent. Nothing indexes it, so a page polling for new events also sets `occurredAfter`. |
| `--query <value>` | An event name, exactly as tracked, or a contact's id, email address or external id. Property values are not searched. |
| `--occurred-after <date-time>` | Only events that happened at or after this time (inclusive). |
| `--occurred-before <date-time>` | Only events that happened before this time (exclusive). |

```text
API reference: https://kirora.io/docs/api/reference/listEvents
```

## kirora events series

Retrieve an event's time series. `GET /v1/events/series`, needs `events:read`.

Returns how many events of a name happened in each hour or day of the workspace's timezone, to catch tracking that broke. See [Events](https://kirora.io/docs/api/events#retrieve-an-events-time-series).

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** The event name, exactly as it was tracked. |
| `--interval <value>` | **Required.** The bucket size. One of `hour`, `day`. |
| `--from <date|date-time>` | Inclusive start of the window: a date-time, or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | Exclusive, in the same forms: the series ends with the bucket holding the moment before it. Now by default. |

```text
API reference: https://kirora.io/docs/api/reference/getEventSeries
```

## kirora events standard-names

List the standard event names. `GET /v1/events/standard-names`, needs `events:read`.

Lists Kirora's standard event names that the workspace has neither sent nor defined, with what each means. See [Events](https://kirora.io/docs/api/events#list-the-standard-event-names).

```text
API reference: https://kirora.io/docs/api/reference/listStandardEventNames
```

## kirora events summary

Retrieve an event's summary. `GET /v1/events/summary`, needs `events:read`.

Returns whether an event is arriving and what it looks like, before a segment or journey is built on it. See [Events](https://kirora.io/docs/api/events#retrieve-an-events-summary).

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** The event name, exactly as it was tracked. |

```text
API reference: https://kirora.io/docs/api/reference/getEventSummary
```

## kirora events track

Track an event. `POST /v1/events/track`, needs `events:write`.

Records a behavioural event against a contact, which drives journey triggers and segment rules. Send an `Idempotency-Key` so a retry cannot record it twice. See [Events](https://kirora.io/docs/api/events#track-an-event).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

```text
The body (--data) is one of:
  { contactId*, name*, properties, occurredAt, context }
  { externalId*, name*, properties, occurredAt, context }
  { email*, name*, properties, occurredAt, context }

Examples:
  By Kirora contact id:
    $ kirora events track -d '{"contactId":"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d","name":"Checkout Started","occurredAt":"2026-10-01T09:30:00Z"}'
  By your own id, with properties:
    $ kirora events track -d '{"externalId":"customer-4821","name":"Order Completed","properties":{"order_id":"1001","total":46.5,"currency":"USD","products":[{"name":"Smoked paprika","quantity":3,"price":15.5}]},"occurredAt":"2026-10-01T09:30:00Z"}'
  By email address, at the time it arrives:
    $ kirora events track -d '{"email":"olivia@example.com","name":"Checkout Started"}'

API reference: https://kirora.io/docs/api/reference/trackEvent
```

## kirora events track-batch

Track events in a batch. `POST /v1/events/batch`, needs `events:write`.

Tracks up to 100 events in one request, each stored as a single track would, in order. One refused event does not stop the rest. See [Events](https://kirora.io/docs/api/events#track-events-in-a-batch).

- `-d, --data` takes the whole JSON body; flags set fields on top.

```text
Body fields only --data can carry (* required):
  events*  list of { idempotencyKey, event* }

Examples:
  Two events in one request:
    $ kirora events track-batch -d '{"events":[{"idempotencyKey":"order-1001-completed","event":{"externalId":"customer-4821","name":"Order Completed","properties":{"order_id":"1001","total":45.5,"currency":"USD"},"occurredAt":"2026-10-01T09:30:00Z"}},{"idempotencyKey":"order-1002-completed","event":{"externalId":"customer-5307","name":"Order Completed","properties":{"order_id":"1002","total":18.5,"currency":"USD"},"occurredAt":"2026-10-01T09:30:00Z"}}]}'
  One event fails, the other is recorded:
    $ kirora events track-batch -d '{"events":[{"idempotencyKey":"order-1003-completed","event":{"contactId":"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d","name":"Order Completed","occurredAt":"2026-10-01T09:30:00Z"}},{"idempotencyKey":"order-1004-completed","event":{"email":"nobody@example.com","name":"Order Completed","occurredAt":"2026-10-01T09:30:00Z"}}]}'

API reference: https://kirora.io/docs/api/reference/trackEventsBatch
```
