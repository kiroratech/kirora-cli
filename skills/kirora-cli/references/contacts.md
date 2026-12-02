<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora contacts

A contact is one person you can message, with their profile, custom attributes, consent on each channel and topic choices.

## kirora contacts consent-changes <id>

List a contact's consent changes. `GET /v1/contacts/{id}/consent-changes`, needs `contacts:read`.

Lists every grant and withdrawal of consent for this contact, newest first, with where each came from and who made it. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-consent-changes).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/listContactConsentChanges
```

## kirora contacts delete <id>

Delete a contact. `DELETE /v1/contacts/{id}`, needs `contacts:delete`.

Deletes one contact and its data, for a right-to-erasure request. It cannot be undone. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-contact).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/deleteContact
```

## kirora contacts delete-many

Delete contacts. `POST /v1/contacts/delete`, needs `contacts:delete`.

Deletes up to 100 contacts, each named by `contactId`, `externalId` or `email`, and reports an outcome per contact. See [Contacts](https://kirora.io/docs/api/contacts#delete-contacts).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.
- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
Body fields only --data can carry (* required):
  contacts*  list of one of { contactId* } | { externalId* } | { email* }

Examples:
  Delete two contacts:
    $ kirora contacts delete-many -d '{"contacts":[{"email":"olivia@example.com"},{"externalId":"customer-0000"}]}'

API reference: https://kirora.io/docs/api/reference/deleteContacts
```

## kirora contacts events <id>

List a contact's events. `GET /v1/contacts/{id}/events`, needs `events:read`.

Lists the events tracked against this contact, newest first, by when they happened: accepted events only, in the same shape as the event log. Events past the retention period are gone and not listed. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-events).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--name <value>` | Only events of this name. |
| `--occurred-after <date-time>` | Only events that happened at or after this time (inclusive). |
| `--occurred-before <date-time>` | Only events that happened before this time (exclusive). |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/listContactEvents
```

## kirora contacts export <id>

Export a contact's data. `GET /v1/contacts/{id}/export`, needs `contacts:read`.

Returns everything held about one contact, for answering a right-of-access request. Each export is recorded in the audit log. See [Contacts](https://kirora.io/docs/api/contacts#export-a-contacts-data).

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/getContactExport
```

## kirora contacts get <id>

Retrieve a contact. `GET /v1/contacts/{id}`, needs `contacts:read`.

Returns one contact, including its current email suppression state. See [Contacts](https://kirora.io/docs/api/contacts#retrieve-a-contact).

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/getContact
```

## kirora contacts identify

Create or update a contact. `POST /v1/contacts/identify`, needs `contacts:write`.

Creates or updates a contact, matched by `externalId`, then `email`, then `phone`, and creates it if none matches. This is the endpoint to use for ingestion. See [Contacts](https://kirora.io/docs/api/contacts#create-or-update-a-contact).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--external-id <id>`, `--no-external-id` (clears it) | Your own id for the contact, up to 255 characters. Identify matches on it first. |
| `--email <email>`, `--no-email` (clears it) |  |
| `--first-name <value>`, `--no-first-name` (clears it) |  |
| `--last-name <value>`, `--no-last-name` (clears it) |  |
| `--phone <value>`, `--no-phone` (clears it) | Phone number; normalised to E.164 (a leading `+` and country code). |
| `--timezone <value>`, `--no-timezone` (clears it) | IANA timezone, e.g. `Europe/London`; used for send-time scheduling. |
| `--country <value>`, `--no-country` (clears it) | ISO 3166-1 alpha-2 code. Omitted, it is inferred from the phone, else the timezone. |
| `--locale <value>`, `--no-locale` (clears it) | BCP 47 tag (`fr`, `fr-CA`), stored canonical: the language the contact reads, and how merge tags format numbers, dates and money for them. |
| `--lists <values...>` | Names of lists to add the contact to, matched without case; a list the workspace lacks is created. |

```text
Body fields only --data can carry (* required):
  dates       object
              Named calendar dates, merged key by key; `null` removes one.
  attributes  object
              Custom attributes, merged key by key; `null` removes one.
  consent     { email, push, sms, statement }
              Consent on each channel, and how the contact agreed.
  topics      object
              Topic choices keyed by topic id, set as `PUT /v1/contacts/{id}/topics/{topicId}` sets them.

Examples:
  By your own id, with consent:
    $ kirora contacts identify -d '{"externalId":"customer-4821","email":"olivia@example.com","firstName":"Olivia","lastName":"Bennett","phone":"+447700900123","timezone":"Europe/London","dates":{"birthday":"1992-03-14"},"attributes":{"plan":"pro","favourite_spice":"smoked paprika","orders":3},"consent":{"email":true,"statement":{"basis":"opted_in","evidence":"Checkout opt-in on shop.example.com"}}}'
  With topic choices:
    $ kirora contacts identify -d '{"externalId":"customer-4821","topics":{"0192f3b0-6a1b-7c2d-8e3f-4a5b6c7d8e9f":{"channels":{"email":true,"push":false}}}}'
  By email address only:
    $ kirora contacts identify -d '{"email":"olivia@example.com","attributes":{"orders":3}}'

API reference: https://kirora.io/docs/api/reference/identifyContact
```

## kirora contacts identify-batch

Identify contacts in a batch. `POST /v1/contacts/batch`, needs `contacts:write`.

Creates or updates up to 100 contacts in one request, each written as `POST /v1/contacts/identify` would. One failed contact does not stop the rest. See [Contacts](https://kirora.io/docs/api/contacts#identify-contacts-in-a-batch).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

```text
Body fields only --data can carry (* required):
  contacts*  list of one of { externalId* } | { email* } | { phone* }

Examples:
  One contact updated, two refused, each in its own result:
    $ kirora contacts identify-batch -d '{"contacts":[{"externalId":"customer-4821","email":"olivia@example.com","firstName":"Olivia","topics":{"0192f3b0-6a1b-7c2d-8e3f-4a5b6c7d8e9f":{"subscribed":true}}},{"externalId":"customer-9999","email":"olivia@example.com"},{"externalId":"customer-5310","email":"mateo@example.com","consent":{"email":true}}]}'

API reference: https://kirora.io/docs/api/reference/identifyContactsBatch
```

## kirora contacts installations delete [contact-id] [external-installation-id]

Delete a push installation. `DELETE /v1/contacts/{id}/installations/{externalInstallationId}`, needs `contacts:write`.

Stops push to one device of a contact, as the SDK does on sign-out; the record is kept, marked `active: false`. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-push-installation).

- Each id is an argument, in order, or a flag: `--contact-id`, `--external-installation-id`.
- Without a terminal it needs `--yes`: only for a deletion the user asked for.

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/deletePushInstallation
```

## kirora contacts installations list <id>

List a contact's push installations. `GET /v1/contacts/{id}/installations`, needs `contacts:read`.

Lists the devices and browsers registered against a contact, newest first, including inactive ones (`active: false` after a sign-out, a refused permission, or a provider reporting the device gone). The device token or browser subscription is never returned. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-push-installations).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/listPushInstallations
```

## kirora contacts installations register <id>

Register a push installation. `POST /v1/contacts/{id}/installations`, needs `contacts:write`.

Registers a device or browser subscription against a contact so push can reach it. Registering the same token again updates the existing installation. See [Contacts](https://kirora.io/docs/api/contacts#register-a-push-installation).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
The body (--data) is one of:
  { pushAppId*, externalInstallationId*, appVersion, osVersion, locale, timezone, permission*: "granted" | "denied", targetKind*: "apns_token" | "fcm_token" | "firebase_installation_id", target* }
  { pushAppId*, externalInstallationId*, appVersion, osVersion, locale, timezone, permission*: "granted" | "denied", targetKind*: "web_push_subscription", subscription* }
  { pushAppId*, externalInstallationId*, appVersion, osVersion, locale, timezone, permission*: "denied", lastSeenAt* }

Examples:
  An iPhone with its APNs token:
    $ kirora contacts installations register <id> -d '{"pushAppId":"0192f3d0-4b5c-7d6e-8f70-1a2b3c4d5e6f","externalInstallationId":"device-olivia-iphone","permission":"granted","targetKind":"apns_token","target":"740f4707bebcf74f9b7c25d48e3358945f6aa01da5ddb387462c7eaf61bb78ad","appVersion":"2.4.0","osVersion":"17.4.1","locale":"en-NG","timezone":"Europe/London"}'
  A browser web push subscription:
    $ kirora contacts installations register <id> -d '{"pushAppId":"0192f3d0-4b5c-7d6e-8f70-1a2b3c4d5e6f","externalInstallationId":"browser-olivia-chrome","permission":"granted","targetKind":"web_push_subscription","subscription":{"endpoint":"https://fcm.googleapis.com/fcm/send/dXNlci1zdWJzY3JpcHRpb24","expirationTime":null,"keys":{"p256dh":"BAcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc","auth":"CQkJCQkJCQkJCQkJCQkJCQ"}}}'

API reference: https://kirora.io/docs/api/reference/registerPushInstallation
```

## kirora contacts journeys <id>

List a contact's journey enrollments. `GET /v1/contacts/{id}/journeys`, needs `journeys:read`.

Lists every journey enrollment of this contact, newest first. Pass `status=active` for the journeys they are in now. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-journey-enrollments).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--status <value>` | Only enrollments in this status: `active` for the journeys they are in now. One of `active`, `completed`, `exited`. |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/listContactJourneys
```

## kirora contacts list

List contacts. `GET /v1/contacts`, needs `contacts:read`.

Lists the contacts in this workspace, newest first, with filters to narrow them. See [Contacts](https://kirora.io/docs/api/contacts#list-contacts).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Searches any part of the email address or name, ignoring case and accents in any script. |
| `--consent <value>` | Comma-separated channels, e.g. `email,push`: consent granted on each. |
| `--suppressed`, `--no-suppressed` | Whether email to the contact, or to its address, is suppressed. |
| `--list-id <id>` | Only members of this list. |
| `--segment-id <id>` | Only the segment's members as stored at its last background sweep. |
| `--rfm-group <value>` | Only customers the last scoring placed in this RFM group. One of `champions`, `loyal`, `cant_lose_them`, `potential_loyalists`, `new_customers`, `need_attention`, `about_to_sleep`, `at_risk`, `hibernating`, `lost`. |
| `--email-lost-after <date-time>` | Only contacts email lost at or after this time (inclusive): they withdrew email consent or were blocked, as audience growth's `lostContacts` counts them. |
| `--email-lost-before <date-time>` | Only contacts email lost before this time (exclusive). |
| `--push-device-lost-after <date-time>` | Only contacts with a push device lost at or after this time (inclusive). |
| `--push-device-lost-before <date-time>` | Only contacts with a push device lost before this time (exclusive). |
| `--email-lost-reason <value>` | Only contacts lost for this reason, as audience growth's `lost` splits them; with the two bounds, those lost for it in that time. One of `unsubscribed`, `bounced`, `complained`, `blocked`. |
| `--created-after <date-time>` | Only contacts created at or after this time (inclusive). |
| `--created-before <date-time>` | Only contacts created before this time (exclusive). |
| `--record-source <value>` | Only contacts first added this way (`recordSource.kind`). One of `dashboard`, `api`, `sdk`, `import`, `form`, `integration`, `transactional`, `unknown`. |
| `--record-source-id <id>` | With `recordSource`, only contacts added by this source (`recordSource.id`). |

```text
API reference: https://kirora.io/docs/api/reference/listContacts
```

## kirora contacts lists <id>

List a contact's lists. `GET /v1/contacts/{id}/lists`, needs `contacts:read`.

Returns the lists one contact belongs to, with the time each membership began. Results are cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it comes back `null`. The cursor is opaque — do not construct or parse one. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-lists).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/listContactLists
```

## kirora contacts merge <id>

Merge a contact into another. `POST /v1/contacts/{id}/merge`, needs `contacts:write`.

Merges a duplicate contact into the one `keep` names, for one person recorded twice. The duplicate is deleted, and this cannot be undone. See [Contacts](https://kirora.io/docs/api/contacts#merge-a-contact-into-another).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
Body fields only --data can carry (* required):
  keep*  one of { contactId* } | { externalId* } | { email* }
         The contact to keep, named one way; the contact in the path merges into it and is deleted.

Examples:
  Merge an email-only duplicate into Olivia:
    $ kirora contacts merge <id> -d '{"keep":{"externalId":"customer-4821"}}'

API reference: https://kirora.io/docs/api/reference/mergeContacts
```

## kirora contacts messages <id>

List a contact's messages. `GET /v1/contacts/{id}/messages`, needs `messages:read`.

Lists every message sent or attempted to this contact, from any source, newest first, with its outcome. Filter by `status`, `channel` or `messageType`; `createdAfter` (inclusive) and `createdBefore` (exclusive) bound when each was accepted. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-messages).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--status <value>` | Only messages in this status. One of `queued`, `sending`, `skipped`, `sent`, `failed`, `delivered`, `bounced`, `complained`. |
| `--channel <value>` | Only messages on this channel. One of `email`, `push`, `sms`. |
| `--message-type <value>` | Only messages of this type: `marketing` or `transactional`. One of `marketing`, `transactional`. |
| `--created-after <date-time>` | Only messages accepted at or after this time (inclusive). |
| `--created-before <date-time>` | Only messages accepted before this time (exclusive). |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/listContactMessages
```

## kirora contacts segments <id>

List a contact's segments. `GET /v1/contacts/{id}/segments`, needs `contacts:read`.

Lists the segments the contact is in, newest entry first, up to about 15 minutes behind a live evaluation. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-segments).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Part of the segment's name, ignoring case. |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/listContactSegments
```

## kirora contacts topics list <id>

List a contact's topics. `GET /v1/contacts/{id}/topics`, needs `contacts:read`.

Lists every topic, with whether it reaches this contact. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-topics).

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |

```text
API reference: https://kirora.io/docs/api/reference/listContactTopics
```

## kirora contacts topics set [contact-id] [topic-id]

Set a contact's topic choice. `PUT /v1/contacts/{id}/topics/{topicId}`, needs `contacts:write`.

Joins a contact to a topic or removes them from it, for every channel or for chosen channels. A `statement` is needed to join. See [Contacts](https://kirora.io/docs/api/contacts#set-a-contacts-topic-choice).

- Each id is an argument, in order, or a flag: `--contact-id`, `--topic-id`.
- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |
| `--subscribed`, `--no-subscribed` | Join (true) or leave (false) the topic on every channel; it clears each channel's own choice. |

```text
Body fields only --data can carry (* required):
  channels   object
             One channel's choice each, applied after `subscribed`; a channel left out keeps its choice.
  statement  { basis*: "opted_in" | "existing_customer", evidence*, consentedAt, wording }
             How the contact agreed; required to join on any channel.

Examples:
  Join by email, not by push:
    $ kirora contacts topics set <contact-id> <topic-id> -d '{"channels":{"email":true,"push":false},"statement":{"basis":"opted_in","evidence":"Preference centre"}}'
  Leave on every channel:
    $ kirora contacts topics set <contact-id> <topic-id> -d '{"subscribed":false}'

API reference: https://kirora.io/docs/api/reference/setContactTopic
```

## kirora contacts update <id>

Update a contact. `PATCH /v1/contacts/{id}`, needs `contacts:write`.

Updates the fields you send on an existing contact and leaves the rest alone. `attributes` merge key by key; `null` removes a key. See [Contacts](https://kirora.io/docs/api/contacts#update-a-contact).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--id-type <value>` | What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`). One of `id`, `externalId`, `email`. |
| `--external-id <id>`, `--no-external-id` (clears it) | Your own id for the contact, up to 255 characters. Identify matches on it first. |
| `--email <email>`, `--no-email` (clears it) |  |
| `--first-name <value>`, `--no-first-name` (clears it) |  |
| `--last-name <value>`, `--no-last-name` (clears it) |  |
| `--phone <value>`, `--no-phone` (clears it) | Phone number; normalised to E.164 (a leading `+` and country code). |
| `--timezone <value>`, `--no-timezone` (clears it) | IANA timezone, e.g. `Europe/London`; used for send-time scheduling. |
| `--country <value>`, `--no-country` (clears it) | ISO 3166-1 alpha-2 code. Omitted, it is inferred from the phone, else the timezone. |
| `--locale <value>`, `--no-locale` (clears it) | BCP 47 tag (`fr`, `fr-CA`), stored canonical: the language the contact reads, and how merge tags format numbers, dates and money for them. |

```text
Body fields only --data can carry (* required):
  dates       object
              Named calendar dates, merged key by key; `null` removes one.
  attributes  object
              Custom attributes, merged key by key; `null` removes one.
  consent     { email, push, sms, statement }
              Consent on each channel, and how the contact agreed.

Examples:
  Change a name and an attribute:
    $ kirora contacts update <id> -d '{"lastName":"Bennett","attributes":{"plan":"pro"}}'

API reference: https://kirora.io/docs/api/reference/updateContact
```
