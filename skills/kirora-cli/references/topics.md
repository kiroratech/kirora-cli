<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora topics

A topic is a kind of marketing a contact can choose, such as product updates, and a topic choice is their choice for it on every channel or one.

## kirora topics create

Create a topic. `POST /v1/topics`, needs `topics:write`.

Creates a topic that contacts can choose to receive or leave, separately from lists. See [Contacts](https://kirora.io/docs/api/contacts#create-a-topic).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** Unique within the workspace. |
| `--description <value>`, `--no-description` (clears it) |  |
| `--mode <value>` | Who the topic reaches: everyone who has not left, or only who joined. One of `opt_out`, `opt_in`. |

```text
Examples:
  A topic contacts leave when they opt out:
    $ kirora topics create -d '{"name":"Weekly offers","description":"Discounts and bundles, once a week","mode":"opt_out"}'

API reference: https://kirora.io/docs/api/reference/createTopic
```

## kirora topics delete <id>

Delete a topic. `DELETE /v1/topics/{id}`, needs `topics:write`.

Deletes a topic and every contact's choices on it. Refused while a campaign sends on it or a rule names it. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-topic).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteTopic
```

## kirora topics get <id>

Retrieve a topic. `GET /v1/topics/{id}`, needs `topics:read`.

Returns one topic by id. See [Contacts](https://kirora.io/docs/api/contacts#retrieve-a-topic).

```text
API reference: https://kirora.io/docs/api/reference/getTopic
```

## kirora topics list

List topics. `GET /v1/topics`, needs `topics:read`.

Lists the workspace's topics, which let contacts choose what marketing they get. See [Contacts](https://kirora.io/docs/api/contacts#list-topics).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |

```text
API reference: https://kirora.io/docs/api/reference/listTopics
```

## kirora topics update <id>

Update a topic. `PATCH /v1/topics/{id}`, needs `topics:write`.

Renames or re-describes a topic. `mode` is fixed once created: sending the other mode is refused with 409 `CONFLICT` (`details.field: "mode"`); create a new topic instead. See [Contacts](https://kirora.io/docs/api/contacts#update-a-topic).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` | Unique within the workspace. |
| `--description <value>`, `--no-description` (clears it) |  |
| `--mode <value>` | Who the topic reaches: everyone who has not left, or only who joined. One of `opt_out`, `opt_in`. |

```text
Examples:
  Rename a topic:
    $ kirora topics update <id> -d '{"name":"Weekly deals"}'

API reference: https://kirora.io/docs/api/reference/updateTopic
```
