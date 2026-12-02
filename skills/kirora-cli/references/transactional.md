<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora transactional

Transactional messages are one-off email or push sends to one recipient, such as receipts and password resets, that a person needs whatever their marketing choices.

## kirora transactional cancel-scheduled <id>

Cancel a scheduled transactional message. `POST /v1/transactional/messages/{id}/cancel`, needs `transactional:send`.

Stops a message sent with `sendAt` before it goes, and returns its allowance to the plan. See [Transactional messages](https://kirora.io/docs/api/transactional#cancel-a-scheduled-transactional-message).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/cancelScheduledTransactionalMessage
```

## kirora transactional send

Send a transactional message. `POST /v1/transactional/messages`, needs `transactional:send`.

Sends a one-off message to one recipient, such as a receipt or a password reset, on email, push, SMS or several channels at once. It skips campaigns and marketing preferences but respects suppression. See [Transactional messages](https://kirora.io/docs/api/transactional#send-a-transactional-message).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--sensitive`, `--no-sensitive` | Set when the message carries a secret. |
| `--correlation-id <id>` | Your own reference for this send, echoed on its webhooks and its read. |
| `--send-at <date-time>` | When to send, up to 90 days ahead, with its UTC offset. |
| `--fallback-order <values...>` | The channels to try, each once, in order. |

```text
Body fields only --data can carry (* required):
  to*    one of { contactId* } | { externalId* } | { email* } | { phone* }
         Who receives it.
  data   object
         Values the content reads as `{{ data.<key> }}`: a stored template, inline email, the push `title` and `body` and the SMS `body` alike.
  email  one of { template*, language, subject, previewText, from, replyTo, attachments, threading, tracking, cc, bcc } | { subject*, previewText, html*, text, from*, replyTo, attachments, threading, tracking, cc, bcc, mergeTags }
         Inline (`subject`, `from`, `html`), or a stored template by `template`; either may carry `attachments`, `threading`, `tracking`, `cc` and `bcc`.
  push   { title*, body*, actionUrl, imageUrl, iconUrl, data, buttons, collapseKey, sound, badge, ttl, urgency: "high" | "normal", translations, overrides, pushProjectId }
         A push notification to the contact's devices.
  sms    { senderId, body* }
         A text message to the contact's phone, from the workspace's connected SMS provider.

Examples:
  Email from a stored template:
    $ kirora transactional send -d '{"to":{"externalId":"customer-4821"},"correlationId":"order-1001","data":{"order_id":"1001","total":"$45.00","item_count":3},"email":{"template":"order-receipt"}}'
  Email written in the request:
    $ kirora transactional send -d '{"to":{"email":"olivia@example.com"},"sensitive":true,"data":{"code":"482913"},"email":{"subject":"Your sign-in code","from":"Juniper Kitchen <security@juniperkitchen.com>","html":"<p>Your code is <strong>{{ data.code }}</strong>. It expires in 10 minutes.</p>","text":"Your code is {{ data.code }}. It expires in 10 minutes."}}'
  Push and email together:
    $ kirora transactional send -d '{"to":{"contactId":"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d"},"correlationId":"delivery-7731","push":{"pushProjectId":"0192f3a1-91d4-7b2a-8c3e-4d5e6f7a8b9c","title":"Order {{ data.order_id }} is on its way","body":"Arriving {{ data.eta }}."},"data":{"order_id":"7731","eta":"Thursday"},"email":{"template":"order-shipped"}}'

API reference: https://kirora.io/docs/api/reference/sendTransactionalMessage
```

## kirora transactional send-batch

Send transactional messages in a batch. `POST /v1/transactional/messages/batch`, needs `transactional:send`.

Sends up to 100 transactional messages in one request, each with its own result. See [Transactional messages](https://kirora.io/docs/api/transactional#send-transactional-messages-in-a-batch).

- `-d, --data` takes the whole JSON body; flags set fields on top.

```text
Body fields only --data can carry (* required):
  messages*  list of { idempotencyKey, message* }

Examples:
  Two receipts in one request:
    $ kirora transactional send-batch -d '{"messages":[{"idempotencyKey":"order-1001-receipt","message":{"to":{"externalId":"customer-4821"},"correlationId":"order-1001","data":{"order_id":"1001","total":"$45.00","item_count":3},"email":{"template":"order-receipt"}}},{"idempotencyKey":"order-1002-receipt","message":{"to":{"externalId":"customer-5307"},"correlationId":"order-1002","data":{"order_id":"1002","total":"$18.50","item_count":1},"email":{"template":"order-receipt"}}}]}'
  One message fails, the other goes:
    $ kirora transactional send-batch -d '{"messages":[{"idempotencyKey":"order-1003-receipt","message":{"to":{"externalId":"customer-4821"},"correlationId":"order-1003","data":{"order_id":"1003","total":"$24.00","item_count":2},"email":{"template":"order-receipt"}}},{"idempotencyKey":"order-1004-receipt","message":{"to":{"externalId":"customer-0000"},"correlationId":"order-1004","data":{"order_id":"1004","total":"$7.25","item_count":1},"email":{"template":"order-receipt"}}}]}'

API reference: https://kirora.io/docs/api/reference/sendTransactionalMessagesBatch
```
