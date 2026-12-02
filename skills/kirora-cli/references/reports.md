<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora reports

Reports show how sending performs: the workspace overview, a comparison of campaigns, transactional delivery and conversion funnels.

## kirora reports campaigns

List campaign reports. `GET /v1/reports/campaigns`, needs `reports:read`.

Lists campaign performance over a window, one row per campaign with a marketing message in it. See [Reports](https://kirora.io/docs/api/reports#list-campaign-reports).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |
| `--sort <value>` | A field ascending, or `-field` descending. Rates with no denominator sort last. One of `firstAttemptedAt`, `sent`, `openRate`, `clickRate`, `bounceRate`, `unsubscribeRate`, `conversions`, `-firstAttemptedAt`, `-sent`, `-openRate`, `-clickRate`, `-bounceRate`, `-unsubscribeRate`, `-conversions`. |
| `--tag <value>` | Only campaigns carrying this tag, its name matched without case: "everything tagged Black Friday". |

```text
API reference: https://kirora.io/docs/api/reference/listCampaignReports
```

## kirora reports funnel

Retrieve a funnel report. `POST /v1/reports/funnel`, needs `reports:read`.

Counts the contacts who did each step's event, in order. See [Reports](https://kirora.io/docs/api/reports#retrieve-a-funnel-report).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |
| `--breakdown-limit <number>` | How many breakdown values to list: 1 to 50, 10 by default. |

```text
Body fields only --data can carry (* required):
  steps*            list of { eventName*, where }
                    The events, in order.
  conversionWindow  { value*, unit*: "seconds" | "minutes" | "hours" | "days" }
                    How long after the first step a contact has to finish the rest: 1 minute to 90 days. Default: {"value":7,"unit":"days"}.
  breakdown         one of { by*: "eventProperty", property* } | { by*: "country" } | { by*: "attribute", key* } | { by*: "segment", segmentId* }
                    Splits every step by a value: a property of the contact's first matching first-step event, or something of the contact's.

Examples:
  Cart to order:
    $ kirora reports funnel -d '{"from":"2026-09-01","to":"2026-10-01","steps":[{"eventName":"Cart Abandoned"},{"eventName":"Order Completed","where":[{"property":"total","operator":"gte","value":"20"}]}],"conversionWindow":{"value":7,"unit":"days"}}'

API reference: https://kirora.io/docs/api/reference/getFunnelReport
```

## kirora reports overview

Retrieve the performance overview. `GET /v1/reports/overview`, needs `reports:read`.

Returns how the workspace did in a window for email, push and SMS, each against the period before. See [Reports](https://kirora.io/docs/api/reports#retrieve-the-performance-overview).

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |
| `--tag <value>` | Only email, push, SMS and conversions from campaigns and journeys carrying this tag. |

```text
API reference: https://kirora.io/docs/api/reference/getOverviewReport
```

## kirora reports rfm

Retrieve the RFM summary. `GET /v1/reports/rfm`, needs `reports:read`.

Returns how many customers were scored into RFM groups, how many each group holds, and when scoring last ran. See [Reports](https://kirora.io/docs/api/reports#retrieve-the-rfm-summary).

```text
API reference: https://kirora.io/docs/api/reference/getRfmSummary
```

## kirora reports transactional

Retrieve transactional delivery statistics. `GET /v1/reports/transactional`, needs `reports:read`.

Returns transactional delivery statistics, per channel and for all channels together, by the day each message was sent. See [Reports](https://kirora.io/docs/api/reports#retrieve-transactional-delivery-statistics).

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |

```text
API reference: https://kirora.io/docs/api/reference/getTransactionalReport
```

## kirora reports transactional-messages

List transactional sends by template. `GET /v1/reports/transactional/messages`, needs `reports:read`.

Lists transactional sends in the window grouped by the stored template each used, most sent first. See [Reports](https://kirora.io/docs/api/reports#list-transactional-sends-by-template).

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |

```text
API reference: https://kirora.io/docs/api/reference/listTransactionalMessageReports
```
