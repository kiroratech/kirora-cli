<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora sms-sender-groups

An SMS sender is a number, short code, Messaging Service or sender ID of a connection, and a sender group picks one per destination country.

## kirora sms-sender-groups get <id>

Retrieve an SMS sender group. `GET /v1/sms-sender-groups/{id}`, needs `sms:read`.

One sender group: its members, the countries each serves, and its fallback member. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-an-sms-sender-group).

```text
API reference: https://kirora.io/docs/api/reference/getSmsSenderGroup
```

## kirora sms-sender-groups list

List SMS sender groups. `GET /v1/sms-sender-groups`, needs `sms:read`.

Groups a message names in `senderId` like a sender: each recipient gets the member for their phone's country, else the fallback member, else the message is skipped (`no_sender_for_country`). See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-sms-sender-groups).

```text
API reference: https://kirora.io/docs/api/reference/listSmsSenderGroups
```
