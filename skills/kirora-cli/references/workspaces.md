<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora workspaces

Partner workspaces let a platform offer messaging to its own customers, one workspace per customer, created and run with a partner key and the `Kirora-Workspace` header.

## kirora workspaces cancel-deletion <external-id>

Cancel a tenant workspace's deletion. `POST /v1/workspaces/{externalId}/cancel-deletion`, needs `workspaces:manage`.

Cancels a tenant workspace's pending deletion, keeping the workspace. Partner keys only. New sends work again; messages skipped while it was being deleted are not sent. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#cancel-a-tenant-workspaces-deletion).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/cancelWorkspaceDeletion
```

## kirora workspaces create

Create a tenant workspace. `POST /v1/workspaces`, needs `workspaces:manage`.

Creates a child workspace for one tenant of your product, identified by your own `externalId`. Partner keys only. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#create-a-tenant-workspace).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** |
| `--external-id <id>` | **Required.** Your own id for the tenant (up to 128 letters, digits, `.`, `:`, `_`, `-`); unique among your workspaces. |
| `--country <value>` | **Required.** Two-letter ISO 3166-1 country code. |
| `--timezone <value>` | IANA timezone, such as `Europe/Berlin`. |
| `--currency <value>` | ISO 4217, the currency the tenant prices in; its revenue totals convert into it. Omitted: the country's. |
| `--website <url>`, `--no-website` (clears it) | The business's website. |
| `--mail-kind <value>`, `--no-mail-kind` (clears it) | What the workspace sends. One of `marketing`, `transactional`, `both`. |
| `--contact-opt-in <value>`, `--no-contact-opt-in` (clears it) | How its contacts agreed to hear from it: a signup form, checkout, an app. |

```text
Examples:
  A workspace for one of your tenants:
    $ kirora workspaces create -d '{"name":"Juniper Kitchen London","externalId":"tenant-london-01","country":"GB","timezone":"Europe/London"}'

API reference: https://kirora.io/docs/api/reference/createWorkspace
```

## kirora workspaces delete <external-id>

Delete a tenant workspace. `DELETE /v1/workspaces/{externalId}`, needs `workspaces:manage`.

Deletes a tenant workspace and everything in it after a grace period, which you can cancel before then. Partner keys only. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#delete-a-tenant-workspace).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteWorkspace
```

## kirora workspaces get <external-id>

Retrieve a tenant workspace. `GET /v1/workspaces/{externalId}`, needs `workspaces:manage`.

Returns a tenant workspace, looked up by your `externalId`. Partner keys only. A workspace another partner owns is 404, the same as one that does not exist. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-a-tenant-workspace).

```text
API reference: https://kirora.io/docs/api/reference/getWorkspace
```

## kirora workspaces list

List your tenant workspaces. `GET /v1/workspaces`, needs `workspaces:manage`.

Lists your tenant workspaces, newest first. Partner keys only. Results are cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it comes back `null`. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-your-tenant-workspaces).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |

```text
API reference: https://kirora.io/docs/api/reference/listWorkspaces
```

## kirora workspaces resume <external-id>

Resume a tenant workspace. `POST /v1/workspaces/{externalId}/resume`, needs `workspaces:manage`.

Resumes a suspended tenant workspace, lifting the suspension. Partner keys only. Messages skipped while suspended are not sent again; send or schedule anew. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#resume-a-tenant-workspace).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/resumeWorkspace
```

## kirora workspaces suspend <external-id>

Suspend a tenant workspace. `POST /v1/workspaces/{externalId}/suspend`, needs `workspaces:manage`.

Suspends a tenant workspace, stopping every send in it without touching your other tenants. Partner keys only. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#suspend-a-tenant-workspace).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/suspendWorkspace
```

## kirora workspaces update <external-id>

Update a tenant workspace. `PATCH /v1/workspaces/{externalId}`, needs `workspaces:manage`.

Changes a tenant workspace's name, country or timezone; a field left out is unchanged. Partner keys only. The timezone decides local-time sends and report days. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#update-a-tenant-workspace).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` |  |
| `--country <value>` | Two-letter ISO 3166-1 country code. |
| `--timezone <value>` | IANA timezone, such as `Europe/Berlin`. |
| `--currency <value>` | ISO 4217; changing it reconverts every revenue total. |
| `--website <url>`, `--no-website` (clears it) | The business's website. |
| `--mail-kind <value>`, `--no-mail-kind` (clears it) | What the workspace sends. One of `marketing`, `transactional`, `both`. |
| `--contact-opt-in <value>`, `--no-contact-opt-in` (clears it) | How its contacts agreed to hear from it: a signup form, checkout, an app. |

```text
Examples:
  Rename the workspace:
    $ kirora workspaces update <external-id> -d '{"name":"Juniper Kitchen UK"}'

API reference: https://kirora.io/docs/api/reference/updateWorkspace
```
