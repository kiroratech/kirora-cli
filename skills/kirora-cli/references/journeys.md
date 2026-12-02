<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora journeys

A journey is an automation that contacts enter on a trigger, such as an event or joining a list, and move through step by step over time.

## kirora journeys activate <id>

Activate a journey. `POST /v1/journeys/{id}/activate`, needs `journeys:activate`.

Starts the journey running so matching contacts begin entering it, or resumes a paused one. It needs a whole journey and, for email steps, a verified sending domain. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#activate-a-journey).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--enroll-current-members`, `--no-enroll-current-members` | For a `list` or `segment` trigger: also enroll the people already in it. Default `false`. |

```text
Examples:
  A list journey also enrolls the people already on the list:
    $ kirora journeys activate <id> -d '{"enrollCurrentMembers":true}'

API reference: https://kirora.io/docs/api/reference/activateJourney
```

## kirora journeys activation-check <id>

Check a journey before activating. `GET /v1/journeys/{id}/activation-check`, needs `journeys:read`.

Lists everything activating the journey now would refuse, all at once and without activating it. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#check-a-journey-before-activating).

```text
API reference: https://kirora.io/docs/api/reference/getJourneyActivationCheck
```

## kirora journeys create

Create a journey. `POST /v1/journeys`, needs `journeys:write`.

Creates a multi-step automation in a draft state, which needs a name and a trigger and saves even when unfinished. It does not run until it is activated. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#create-a-journey).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | **Required.** |
| `--max-entries <number>`, `--no-max-entries` (clears it) | The most enrollments the journey starts over its life; `null` has no cap. |
| `--min-hours-between-sends <number>`, `--no-min-hours-between-sends` (clears it) | The least time, in hours (1–168), between two of this journey's messages to one contact. |
| `--tags <values...>` | Tag names, up to 20, matched without case; a tag the workspace lacks is created. On update, replaces the tags whole: `[]` removes them all. |

```text
Body fields only --data can carry (* required):
  trigger*        one of { type*: "event", name*, where, reentry } | { type*: "list", listId, reentry } | { type*: "segment", segmentId, on: "enter" | "exit", reentry } | { type*: "form", formId, where, reentry } | { type*: "attribute", key*, where, reentry } | { field*, recurrence*: "once" | "annual", offset, time*, leapDay: "feb28" | "mar1" | "skip", type*: "date" }
                  What starts an enrollment.
  exitConditions  list of one of { type*: "event", name*, where, matchTriggerProperty, includeEarlierEvents } | { type*: "conversion_goal" }
                  Events that end a contact's enrollment early. Default: [].
  steps*          list of one of { id*, name, type*: "wait", duration, until, businessDays, window, nextStep } | { id*, name, type*: "wait_until", event*, timeout*, onMatchStep*, onTimeoutStep* } | { id*, name, type*: "digest", gatherFor*, nextStep } | { id*, name, type*: "send", channel*: "email", content*, nextStep, onUnreachableStep, onFailureStep, topicId, transactional } | { id*, name, type*: "send", channel*: "push", content*, nextStep, onUnreachableStep, onFailureStep, topicId, transactional } | { id*, name, type*: "send", channel*: "sms", content*, nextStep, onUnreachableStep, onFailureStep, transactional } | { id*, name, type*: "branch", where*, onMatchStep*, otherwiseStep* } | { id*, name, type*: "filter", mode*: "once" | "continuous", rules*, onMatchStep*, otherwiseStep } | { id*, name, type*: "split", paths*, otherwiseStep* } | { id*, name, type*: "random_split", paths* } | { id*, name, type*: "action", action*, nextStep }
                  The steps; their order is the default path.
  messageLimits   { apply*, retryFor }
                  For the whole journey: a person over a limit skips that send and moves on.
  utm             { enabled*, source, medium, campaign, content, term }
                  Link tags for the journey's email, as on campaigns; unset follows the workspace.

Examples:
  Wait an hour after sign-up, then send a welcome email:
    $ kirora journeys create -d '{"name":"Welcome series","trigger":{"type":"event","name":"Signed Up","reentry":{"mode":"once"}},"steps":[{"id":"wait-an-hour","name":"Wait an hour","type":"wait","duration":{"value":1,"unit":"hours"}},{"id":"welcome-email","name":"Welcome email","type":"send","channel":"email","content":{"subject":"Welcome to Acme Shop","previewText":"Your first order ships free","from":"Acme Shop <hello@mail.acme-shop.com>","templateSnapshot":{"schemaVersion":1,"blocks":[{"id":"title","type":"heading","text":"Welcome to Acme Shop","size":"28px"},{"id":"intro","type":"text","text":"Hi {{ contact.firstName }}, your first order ships free."},{"id":"shop","type":"button","text":"Start shopping","href":"https://acme-shop.com"}],"theme":{}}},"nextStep":null}],"messageLimits":{"apply":true,"retryFor":{"value":24,"unit":"hours"}},"tags":["Onboarding"]}'

API reference: https://kirora.io/docs/api/reference/createJourney
```

## kirora journeys delete <id>

Delete a journey. `DELETE /v1/journeys/{id}`, needs `journeys:write`.

Deletes an ended journey, or one nobody has entered. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#delete-a-journey).

- Without a terminal it needs `--yes`: only for a deletion the user asked for.

```text
API reference: https://kirora.io/docs/api/reference/deleteJourney
```

## kirora journeys duplicate <id>

Duplicate a journey. `POST /v1/journeys/{id}/duplicate`, needs `journeys:write`.

Copies the journey definition into a new draft. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#duplicate-a-journey).

- `-d, --data` takes the whole JSON body; flags set fields on top.
- `--idempotency-key`: reuse the same key to retry safely.

| Flag | |
| --- | --- |
| `--name <value>` | The copy's name; defaults to "Copy of" and the original's, with " (2)", " (3)"… if that is taken. |
| `--tags <values...>` | The copy's tags; defaults to the original's. |

```text
Examples:
  A draft copy with its own name and tags:
    $ kirora journeys duplicate <id> -d '{"name":"Welcome series (Spain)","tags":["Onboarding","Spain"]}'

API reference: https://kirora.io/docs/api/reference/duplicateJourney
```

## kirora journeys end <id>

End a journey. `POST /v1/journeys/{id}/end`, needs `journeys:write`.

Ends the journey for good: nobody enters it again and every contact still partway through exits, so nothing more is sent. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#end-a-journey).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/endJourney
```

## kirora journeys get <id>

Retrieve a journey. `GET /v1/journeys/{id}`, needs `journeys:read`.

Returns one journey including its current step definition. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#retrieve-a-journey).

```text
API reference: https://kirora.io/docs/api/reference/getJourney
```

## kirora journeys list

List journeys. `GET /v1/journeys`, needs `journeys:read`.

Lists the journeys in this workspace, optionally only those in one `status`. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#list-journeys).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Part of the journey's name, ignoring case. |
| `--status <value>` | Only journeys in this status. One of `draft`, `active`, `paused`, `ended`. |
| `--tag <value>` | Only items carrying this tag, its name matched without case. |
| `--pending-agent-review`, `--no-pending-agent-review` | `true`: only journeys waiting in the agent review queue; `false`: only those not. |

```text
API reference: https://kirora.io/docs/api/reference/listJourneys
```

## kirora journeys metrics <id>

Retrieve a journey's metrics. `GET /v1/journeys/{id}/metrics`, needs `journeys:read`.

Returns enrollments, messages and conversions for one journey over a report window, the last 30 days by default. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#retrieve-a-journeys-metrics).

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone. |
| `--to <date|date-time>` | End of the window, exclusive, in the same forms. |

```text
API reference: https://kirora.io/docs/api/reference/getJourneyMetrics
```

## kirora journeys pause <id>

Pause a journey. `POST /v1/journeys/{id}/pause`, needs `journeys:write`.

Stops new contacts entering the journey, leaving those already partway through where they are. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#pause-a-journey).

- `--idempotency-key`: reuse the same key to retry safely.

```text
API reference: https://kirora.io/docs/api/reference/pauseJourney
```

## kirora journeys simulate <id>

Simulate a journey. `POST /v1/journeys/{id}/simulate`, needs `journeys:read`.

Previews whether a contact would enter the journey and which path it would take, without sending anything. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#simulate-a-journey).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--contact-id <id>` | **Required.** The contact to simulate. |

```text
Body fields only --data can carry (* required):
  eventProperties  object
                   Properties of a trigger event to simulate, checked against the trigger's conditions. Default: {}.

Examples:
  Preview one contact without sending:
    $ kirora journeys simulate <id> -d '{"contactId":"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d"}'

API reference: https://kirora.io/docs/api/reference/simulateJourney
```

## kirora journeys step-metrics <id>

Retrieve a journey's metrics step by step. `GET /v1/journeys/{id}/step-metrics`, needs `journeys:read`.

Returns where contacts are and what each step did, by step id across every version of the journey. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#retrieve-a-journeys-metrics-step-by-step).

| Flag | |
| --- | --- |
| `--from <date|date-time>` | Count only enrollments that entered, and messages sent, from then, inclusive. |
| `--to <date|date-time>` | Count only enrollments that entered, and messages sent, before then, exclusive. |
| `--include-removed-steps`, `--no-include-removed-steps` | `true`: also the steps no longer in the journey that enrollments passed through, with `removed: true`. |

```text
API reference: https://kirora.io/docs/api/reference/getJourneyStepMetrics
```

## kirora journeys update <id>

Update a journey. `PATCH /v1/journeys/{id}`, needs `journeys:write`.

Updates a journey's definition, which may be live; the edit must leave a live journey whole. People already partway through keep their path, and the edit applies to new entries. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#update-a-journey).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--name <value>` |  |
| `--max-entries <number>`, `--no-max-entries` (clears it) | The most enrollments the journey starts over its life; `null` has no cap. |
| `--min-hours-between-sends <number>`, `--no-min-hours-between-sends` (clears it) | The least time, in hours (1–168), between two of this journey's messages to one contact. |
| `--tags <values...>` | Replaces the tags whole (`[]` removes them), matched without case. |
| `--expected-revision <number>` | The `revision` you read. When it is no longer current the update is refused with 409 `REVISION_CONFLICT`, whose details carry the current revision, `updatedAt` and who made the change. Omit it to overwrite whatever is there. |

```text
Body fields only --data can carry (* required):
  trigger         one of { type*: "event", name*, where, reentry } | { type*: "list", listId, reentry } | { type*: "segment", segmentId, on: "enter" | "exit", reentry } | { type*: "form", formId, where, reentry } | { type*: "attribute", key*, where, reentry } | { field*, recurrence*: "once" | "annual", offset, time*, leapDay: "feb28" | "mar1" | "skip", type*: "date" }
                  What starts an enrollment; replaces the trigger whole.
  exitConditions  list of one of { type*: "event", name*, where, matchTriggerProperty, includeEarlierEvents } | { type*: "conversion_goal" }
                  Events that end a contact's enrollment early.
  steps           list of one of { id*, name, type*: "wait", duration, until, businessDays, window, nextStep } | { id*, name, type*: "wait_until", event*, timeout*, onMatchStep*, onTimeoutStep* } | { id*, name, type*: "digest", gatherFor*, nextStep } | { id*, name, type*: "send", channel*: "email", content*, nextStep, onUnreachableStep, onFailureStep, topicId, transactional } | { id*, name, type*: "send", channel*: "push", content*, nextStep, onUnreachableStep, onFailureStep, topicId, transactional } | { id*, name, type*: "send", channel*: "sms", content*, nextStep, onUnreachableStep, onFailureStep, transactional } | { id*, name, type*: "branch", where*, onMatchStep*, otherwiseStep* } | { id*, name, type*: "filter", mode*: "once" | "continuous", rules*, onMatchStep*, otherwiseStep } | { id*, name, type*: "split", paths*, otherwiseStep* } | { id*, name, type*: "random_split", paths* } | { id*, name, type*: "action", action*, nextStep }
                  The steps; their order is the default path.
  messageLimits   { apply*, retryFor }
                  For the whole journey: a person over a limit skips that send and moves on.
  utm             { enabled*, source, medium, campaign, content, term }
                  Link tags for the journey's email, as on campaigns; unset follows the workspace.

Examples:
  Rename, guarding against a concurrent edit:
    $ kirora journeys update <id> -d '{"name":"Welcome series (2026)","expectedRevision":1}'

API reference: https://kirora.io/docs/api/reference/updateJourney
```
