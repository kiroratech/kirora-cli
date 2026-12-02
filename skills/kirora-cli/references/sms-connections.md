<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora sms-connections

An SMS connection is the workspace's own Twilio, Infobip or Termii account, which its SMS are sent through and paid for at the provider.

## kirora sms-connections get <id>

Retrieve an SMS connection. `GET /v1/sms-connections/{id}`, needs `sms:read`.

One connection, with the provider balance (read at most every 5 minutes) and, for Termii, whether a delivery report has arrived.

```text
API reference: https://kirora.io/docs/api/reference/getSmsConnection
```

## kirora sms-connections list

List SMS connections. `GET /v1/sms-connections`, needs `sms:read`.

The workspace's own Twilio, Infobip and Termii accounts it sends SMS through, with whether each is blocked (`credentials_refused` or `insufficient_funds`). Credentials are never returned; the callback URLs are returned to admins only.

```text
API reference: https://kirora.io/docs/api/reference/listSmsConnections
```
