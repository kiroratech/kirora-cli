<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora conversion-goals

A conversion goal says what counts as a result for a campaign or a journey: an event, such as an order, done within a window after one of its messages, with an event property summed as revenue.

## kirora conversion-goals create

Create a conversion goal. `POST /v1/conversion-goals`, needs `conversion-goals:write`.

Creates a goal that counts an event as a conversion when the contact was sent the campaign or journey within the attribution window before it. One order is credited once, to the last message. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#create-a-conversion-goal).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--campaign-id <id>` | The campaign it measures. |
| `--journey-id <id>` | The journey it measures. |
| `--event-name <value>` | **Required.** The event that counts as a conversion. |
| `--occurrence <value>` | `first`: only the contact's first event of these names; `repeat`: any after it. Absent: every one. One of `first`, `repeat`. |
| `--value-property <value>` | The event property summed as revenue, such as `total`. |
| `--currency <value>` | The revenue's currency, an ISO 4217 code; needs `valueProperty`. |

```text
Body fields only --data can carry (* required):
  where              list of { property*, operator*: "equals" | "notEquals" | "gt" | "gte" | "lt" | "lte", value* }
                     Property conditions the event must meet, up to 5; with several names, each of them must meet them.
  attributionWindow  { value*, unit*: "seconds" | "minutes" | "hours" | "days" }
                     How long after a message the event still counts: 1 to 3,650 whole days, default 30 days. Default: {"value":30,"unit":"days"}.

Examples:
  Count orders after the journey's messages as conversions, with revenue:
    $ kirora conversion-goals create -d '{"journeyId":"0192f3a4-3d5e-7a7f-8c43-6b8c9d0e1f2a","eventName":"Order Completed","valueProperty":"total","currency":"USD"}'
  Count only contacts' first orders of $50 or more:
    $ kirora conversion-goals create -d '{"journeyId":"0192f3a4-3d5e-7a7f-8c43-6b8c9d0e1f2a","eventName":"Order Completed","where":[{"property":"total","operator":"gte","value":"50"}],"occurrence":"first","valueProperty":"total","currency":"USD"}'

API reference: https://kirora.io/docs/api/reference/createConversionGoal
```

## kirora conversion-goals delete <id>

Delete a conversion goal. `DELETE /v1/conversion-goals/{id}`, needs `conversion-goals:write`.

Removes the goal and the conversions recorded against it, for good. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#delete-a-conversion-goal).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteConversionGoal
```

## kirora conversion-goals list

List the conversion goals of a campaign or journey. `GET /v1/conversion-goals`, needs `conversion-goals:read`.

Pass exactly one of `campaignId` or `journeyId`. Cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it is `null`. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#list-the-conversion-goals-of-a-campaign-or-journey).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--campaign-id <id>` | The campaign's goals. |
| `--journey-id <id>` | The journey's goals. |

```text
API reference: https://kirora.io/docs/api/reference/listConversionGoals
```

## kirora conversion-goals list-metrics

Report every goal's results for a campaign or journey. `GET /v1/conversion-goals/metrics`, needs `conversion-goals:read`.

Returns the results of every goal of a campaign or journey in one call, oldest goal first, for a table of its goals. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#report-every-goals-results-for-a-campaign-or-journey).

| Flag | |
| --- | --- |
| `--campaign-id <id>` | The campaign's goals. |
| `--journey-id <id>` | The journey's goals. |

```text
API reference: https://kirora.io/docs/api/reference/listConversionGoalMetrics
```

## kirora conversion-goals metrics <id>

Report a conversion goal's results. `GET /v1/conversion-goals/{id}/metrics`, needs `conversion-goals:read`.

Returns a goal's conversions, the contacts who converted out of those sent to, and revenue when the goal has a `valueProperty`. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#report-a-conversion-goals-results).

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |

```text
API reference: https://kirora.io/docs/api/reference/getConversionGoalMetrics
```

## kirora conversion-goals update <id>

Change a conversion goal. `PATCH /v1/conversion-goals/{id}`, needs `conversion-goals:write`.

Changes the attribution window, value property or currency of a goal for events processed from now on. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#change-a-conversion-goal).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--value-property <value>`, `--no-value-property` (clears it) |  |
| `--currency <value>`, `--no-currency` (clears it) |  |

```text
Body fields only --data can carry (* required):
  attributionWindow  { value*, unit*: "seconds" | "minutes" | "hours" | "days" }
                     How long after a message the event still counts: 1 to 3,650 whole days.

Examples:
  Credit orders up to a week after a message:
    $ kirora conversion-goals update <id> -d '{"attributionWindow":{"value":7,"unit":"days"}}'

API reference: https://kirora.io/docs/api/reference/updateConversionGoal
```
