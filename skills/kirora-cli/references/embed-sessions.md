<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora embed-sessions

Embed sessions let a partner's customers use Kirora's segment and email builders inside the partner's app for 15 minutes, without a key of their own.

## kirora embed-sessions create

Create an embed session. `POST /v1/embed-sessions`, needs `embed:write`.

Creates a short-lived token that lets the embedded segment and email builders act for one tenant. Partner keys only. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#create-an-embed-session).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--components <values...>` | **Required.** The builders the browser may load; each opens only the routes it needs. |
| `--include-attribute-values`, `--no-include-attribute-values` | Lets the session read attribute values and event property samples, for value suggestions. Off by default: they are the workspace's customer data. |
| `--test-send-to <emails...>` | Up to 5 addresses the email builder may send a test to, such as your signed-in user's. Defaults to none, which hides test sending. The builder can send to no other address. |

```text
Examples:
  A session for the segment and email builders:
    $ kirora embed-sessions create -d '{"components":["segment_builder","email_builder"],"testSendTo":["ada@acme-shop.com"]}'

API reference: https://kirora.io/docs/api/reference/createEmbedSession
```
