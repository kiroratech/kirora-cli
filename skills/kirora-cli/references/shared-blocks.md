<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora shared-blocks

A shared block is a block kept once and placed in many templates, such as a footer or a product card.

## kirora shared-blocks create

Create a shared block. `POST /v1/shared-blocks`, needs `templates:write`.

Creates a shared block, such as a footer or product card, to place in many emails. See [Templates](https://kirora.io/docs/api/templates#create-a-shared-block).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** |

```text
Body fields only --data can carry (* required):
  blocks*  list of one of { id*, type*: "header", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, width, align: "left" | "center" | "right", href } | { id*, type*: "heading", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, size: "28px" | "22px" | "18px", align: "left" | "center" | "right", weight: "regular" | "bold" } | { id*, type*: "text", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, align: "left" | "center" | "right" } | { id*, type*: "image", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, width, align: "left" | "center" | "right", href } | { id*, type*: "button", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, href, align: "left" | "center" | "right", fullWidth, color, buttonStyle: "solid" | "outline" } | { id*, type*: "divider", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", thickness, color, lineStyle: "solid" | "dashed" | "dotted", width: "100%" | "75%" | "50%" | "25%", align: "left" | "center" | "right" } | { id*, type*: "spacer", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", size } | { id*, type*: "columns", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", widths, valign: "top" | "middle" | "bottom", stackOnMobile, columns* } | { id*, type*: "columns3", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", widths, valign: "top" | "middle" | "bottom", stackOnMobile, columns* } | { id*, type*: "imagetext", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, text, side: "left" | "right" } | { id*, type*: "imagegroup", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", count: one of 2 | 3, images } | { id*, type*: "boxed", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, align: "left" | "center" | "right" } | { id*, type*: "quote", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, text2 } | { id*, type*: "list", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text } | { id*, type*: "product", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", weight: "regular" | "bold", text, text2, desc, href, src, alt } | { id*, type*: "video", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, text, href } | { id*, type*: "social", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", align: "left" | "center" | "right", links, display: "icons" | "both" | "text", iconStyle: "color" | "dark" | "light" } | { id*, type*: "menu", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", links, align: "left" | "center" | "right", separator: "none" | "bar" | "dot" } | { id*, type*: "html", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text } | { id*, type*: "section", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", backgroundImage, blocks* } | { id*, type*: "footer", style, text, locked: true, align: "left" | "center" | "right", unsubscribeLink, unsubscribeLabel } | { id*, type*: "repeat", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", list*, limit, blocks* } | { id*, type*: "shared", style, visibleIfPresent, showOn: "mobile" | "desktop", sharedBlockId*, override }
           The blocks, rendered top to bottom: at most 200 across the tree and five levels.

Examples:
  A footer note to reuse across emails:
    $ kirora shared-blocks create -d '{"name":"Footer note","blocks":[{"id":"footer-note","type":"text","text":"Juniper Kitchen, 12 Market Street, London. Questions? Reply to this email.","align":"center"}]}'

API reference: https://kirora.io/docs/api/reference/createSharedBlock
```

## kirora shared-blocks delete <id>

Delete a shared block. `DELETE /v1/shared-blocks/{id}`, needs `templates:write`.

Deletes a shared block. Refused with 409 `IN_USE` while a template, campaign, journey or the brand kit uses it. See [Templates](https://kirora.io/docs/api/templates#delete-a-shared-block).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteSharedBlock
```

## kirora shared-blocks get <id>

Retrieve a shared block. `GET /v1/shared-blocks/{id}`, needs `templates:read`.

Returns one shared block with its content. See [Templates](https://kirora.io/docs/api/templates#retrieve-a-shared-block).

```text
API reference: https://kirora.io/docs/api/reference/getSharedBlock
```

## kirora shared-blocks list

List shared blocks. `GET /v1/shared-blocks`, needs `templates:read`.

Lists the workspace's shared blocks, such as a footer or product card, without their content. See [Templates](https://kirora.io/docs/api/templates#list-shared-blocks).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |

```text
API reference: https://kirora.io/docs/api/reference/listSharedBlocks
```

## kirora shared-blocks update <id>

Update a shared block. `PATCH /v1/shared-blocks/{id}`, needs `templates:write`.

Renames a shared block or replaces its content. Live emails keep the content they froze. See [Templates](https://kirora.io/docs/api/templates#update-a-shared-block).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` |  |

```text
Body fields only --data can carry (* required):
  blocks  list of one of { id*, type*: "header", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, width, align: "left" | "center" | "right", href } | { id*, type*: "heading", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, size: "28px" | "22px" | "18px", align: "left" | "center" | "right", weight: "regular" | "bold" } | { id*, type*: "text", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, align: "left" | "center" | "right" } | { id*, type*: "image", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, width, align: "left" | "center" | "right", href } | { id*, type*: "button", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, href, align: "left" | "center" | "right", fullWidth, color, buttonStyle: "solid" | "outline" } | { id*, type*: "divider", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", thickness, color, lineStyle: "solid" | "dashed" | "dotted", width: "100%" | "75%" | "50%" | "25%", align: "left" | "center" | "right" } | { id*, type*: "spacer", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", size } | { id*, type*: "columns", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", widths, valign: "top" | "middle" | "bottom", stackOnMobile, columns* } | { id*, type*: "columns3", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", widths, valign: "top" | "middle" | "bottom", stackOnMobile, columns* } | { id*, type*: "imagetext", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, text, side: "left" | "right" } | { id*, type*: "imagegroup", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", count: one of 2 | 3, images } | { id*, type*: "boxed", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, align: "left" | "center" | "right" } | { id*, type*: "quote", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, text2 } | { id*, type*: "list", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text } | { id*, type*: "product", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", weight: "regular" | "bold", text, text2, desc, href, src, alt } | { id*, type*: "video", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, text, href } | { id*, type*: "social", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", align: "left" | "center" | "right", links, display: "icons" | "both" | "text", iconStyle: "color" | "dark" | "light" } | { id*, type*: "menu", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", links, align: "left" | "center" | "right", separator: "none" | "bar" | "dot" } | { id*, type*: "html", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text } | { id*, type*: "section", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", backgroundImage, blocks* } | { id*, type*: "footer", style, text, locked: true, align: "left" | "center" | "right", unsubscribeLink, unsubscribeLabel } | { id*, type*: "repeat", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", list*, limit, blocks* } | { id*, type*: "shared", style, visibleIfPresent, showOn: "mobile" | "desktop", sharedBlockId*, override }
          The blocks, rendered top to bottom: at most 200 across the tree and five levels.

Examples:
  Rename the block:
    $ kirora shared-blocks update <id> -d '{"name":"Store footer"}'

API reference: https://kirora.io/docs/api/reference/updateSharedBlock
```

## kirora shared-blocks usage <id>

Retrieve a shared block's usage. `GET /v1/shared-blocks/{id}/usage`, needs `templates:read`.

Lists the templates, unsent campaigns and journeys not yet ended that place a shared block. See [Templates](https://kirora.io/docs/api/templates#retrieve-a-shared-blocks-usage).

```text
API reference: https://kirora.io/docs/api/reference/getSharedBlockUsage
```
