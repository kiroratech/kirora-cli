<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora senders

A sender is a From address the workspace has saved, on one of its sending domains, with one default that new emails start with.

## kirora senders list

List senders. `GET /v1/senders`, needs `domains:read`.

Lists the workspace's saved From addresses, the default first, so an integration can pick one that can send. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-senders).

```text
API reference: https://kirora.io/docs/api/reference/listSenders
```
