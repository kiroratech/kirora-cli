<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora tags

A tag is a label on campaigns, journeys, segments and templates, such as "Black Friday", for filtering lists and reports.

## kirora tags create

Create a tag. `POST /v1/tags`, needs `tags:write`.

Creates a tag ahead of use. Naming a tag on a campaign, journey, segment or template also creates it. See [Contacts](https://kirora.io/docs/api/contacts#create-a-tag).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** Unique within the workspace, ignoring case. |

```text
Examples:
  Prepare a tag before tagging anything:
    $ kirora tags create -d '{"name":"Black Friday"}'

API reference: https://kirora.io/docs/api/reference/createTag
```

## kirora tags delete <id>

Delete a tag. `DELETE /v1/tags/{id}`, needs `tags:write`.

Deletes a tag and takes it off every item; the items themselves are kept. Refused while a rule names it. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-tag).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteTag
```

## kirora tags list

List tags. `GET /v1/tags`, needs `tags:read`.

Lists the workspace's tags by name, each with how many campaigns, journeys, segments and templates carry it. See [Contacts](https://kirora.io/docs/api/contacts#list-tags).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Part of the tag's name, ignoring case: what a picker types. |

```text
API reference: https://kirora.io/docs/api/reference/listTags
```

## kirora tags merge <id>

Merge a tag into another. `POST /v1/tags/{id}/merge`, needs `tags:write`.

Moves every item carrying this tag onto `targetTagId`, then deletes this tag, so two tags become one. See [Contacts](https://kirora.io/docs/api/contacts#merge-a-tag-into-another).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--target-tag-id <id>` | **Required.** The tag that takes over every item, and survives the merge. |

```text
Examples:
  Fold "BF" into "Black Friday":
    $ kirora tags merge <id> -d '{"targetTagId":"0192f3e0-1a2b-7c3d-8e4f-5a6b7c8d9e0f"}'

API reference: https://kirora.io/docs/api/reference/mergeTags
```

## kirora tags update <id>

Rename a tag. `PATCH /v1/tags/{id}`, needs `tags:write`.

Renames the tag on every item that carries it. A name another tag holds, ignoring case, is refused with 409 `ALREADY_EXISTS`: merge the two instead. See [Contacts](https://kirora.io/docs/api/contacts#rename-a-tag).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** The new name; unique within the workspace, ignoring case. |

```text
Examples:
  Rename a tag everywhere it is used:
    $ kirora tags update <id> -d '{"name":"Black Friday 2026"}'

API reference: https://kirora.io/docs/api/reference/updateTag
```
