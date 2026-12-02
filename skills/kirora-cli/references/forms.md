<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora forms

A form is a hosted sign-up, contact or waitlist form that creates or updates contacts and records the consent they give.

## kirora forms archive <id>

Archive a form. `POST /v1/forms/{id}/archive`, needs `forms:write`.

Hides the form from the list (`GET /v1/forms` leaves archived forms out unless `archived=true`) and stops it serving: a published form disappears from the sites embedding it. Its status, submissions and contacts stay. See [Forms](https://kirora.io/docs/api/forms#archive-a-form).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/archiveForm
```

## kirora forms create

Create a form. `POST /v1/forms`, needs `forms:write`.

Creates a hosted form in draft, such as a sign-up, contact, waitlist or registration form. The response carries `url`, the hosted link. See [Forms](https://kirora.io/docs/api/forms#create-a-form).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** |
| `--heading <value>`, `--no-heading` (clears it) | What visitors see above the fields; `null` clears it. |
| `--intro <value>`, `--no-intro` (clears it) | A line or two under the heading; `null` clears it. |
| `--slug <value>`, `--no-slug` (clears it) | The readable part of the form's link, unique across every workspace; `null` clears it. |
| `--accepting-submissions`, `--no-accepting-submissions` | `false` closes the form by hand, whatever its closing time and limit. |
| `--closes-at <date-time>`, `--no-closes-at` (clears it) | When the form closes; `null` for never. |
| `--max-submissions <number>`, `--no-max-submissions` (clears it) | The form closes once it has taken this many submissions (honeypot catches aside); `null` for no limit. |
| `--closed-message <value>`, `--no-closed-message` (clears it) | What a closed form shows; `null` shows the default wording. |
| `--location <value>` | Where the form sits on your site, a label you choose such as `website-footer`; defaults to `form`. |
| `--list-id <id>`, `--no-list-id` (clears it) | The list every submitter is added to; `null` while the draft has none. A form cannot be published without one. |
| `--allowed-origins <urls...>` | Site origins (scheme and host, no path) the embed may load from, such as `https://example.com`. |
| `--double-opt-in`, `--no-double-opt-in` | Ask submitters to confirm by email before they are subscribed. |
| `--notify-user-ids <ids...>` | Users of this workspace to tell about each submission. |

```text
Body fields only --data can carry (* required):
  share         { title, description, imageUrl }
                How the form's link previews in chat and social apps; `null` clears it.
  fields*       list of { key*, type*: "email" | "text" | "textarea" | "select" | "checkbox" | "date" | "phone", label*, placeholder, required, options }
                The fields, top to bottom.
  hiddenFields  object
                Values saved on each submitter with no field shown, each a contact attribute. Default: {}.
  theme         { mode: "light" | "dark", accentColor, backgroundColor, textColor, buttonColor, buttonTextColor, fontFamily: "system" | "sans" | "serif" | "mono" | "inter" | "roboto" | "open-sans" | "lato" | "montserrat" | "poppins" | "source-sans-3" | "nunito" | "raleway" | "work-sans" | "dm-sans" | "manrope" | "ibm-plex-sans" | "noto-sans" | "rubik" | "karla" | "merriweather" | "lora" | "playfair-display" | "libre-baskerville" | "source-serif-4" | "eb-garamond" | "ibm-plex-mono" | "jetbrains-mono", borderRadius, buttonLabel, inputs, button, layout }
  display       one of { mode*: "inline" } | { mode*: "popup", delay, scrollPercent, exitIntent, urlMatch, hideFor, hideAfterSubmit }
  captcha       one of { mode*: "kirora" } | { mode*: "own", siteKey*, secretKey }
                CAPTCHA for submissions; `null` for none.
  consent*      { required*: true, label*, sms }
                The consent box every submitter must tick.
  success       one of { type*: "message", message* } | { type*: "redirect", redirectUrl* }
                What happens after a submission. Default: {"type":"message","message":"Thanks for signing up."}.

Examples:
  A newsletter signup with double opt-in:
    $ kirora forms create -d '{"name":"Newsletter signup","heading":"Join the Acme Shop newsletter","intro":"New arrivals and offers, once a week.","location":"website-footer","slug":"acme-newsletter","share":{"title":"Get the Acme Shop newsletter"},"hiddenFields":{"signup_campaign":{"source":"link","param":"utm_campaign"}},"listId":"0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e","fields":[{"key":"email","type":"email","label":"Email address","placeholder":"you@example.com","required":true},{"key":"firstName","type":"text","label":"First name","required":false}],"allowedOrigins":["https://acme-shop.com"],"doubleOptIn":true,"notifyUserIds":[],"theme":{"accentColor":"#b4461f","fontFamily":"sans","buttonLabel":"Subscribe"},"consent":{"required":true,"label":"I agree to receive emails from Acme Shop and can unsubscribe at any time."},"success":{"type":"message","message":"Thanks. Check your inbox to confirm."}}'

API reference: https://kirora.io/docs/api/reference/createForm
```

## kirora forms delete <id>

Delete a form. `DELETE /v1/forms/{id}`, needs `forms:write`.

Deletes the form and stops accepting submissions for it. See [Forms](https://kirora.io/docs/api/forms#delete-a-form).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteForm
```

## kirora forms get <id>

Retrieve a form. `GET /v1/forms/{id}`, needs `forms:read`.

Returns one form including its field and consent configuration. See [Forms](https://kirora.io/docs/api/forms#retrieve-a-form).

```text
API reference: https://kirora.io/docs/api/reference/getForm
```

## kirora forms list

List forms. `GET /v1/forms`, needs `forms:read`.

Lists the forms in this workspace, optionally only those in one `status`. See [Forms](https://kirora.io/docs/api/forms#list-forms).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Part of the form's name, ignoring case. |
| `--status <value>` | Only forms in this status. One of `draft`, `published`. |
| `--archived`, `--no-archived` | `true` lists archived forms only; unset or `false` leaves them out. |

```text
API reference: https://kirora.io/docs/api/reference/listForms
```

## kirora forms metrics <id>

Retrieve a form's metrics. `GET /v1/forms/{id}/metrics`, needs `forms:read`.

Returns a form's submissions by outcome, views and the submit rate over the window (the last 30 days unless `from` and `to` say otherwise), split by where visitors came from (`byTrafficSource`) and how the form showed (`byPlacement`). See [Forms](https://kirora.io/docs/api/forms#retrieve-a-forms-metrics).

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |

```text
API reference: https://kirora.io/docs/api/reference/getFormMetrics
```

## kirora forms publish <id>

Publish a form. `POST /v1/forms/{id}/publish`, needs `forms:write`.

Puts the form live, so its link (`url`) and embeds take submissions and add each submitter to its list. See [Forms](https://kirora.io/docs/api/forms#publish-a-form).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/publishForm
```

## kirora forms submissions list <id>

List a form's submissions. `GET /v1/forms/{id}/submissions`, needs `contacts:read`.

Lists every submission of the form, newest first, with the contact it created or updated as that contact is now; `outcome` narrows the list. Reading them needs `contacts:read`, since each names a person. See [Forms](https://kirora.io/docs/api/forms#list-a-forms-submissions).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--outcome <value>` | Only submissions with this outcome. One of `created`, `updated`, `honeypot`, `pending`, `expired`. |
| `--created-after <date-time>` | Only submissions made at or after this time (inclusive): the form metrics' `window.from` to list what they counted. |
| `--created-before <date-time>` | Only submissions made before this time (exclusive): `window.to`. |

```text
API reference: https://kirora.io/docs/api/reference/listFormSubmissions
```

## kirora forms submissions submit <id>

Submit a form. `POST /v1/forms/{id}/submissions`, needs `contacts:write`.

Submits a double opt-in form for a person your own system signs up, and emails them the form's confirmation link. Send an `Idempotency-Key` to retry safely. See [Forms](https://kirora.io/docs/api/forms#submit-a-form).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

```text
Body fields only --data can carry (* required):
  fields*  object
           Answers by field `key`.
  choices  object
           Each checkbox field's ticked option values, by field `key`. Default: {}.

Examples:
  Sign up a person your system collected; they confirm by email:
    $ kirora forms submissions submit <id> -d '{"fields":{"email":"olivia@example.com","firstName":"Olivia"}}'

API reference: https://kirora.io/docs/api/reference/submitForm
```

## kirora forms unarchive <id>

Unarchive a form. `POST /v1/forms/{id}/unarchive`, needs `forms:write`.

Returns an archived form to the list. See [Forms](https://kirora.io/docs/api/forms#unarchive-a-form).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/unarchiveForm
```

## kirora forms unpublish <id>

Unpublish a form. `POST /v1/forms/{id}/unpublish`, needs `forms:write`.

Sets the form back to `draft`: its link and embeds stop taking submissions until it is published again. Its submissions and contacts stay. Unpublishing a draft returns it. Agent keys are refused with 403 `AGENT_KEY_REFUSED`. See [Forms](https://kirora.io/docs/api/forms#unpublish-a-form).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/unpublishForm
```

## kirora forms update <id>

Update a form. `PATCH /v1/forms/{id}`, needs `forms:write`.

Changes a form's fields, consent text or success behaviour. Publishing is its own call. See [Forms](https://kirora.io/docs/api/forms#update-a-form).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` |  |
| `--heading <value>`, `--no-heading` (clears it) | What visitors see above the fields; `null` clears it. |
| `--intro <value>`, `--no-intro` (clears it) | A line or two under the heading; `null` clears it. |
| `--slug <value>`, `--no-slug` (clears it) | The readable part of the form's link, unique across every workspace; `null` clears it. |
| `--accepting-submissions`, `--no-accepting-submissions` | `false` closes the form by hand, whatever its closing time and limit. |
| `--closes-at <date-time>`, `--no-closes-at` (clears it) | When the form closes; `null` for never. |
| `--max-submissions <number>`, `--no-max-submissions` (clears it) | The form closes once it has taken this many submissions (honeypot catches aside); `null` for no limit. |
| `--closed-message <value>`, `--no-closed-message` (clears it) | What a closed form shows; `null` shows the default wording. |
| `--location <value>` | Where the form sits on your site, a label you choose such as `website-footer`. |
| `--list-id <id>`, `--no-list-id` (clears it) | The list every submitter is added to; `null` clears it, which only a draft may. |
| `--allowed-origins <urls...>` | Site origins (scheme and host, no path) the embed may load from. |
| `--double-opt-in`, `--no-double-opt-in` | Ask submitters to confirm by email before they are subscribed. |
| `--notify-user-ids <ids...>` | Users of this workspace to tell about each submission. |

```text
Body fields only --data can carry (* required):
  share         { title, description, imageUrl }
                How the form's link previews in chat and social apps; `null` clears it.
  fields        list of { key*, type*: "email" | "text" | "textarea" | "select" | "checkbox" | "date" | "phone", label*, placeholder, required, options }
                The fields, top to bottom.
  hiddenFields  object
                Values saved on each submitter with no field shown, each a contact attribute.
  theme         { mode: "light" | "dark", accentColor, backgroundColor, textColor, buttonColor, buttonTextColor, fontFamily: "system" | "sans" | "serif" | "mono" | "inter" | "roboto" | "open-sans" | "lato" | "montserrat" | "poppins" | "source-sans-3" | "nunito" | "raleway" | "work-sans" | "dm-sans" | "manrope" | "ibm-plex-sans" | "noto-sans" | "rubik" | "karla" | "merriweather" | "lora" | "playfair-display" | "libre-baskerville" | "source-serif-4" | "eb-garamond" | "ibm-plex-mono" | "jetbrains-mono", borderRadius, buttonLabel, inputs, button, layout }
  display       one of { mode*: "inline" } | { mode*: "popup", delay, scrollPercent, exitIntent, urlMatch, hideFor, hideAfterSubmit }
  captcha       one of { mode*: "kirora" } | { mode*: "own", siteKey*, secretKey }
                CAPTCHA for submissions; `null` for none.
  consent       { required*: true, label*, sms }
                The consent box every submitter must tick.
  success       one of { type*: "message", message* } | { type*: "redirect", redirectUrl* }
                What happens after a submission.

Examples:
  Change the heading visitors see:
    $ kirora forms update <id> -d '{"heading":"Get 10% off your first order"}'

API reference: https://kirora.io/docs/api/reference/updateForm
```
