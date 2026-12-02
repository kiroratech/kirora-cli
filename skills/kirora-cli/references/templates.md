<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora templates

A template is a reusable email design: a document of blocks and a theme, saved as a draft and published as numbered versions.

## kirora templates create

Create an email template. `POST /v1/templates`, needs `templates:write`.

Creates a reusable email, as a block design or HTML, and publishes it as version 1 for transactional sends. See [Templates](https://kirora.io/docs/api/templates#create-an-email-template).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

```text
The body (--data) is one of:
  { kind: "design", schemaVersion, blocks*, theme, language, name*, plainTextOverride, transactionalDefaults, translations, alias, tags }
  { kind*: "html", html*, name*, plainTextOverride, transactionalDefaults, translations, alias, tags }

Examples:
  A monthly newsletter brought as HTML, kept as code:
    $ kirora templates create -d '{"kind":"html","name":"Monthly newsletter","html":"<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><style>p{font-family:Arial,sans-serif}</style></head><body><h1>The Acme Shop monthly</h1><p>Hi {{ contact.firstName | default: \"there\" }}, here is what is new.</p><p><a href=\"{{unsubscribe_url}}\">Unsubscribe</a></p></body></html>"}'
  A welcome email, created with an integration key: live as version 1:
    $ kirora templates create -d '{"name":"Welcome email","blocks":[{"id":"title","type":"heading","text":"Welcome to Acme Shop","size":"28px"},{"id":"intro","type":"text","text":"Hi {{ contact.firstName }}, thanks for joining. Your first order ships free."},{"id":"shop","type":"button","text":"Start shopping","href":"https://acme-shop.com"},{"id":"store-footer","type":"shared","sharedBlockId":"0192f3d1-3c4d-7e5f-8a61-7c8d9e0f1a2b"},{"id":"footer","type":"footer","text":"{{ org.name }}\n{{ org.address }}","locked":true}],"theme":{"bodyFontFamily":"Arial, sans-serif","headingFontFamily":"Georgia, serif","cardBackgroundColor":"#ffffff","canvasBackgroundColor":"#f4f1ec","textColor":"#1f2933","accentColor":"#b4461f","linkColor":"#b4461f","cardWidth":"600px","cardBorderRadius":"6px","buttonStyle":"solid"},"transactionalDefaults":{"subject":"Welcome to Acme Shop","previewText":"Your first order ships free","from":"Acme Shop <hello@mail.acme-shop.com>","replyTo":"support@acme-shop.com"},"alias":"welcome","tags":["Onboarding"]}'
  The same email, created with an agent key: a draft until a person publishes it:
    $ kirora templates create -d '{"name":"Welcome email","blocks":[{"id":"title","type":"heading","text":"Welcome to Acme Shop","size":"28px"},{"id":"intro","type":"text","text":"Hi {{ contact.firstName }}, thanks for joining. Your first order ships free."},{"id":"shop","type":"button","text":"Start shopping","href":"https://acme-shop.com"},{"id":"store-footer","type":"shared","sharedBlockId":"0192f3d1-3c4d-7e5f-8a61-7c8d9e0f1a2b"},{"id":"footer","type":"footer","text":"{{ org.name }}\n{{ org.address }}","locked":true}],"theme":{"bodyFontFamily":"Arial, sans-serif","headingFontFamily":"Georgia, serif","cardBackgroundColor":"#ffffff","canvasBackgroundColor":"#f4f1ec","textColor":"#1f2933","accentColor":"#b4461f","linkColor":"#b4461f","cardWidth":"600px","cardBorderRadius":"6px","buttonStyle":"solid"},"transactionalDefaults":{"subject":"Welcome to Acme Shop","previewText":"Your first order ships free","from":"Acme Shop <hello@mail.acme-shop.com>","replyTo":"support@acme-shop.com"},"alias":"welcome","tags":["Onboarding"]}'

API reference: https://kirora.io/docs/api/reference/createTemplate
```

## kirora templates delete <id>

Delete a template. `DELETE /v1/templates/{id}`, needs `templates:write`.

Deletes a template and its versions. Transactional sends that name it fail with 404 afterwards. See [Templates](https://kirora.io/docs/api/templates#delete-a-template).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteTemplate
```

## kirora templates duplicate <id>

Duplicate a template. `POST /v1/templates/{id}/duplicate`, needs `templates:write`.

Copies a template's draft into a new template, published as version 1. See [Templates](https://kirora.io/docs/api/templates#duplicate-a-template).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | The name of the copy; when omitted, "Copy of" the original's, with " (2)", " (3)"… if that is taken. |

```text
Examples:
  A copy under a new name, live as version 1:
    $ kirora templates duplicate <id> -d '{"name":"Welcome email, spring"}'

API reference: https://kirora.io/docs/api/reference/duplicateTemplate
```

## kirora templates gallery

List sample emails and theme presets. `GET /v1/templates/gallery`, needs `templates:read`.

Lists finished sample emails and coordinated theme presets to start a template from. See [Templates](https://kirora.io/docs/api/templates#list-sample-emails-and-theme-presets).

```text
API reference: https://kirora.io/docs/api/reference/getTemplateGallery
```

## kirora templates get <id>

Retrieve a template. `GET /v1/templates/{id}`, needs `templates:read`.

Returns one template including its full content: a design's block tree and theme, or an HTML template's `html`. See [Templates](https://kirora.io/docs/api/templates#retrieve-a-template).

```text
API reference: https://kirora.io/docs/api/reference/getTemplate
```

## kirora templates list

List templates. `GET /v1/templates`, needs `templates:read`.

Lists the templates in this workspace without their content. See [Templates](https://kirora.io/docs/api/templates#list-templates).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Part of the template's name, ignoring case. |
| `--tag <value>` | Only items carrying this tag, its name matched without case. |

```text
API reference: https://kirora.io/docs/api/reference/listTemplates
```

## kirora templates publish <id>

Publish a template. `POST /v1/templates/{id}/publish`, needs `templates:write`.

Makes the draft the next published version, which transactional sends use from then on. Agent keys are refused with 403. See [Templates](https://kirora.io/docs/api/templates#publish-a-template).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/publishTemplate
```

## kirora templates render <id>

Render a saved template. `POST /v1/templates/{id}/render`, needs `templates:read`.

Renders a saved template to the subject, HTML and plain text a recipient would get, without sending anything. See [Templates](https://kirora.io/docs/api/templates#render-a-saved-template).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--draft`, `--no-draft` | `true` renders the current draft; left out, the published version. |
| `--template-version <number>` | A published version to render instead of the current one. |
| `--context <value>` | HTML only. `marketing` adds the postal address and unsubscribe link; `transactional` (the default) adds nothing. One of `marketing`, `transactional`. |

```text
Body fields only --data can carry (* required):
  contact  one of { contactId* } | { externalId* } | { email* }
           A contact whose values fill the merge tags and decide each block's `visibleIf`.
  data     object
           Sample data for `{{ event.properties.* }}` tags and repeat lists.

Examples:
  Render what sends use, as one contact would see it:
    $ kirora templates render <id> -d '{"contact":{"externalId":"customer-881"}}'
  Render the draft with merge tags at their defaults:
    $ kirora templates render <id> -d '{"draft":true}'

API reference: https://kirora.io/docs/api/reference/renderTemplate
```

## kirora templates render-content

Render a design or HTML. `POST /v1/templates/render`, needs `templates:read`.

Renders a block design or HTML sent in the request to the HTML and plain text a recipient would get, without saving anything. See [Templates](https://kirora.io/docs/api/templates#render-a-design-or-html).

- `-d, --data` takes the whole JSON body; flags set fields on top.

```text
The body (--data) is one of:
  { kind: "design", schemaVersion, blocks*, theme, language, plainTextOverride, contact, subject, data }
  { kind*: "html", html*, context: "marketing" | "transactional", plainTextOverride, contact, subject, data }

Examples:
  Render a design for one contact without saving it:
    $ kirora templates render-content -d '{"blocks":[{"id":"title","type":"heading","text":"Welcome to Acme Shop","size":"28px"},{"id":"intro","type":"text","text":"Hi {{ contact.firstName }}, thanks for joining. Your first order ships free."},{"id":"shop","type":"button","text":"Start shopping","href":"https://acme-shop.com"},{"id":"store-footer","type":"shared","sharedBlockId":"0192f3d1-3c4d-7e5f-8a61-7c8d9e0f1a2b"},{"id":"footer","type":"footer","text":"{{ org.name }}\n{{ org.address }}","locked":true}],"theme":{"bodyFontFamily":"Arial, sans-serif","headingFontFamily":"Georgia, serif","cardBackgroundColor":"#ffffff","canvasBackgroundColor":"#f4f1ec","textColor":"#1f2933","accentColor":"#b4461f","linkColor":"#b4461f","cardWidth":"600px","cardBorderRadius":"6px","buttonStyle":"solid"},"contact":{"contactId":"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d"},"subject":"Welcome to Acme Shop"}'
  Preview HTML in the code editor: what saving keeps, and what it removes:
    $ kirora templates render-content -d '{"kind":"html","html":"<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><style>p{font-family:Arial,sans-serif}</style></head><body><h1>The Acme Shop monthly</h1><p>Hi {{ contact.firstName | default: \"there\" }}, here is what is new.</p><p><a href=\"{{unsubscribe_url}}\">Unsubscribe</a></p><script>track()</script></body></html>"}'

API reference: https://kirora.io/docs/api/reference/renderTemplateContent
```

## kirora templates send-test

Send a test email. `POST /v1/templates/test-send`, needs `templates:write`.

Sends the design or HTML in the request as a test email to one workspace member or test-list contact, from a verified sending domain. See [Templates](https://kirora.io/docs/api/templates#send-a-test-email).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

```text
The body (--data) is one of:
  { kind: "design", schemaVersion, blocks*, theme, language, plainTextOverride, contact, subject*, data, from, to, toContactId }
  { kind*: "html", html*, context: "marketing" | "transactional", plainTextOverride, contact, subject*, data, from, to, toContactId }

Examples:
  Send a draft to a workspace member, filled in for one contact:
    $ kirora templates send-test -d '{"blocks":[{"id":"title","type":"heading","text":"Welcome to Acme Shop","size":"28px"},{"id":"intro","type":"text","text":"Hi {{ contact.firstName }}, thanks for joining. Your first order ships free."},{"id":"shop","type":"button","text":"Start shopping","href":"https://acme-shop.com"},{"id":"store-footer","type":"shared","sharedBlockId":"0192f3d1-3c4d-7e5f-8a61-7c8d9e0f1a2b"},{"id":"footer","type":"footer","text":"{{ org.name }}\n{{ org.address }}","locked":true}],"theme":{"bodyFontFamily":"Arial, sans-serif","headingFontFamily":"Georgia, serif","cardBackgroundColor":"#ffffff","canvasBackgroundColor":"#f4f1ec","textColor":"#1f2933","accentColor":"#b4461f","linkColor":"#b4461f","cardWidth":"600px","cardBorderRadius":"6px","buttonStyle":"solid"},"contact":{"contactId":"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d"},"subject":"Welcome to Acme Shop","to":"owner@acme-shop.com"}'

API reference: https://kirora.io/docs/api/reference/sendTemplateTest
```

## kirora templates update <id>

Update a template. `PATCH /v1/templates/{id}`, needs `templates:write`.

Edits a template's draft; transactional sends keep the published version until you publish. See [Templates](https://kirora.io/docs/api/templates#update-a-template).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` |  |
| `--schema-version <number>` | The block format version. A design only. |
| `--language <value>` | The email's language. A design only: an HTML template's `<html lang>` says it. |
| `--html <value>` | The whole email. An HTML template only: the kind never changes. |
| `--plain-text-override <value>`, `--no-plain-text-override` (clears it) | Plain text sent instead of the version generated from the design or HTML; `null` clears it. |
| `--alias <value>`, `--no-alias` (clears it) | Unique in the workspace; a transactional send may name the template by it in `email.template`. Null clears it. |
| `--tags <values...>` | Replaces the tags whole (`[]` removes them), matched without case. |
| `--expected-revision <number>` | The `revision` you read. When it is no longer current the update is refused with 409 `REVISION_CONFLICT`, whose details carry the current revision, `updatedAt` and who made the change. Omit it to overwrite whatever is there. |

```text
Body fields only --data can carry (* required):
  blocks                 list of one of { id*, type*: "header", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, width, align: "left" | "center" | "right", href } | { id*, type*: "heading", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, size: "28px" | "22px" | "18px", align: "left" | "center" | "right", weight: "regular" | "bold" } | { id*, type*: "text", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, align: "left" | "center" | "right" } | { id*, type*: "image", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, width, align: "left" | "center" | "right", href } | { id*, type*: "button", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, href, align: "left" | "center" | "right", fullWidth, color, buttonStyle: "solid" | "outline" } | { id*, type*: "divider", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", thickness, color, lineStyle: "solid" | "dashed" | "dotted", width: "100%" | "75%" | "50%" | "25%", align: "left" | "center" | "right" } | { id*, type*: "spacer", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", size } | { id*, type*: "columns", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", widths, valign: "top" | "middle" | "bottom", stackOnMobile, columns* } | { id*, type*: "columns3", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", widths, valign: "top" | "middle" | "bottom", stackOnMobile, columns* } | { id*, type*: "imagetext", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, text, side: "left" | "right" } | { id*, type*: "imagegroup", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", count: one of 2 | 3, images } | { id*, type*: "boxed", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, align: "left" | "center" | "right" } | { id*, type*: "quote", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text, text2 } | { id*, type*: "list", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text } | { id*, type*: "product", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", weight: "regular" | "bold", text, text2, desc, href, src, alt } | { id*, type*: "video", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", src, alt, text, href } | { id*, type*: "social", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", align: "left" | "center" | "right", links, display: "icons" | "both" | "text", iconStyle: "color" | "dark" | "light" } | { id*, type*: "menu", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", links, align: "left" | "center" | "right", separator: "none" | "bar" | "dot" } | { id*, type*: "html", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", text } | { id*, type*: "section", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", backgroundImage, blocks* } | { id*, type*: "footer", style, text, locked: true, align: "left" | "center" | "right", unsubscribeLink, unsubscribeLabel } | { id*, type*: "repeat", style, visibleIf, visibleIfPresent, showOn: "mobile" | "desktop", list*, limit, blocks* } | { id*, type*: "shared", style, visibleIfPresent, showOn: "mobile" | "desktop", sharedBlockId*, override }
                         The blocks.
  theme                  { bodyFontFamily, headingFontFamily, cardBackgroundColor, canvasBackgroundColor, textColor, accentColor, linkColor, headingColor, buttonTextColor, baseFontSize: "14px" | "15px" | "16px" | "17px" | "18px", cardWidth: "560px" | "600px" | "680px", cardBorderRadius: "0px" | "6px" | "12px" | "16px" | "24px" | "999px", buttonBorderRadius: "0px" | "6px" | "12px" | "16px" | "24px" | "999px", buttonStyle: "solid" | "outline" }
                         Theme values this email overrides.
  transactionalDefaults  { subject, previewText, from, replyTo }
                         The subject, preview text and sender a transactional send of this template uses unless the send gives its own.
  translations           object
                         Replaces the translations whole; `null` removes them.

Examples:
  Change the subject, guarding against a concurrent edit:
    $ kirora templates update <id> -d '{"transactionalDefaults":{"subject":"Welcome to Acme Shop, {{ contact.firstName }}"},"expectedRevision":1}'

API reference: https://kirora.io/docs/api/reference/updateTemplate
```

## kirora templates versions get [template-id] [template-version]

Retrieve a template version. `GET /v1/templates/{id}/versions/{version}`, needs `templates:read`.

Returns one published version of a template with its full content, shared blocks and brand kit. See [Templates](https://kirora.io/docs/api/templates#retrieve-a-template-version).

- Each id is an argument, in order, or a flag: `--template-id`, `--template-version`.

```text
API reference: https://kirora.io/docs/api/reference/getTemplateVersion
```

## kirora templates versions list <id>

List a template's versions. `GET /v1/templates/{id}/versions`, needs `templates:read`.

Lists a template's published versions, newest first, without their content. The newest is the one sends use. See [Templates](https://kirora.io/docs/api/templates#list-a-templates-versions).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |

```text
API reference: https://kirora.io/docs/api/reference/listTemplateVersions
```

## kirora templates versions restore [template-id] [template-version]

Restore a template version. `POST /v1/templates/{id}/versions/{version}/restore`, needs `templates:write`.

Restores an earlier version by publishing its content as the next version. Agent keys are refused with 403. See [Templates](https://kirora.io/docs/api/templates#restore-a-template-version).

- Each id is an argument, in order, or a flag: `--template-id`, `--template-version`.
- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/restoreTemplateVersion
```
