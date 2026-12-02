<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora sms-senders

An SMS sender is a number, short code, Messaging Service or sender ID of a connection, and a sender group picks one per destination country.

## kirora sms-senders get <id>

Retrieve an SMS sender. `GET /v1/sms-senders/{id}`, needs `sms:read`.

One sender, with whether it can send and whether it acts on STOP. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-an-sms-sender).

```text
API reference: https://kirora.io/docs/api/reference/getSmsSender
```

## kirora sms-senders list

List SMS senders. `GET /v1/sms-senders`, needs `sms:read`.

Lists the numbers, short codes, Messaging Services and sender IDs a message can name in `senderId`. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-sms-senders).

| Flag | |
| --- | --- |
| `--hidden`, `--no-hidden` | true lists only hidden senders; unset lists those not hidden. |

```text
API reference: https://kirora.io/docs/api/reference/listSmsSenders
```
