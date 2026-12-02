# Changelog

## 0.3.0

Generated from [kiroratech/openapi@3e9f5e1](https://github.com/kiroratech/openapi/commit/3e9f5e1b16cf7af02ee8fa573b14503b13395dfa), on `@kirora/node` 0.3.0.

### Breaking

- Yes/no filters are switches, not `true`/`false` values: `--sent` or `--no-sent` in place
  of `--sent true` or `--sent false`. This applies to `messages list`'s `--sent`,
  `--delivered`, `--bounced`, `--complained`, `--opened` and `--clicked`, `contacts list
--suppressed`, `campaigns list --archived` and `--pending-agent-review`, `forms list
--archived`, `journeys list --pending-agent-review`, `journeys step-metrics
--include-removed-steps` and `events catalog list --recorded`.
- `suppressions add` and `delete` take `--emails`, `--phones` or both, so `--emails` is
  no longer required. A suppression's `channel` can be `sms`.

### Added

- The skill and `llms.txt` cover agent keys: which codes mean a person's step
  (`AGENT_KEY_REFUSED`, `SCOPE_MISSING`, `AGENT_CONFIRMATION_REQUIRED`), and not to set a
  profile for the agent. Both link to the CLI docs, Kirora's `llms.txt` and the MCP server.
- SMS: `kirora sms-senders`, `sms-sender-groups` and `sms-connections` list and get the
  workspace's SMS senders, sender groups and providers. Transactional sends take `sms` and
  can go `to` a `phone` in `--data`.
- `kirora events get <id>` returns one event, accepted or rejected.
- `kirora reports transactional-messages` lists transactional sends by template.
- `kirora conversion-goals list-metrics` reports every goal's results for a campaign or
  journey.
- New filters: `suppressions list --channel/--phone`, `events list --source-id`, `contacts
list --rfm-group`, `--record-source`, `--record-source-id`, `--email-lost-reason` and the
  `--email-lost-*` and `--push-device-lost-*` dates, `messages list` and `messages exports
create --counted-after/--counted-before`, `forms submissions list
--created-after/--created-before`.
- New fields: `campaigns breakdown --attribute/--segment-id`, `reports funnel
--breakdown-limit`, `webhooks create/update --name`, `workspaces create/update
--currency`.

## 0.2.0

Generated from [kiroratech/openapi@dd83858](https://github.com/kiroratech/openapi/commit/dd83858ec02055d3f875ceed4959adb95bf94f47), on `@kirora/node` 0.2.0.

### Breaking

- `kirora reports funnel` no longer has `--within-days`. Pass the window in `--data` as
  `"conversionWindow": { "value": 14, "unit": "days" }` (unit: `seconds`, `minutes`,
  `hours` or `days`; default 7 days).
- Event and activity segment rules take `"within": { "value": 90, "unit": "days" }` in
  place of `"withinDays": 90`, in `segments create`, `update` and `preview`.

### Added

- `kirora sending-domains request-review <id>` asks for a sending domain review again
  after a decline. A send refused with `SENDING_REVIEW_REQUIRED` is waiting for one.
- `kirora workspaces update` takes `--website`, `--mail-kind` and `--contact-opt-in`,
  the sending profile a domain review reads.
- `kirora messages list` filters by `--sent`, `--delivered`, `--bounced` and
  `--complained`.
- Journeys take `--min-hours-between-sends`.
- Every flag whose field the API lets be null has a `--no-<flag>` that clears it, such
  as `--no-min-hours-between-sends` or `--no-website`. `--help` lists them.
- Transactional emails take `cc` and `bcc` in `--data`, and inline ones `mergeTags`.

### Changed

- `--help` names the allowed values of nested fields (such as a window's `unit`), and
  shows a field's default and description where the spec gives one, including one
  written beside a `$ref`.
