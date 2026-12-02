<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora segments

A segment is an audience described by rules, such as "ordered twice in 90 days", evaluated when it is used.

## kirora segments contacts <id>

List contacts in a segment. `GET /v1/segments/{id}/contacts`, needs `contacts:read`.

Evaluates a saved segment now and returns the matching contacts, who a send would reach. See [Segments](https://kirora.io/docs/api/segments#list-contacts-in-a-segment).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |

```text
API reference: https://kirora.io/docs/api/reference/listSegmentContacts
```

## kirora segments create

Create a segment. `POST /v1/segments`, needs `segments:write`.

Creates a segment, an audience defined by rules. A send evaluates the rules live. See [Segments](https://kirora.io/docs/api/segments#create-a-segment).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** Unique within the workspace. |
| `--description <value>`, `--no-description` (clears it) | What the segment is for, up to 1,000 characters; `null` clears it. |
| `--tags <values...>` | Tag names, up to 20, matched without case; a tag the workspace lacks is created. On update, replaces the tags whole: `[]` removes them all. |

```text
Body fields only --data can carry (* required):
  rules*  one of { all* } | { any* }

Examples:
  Newsletter members with no order in 90 days:
    $ kirora segments create -d '{"name":"Lapsed customers","description":"Newsletter readers who have not ordered in 90 days, for the win-back offer","rules":{"all":[{"type":"event","name":"Order Completed","count":{"operator":"equals","value":0},"within":{"value":90,"unit":"days"}},{"type":"list","listIds":["0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e"],"member":true}]},"tags":["Win-back"]}'
  Nested rules: premium customers with a phone, or anyone who clicked:
    $ kirora segments create -d '{"name":"Engaged or premium","rules":{"any":[{"all":[{"type":"contact","field":"phone","operator":"exists"},{"type":"attribute","field":"attributes.plan","operator":"equals","value":"premium"}]},{"type":"activity","activity":"clicked","within":{"value":30,"unit":"days"}}]}}'

API reference: https://kirora.io/docs/api/reference/createSegment
```

## kirora segments delete <id>

Delete a segment. `DELETE /v1/segments/{id}`, needs `segments:write`.

Deletes a segment definition; the contacts it matched are not affected. See [Segments](https://kirora.io/docs/api/segments#delete-a-segment).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteSegment
```

## kirora segments get <id>

Retrieve a segment. `GET /v1/segments/{id}`, needs `segments:read`.

Returns one segment including its rule tree and `memberCount`, the size of its stored membership as last evaluated in the background. See [Segments](https://kirora.io/docs/api/segments#retrieve-a-segment).

```text
API reference: https://kirora.io/docs/api/reference/getSegment
```

## kirora segments list

List segments. `GET /v1/segments`, needs `segments:read`.

Lists the segments in this workspace, newest first unless `sort` says otherwise. See [Segments](https://kirora.io/docs/api/segments#list-segments).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Part of the segment's name, ignoring case. |
| `--tag <value>` | Only items carrying this tag, its name matched without case. |

```text
API reference: https://kirora.io/docs/api/reference/listSegments
```

## kirora segments membership-changes <id>

List who joined or left a segment on a day. `GET /v1/segments/{id}/membership-changes`, needs `contacts:read`.

Lists the contacts who joined or left a segment on a day, newest first. See [Segments](https://kirora.io/docs/api/segments#list-who-joined-or-left-a-segment-on-a-day).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--change <value>` | **Required.** Who joined (`joined`) or left (`left`) the segment. One of `joined`, `left`. |
| `--day <date>` | **Required.** The day, `YYYY-MM-DD` in the workspace timezone. |

```text
API reference: https://kirora.io/docs/api/reference/listSegmentMembershipChanges
```

## kirora segments preview

Preview segment rules. `POST /v1/segments/preview`, needs `segments:read`.

Evaluates a rule tree that has not been saved and returns how many contacts it would match. See [Segments](https://kirora.io/docs/api/segments#preview-segment-rules).

- `-d, --data` takes the whole JSON body; flags set fields on top.

```text
Body fields only --data can carry (* required):
  rules*  one of { all* } | { any* }
          The unsaved rule tree to evaluate.

Examples:
  Count a rule tree before saving it:
    $ kirora segments preview -d '{"rules":{"all":[{"type":"event","name":"Order Completed","count":{"operator":"equals","value":0},"within":{"value":90,"unit":"days"}},{"type":"list","listIds":["0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e"],"member":true}]}}'

API reference: https://kirora.io/docs/api/reference/previewSegment
```

## kirora segments size-history <id>

Retrieve a segment's size history. `GET /v1/segments/{id}/size-history`, needs `segments:read`.

Returns the segment's size for each day in the report window. See [Segments](https://kirora.io/docs/api/segments#retrieve-a-segments-size-history).

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |

```text
API reference: https://kirora.io/docs/api/reference/getSegmentSizeHistory
```

## kirora segments update <id>

Update a segment. `PATCH /v1/segments/{id}`, needs `segments:write`.

Replaces a segment's rules, renames it or changes its description. See [Segments](https://kirora.io/docs/api/segments#update-a-segment).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` | Unique within the workspace. |
| `--description <value>`, `--no-description` (clears it) | What the segment is for, up to 1,000 characters; `null` clears it. |
| `--tags <values...>` | Tag names, up to 20, matched without case; a tag the workspace lacks is created. On update, replaces the tags whole: `[]` removes them all. |

```text
Body fields only --data can carry (* required):
  rules  one of { all* } | { any* }
         Replaces the whole rule tree.

Examples:
  Widen the window to 180 days:
    $ kirora segments update <id> -d '{"rules":{"all":[{"type":"event","name":"Order Completed","count":{"operator":"equals","value":0},"within":{"value":180,"unit":"days"}},{"type":"list","listIds":["0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e"],"member":true}]}}'

API reference: https://kirora.io/docs/api/reference/updateSegment
```

## kirora segments usage <id>

Retrieve a segment's usage. `GET /v1/segments/{id}/usage`, needs `segments:read`.

Returns the campaigns, journeys and other segments that use a segment. See [Segments](https://kirora.io/docs/api/segments#retrieve-a-segments-usage).

```text
API reference: https://kirora.io/docs/api/reference/getSegmentUsage
```
