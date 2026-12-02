<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora assets

An asset is an image you upload for a template's image blocks, served from a public URL.

## kirora assets delete <id>

Delete an asset. `DELETE /v1/assets/{id}`, needs `templates:write`.

Removes an image from the library and frees its storage. Refused with 409 `IN_USE` while any template, block, campaign, journey or the workspace brand uses it. See [Templates](https://kirora.io/docs/api/templates#delete-an-asset).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteAsset
```

## kirora assets import

Copy an image into the library. `POST /v1/assets/import`, needs `templates:write`.

Copies the image at a public address into the workspace library, checked as an upload is, and returns its new `url`. See [Templates](https://kirora.io/docs/api/templates#copy-an-image-into-the-library).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--url <url>` | **Required.** A public PNG, JPEG or GIF of at most 2 MB, or a YouTube or Vimeo video page. |
| `--name <value>` | The name the library shows, up to 200 characters; the file's name when omitted. |

```text
Examples:
  Copy a logo from where it is hosted now:
    $ kirora assets import -d '{"url":"https://acme-shop.com/images/acme-logo.png","name":"Acme logo"}'

API reference: https://kirora.io/docs/api/reference/importAsset
```

## kirora assets list

List assets. `GET /v1/assets`, needs `templates:read`.

Lists the files uploaded or copied into this workspace for email content, newest first; `query` matches part of the name or the file name. Place one in a template by its `url`. See [Templates](https://kirora.io/docs/api/templates#list-assets).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Part of the name or the file name, ignoring case. |

```text
API reference: https://kirora.io/docs/api/reference/listAssets
```

## kirora assets update <id>

Rename an asset. `PATCH /v1/assets/{id}`, needs `templates:write`.

Changes the name the library shows. The file, its `filename` and its `url` stay as they are, so emails using it are unaffected. See [Templates](https://kirora.io/docs/api/templates#rename-an-asset).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** The name the library shows. |

```text
Examples:
  Rename it in the library; its address stays:
    $ kirora assets update <id> -d '{"name":"Acme logo, dark"}'

API reference: https://kirora.io/docs/api/reference/updateAsset
```

## kirora assets upload

Upload an image. `POST /v1/assets`, needs `templates:write`.

Uploads one PNG, JPEG or GIF image to the workspace library and returns its public `url`, ready to place in a template. See [Templates](https://kirora.io/docs/api/templates#upload-an-image).

- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--file <path>` | **Required.** A PNG, JPEG or GIF of at most 2097152 bytes. |
| `--name <value>` | The name the library shows, up to 200 characters; the file's name when omitted. |

```text
API reference: https://kirora.io/docs/api/reference/uploadAsset
```

## kirora assets usage <id>

Retrieve an asset's usage. `GET /v1/assets/{id}/usage`, needs `templates:read`.

Lists where an asset is used across templates, shared blocks, campaigns, journeys and the workspace brand. Deleting the asset is refused while any use is listed. See [Templates](https://kirora.io/docs/api/templates#retrieve-an-assets-usage).

```text
API reference: https://kirora.io/docs/api/reference/getAssetUsage
```
