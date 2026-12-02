/** Generated from the published spec by `pnpm codegen`. Do not edit. */
import type { Resource } from './commands/resources.js';

export const RESOURCES: Resource[] = [
  {
    "name": "assets",
    "description": "An asset is an image you upload for a template's image blocks, served from a public URL.",
    "operations": [
      {
        "action": "delete",
        "operationId": "deleteAsset",
        "method": "DELETE",
        "path": "/v1/assets/{id}",
        "summary": "Delete an asset",
        "details": "Removes an image from the library and frees its storage. Refused with 409 `IN_USE` while any template, block, campaign, journey or the workspace brand uses it. See [Templates](https://kirora.io/docs/api/templates#delete-an-asset).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteAsset\n"
      },
      {
        "action": "import",
        "operationId": "importAsset",
        "method": "POST",
        "path": "/v1/assets/import",
        "summary": "Copy an image into the library",
        "details": "Copies the image at a public address into the workspace library, checked as an upload is, and returns its new `url`. See [Templates](https://kirora.io/docs/api/templates#copy-an-image-into-the-library).",
        "scope": "templates:write",
        "query": [],
        "body": [
          {
            "name": "url",
            "flag": "url",
            "kind": "string",
            "placeholder": "<url>",
            "description": "A public PNG, JPEG or GIF of at most 2 MB, or a YouTube or Vimeo video page.",
            "required": true
          },
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The name the library shows, up to 200 characters; the file's name when omitted."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  Copy a logo from where it is hosted now:\n    $ kirora assets import -d '{\"url\":\"https://acme-shop.com/images/acme-logo.png\",\"name\":\"Acme logo\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/importAsset\n"
      },
      {
        "action": "list",
        "operationId": "listAssets",
        "method": "GET",
        "path": "/v1/assets",
        "summary": "List assets",
        "details": "Lists the files uploaded or copied into this workspace for email content, newest first; `query` matches part of the name or the file name. Place one in a template by its `url`. See [Templates](https://kirora.io/docs/api/templates#list-assets).",
        "scope": "templates:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the name or the file name, ignoring case."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listAssets\n"
      },
      {
        "action": "update",
        "operationId": "updateAsset",
        "method": "PATCH",
        "path": "/v1/assets/{id}",
        "summary": "Rename an asset",
        "details": "Changes the name the library shows. The file, its `filename` and its `url` stay as they are, so emails using it are unaffected. See [Templates](https://kirora.io/docs/api/templates#rename-an-asset).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The name the library shows.",
            "required": true
          }
        ],
        "help": "\nExamples:\n  Rename it in the library; its address stays:\n    $ kirora assets update <id> -d '{\"name\":\"Acme logo, dark\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateAsset\n"
      },
      {
        "action": "upload",
        "operationId": "uploadAsset",
        "method": "POST",
        "path": "/v1/assets",
        "summary": "Upload an image",
        "details": "Uploads one PNG, JPEG or GIF image to the workspace library and returns its public `url`, ready to place in a template. See [Templates](https://kirora.io/docs/api/templates#upload-an-image).",
        "scope": "templates:write",
        "query": [],
        "body": [
          {
            "name": "file",
            "flag": "file",
            "kind": "file",
            "placeholder": "<path>",
            "description": "A PNG, JPEG or GIF of at most 2097152 bytes.",
            "required": true
          },
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The name the library shows, up to 200 characters; the file's name when omitted."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/uploadAsset\n"
      },
      {
        "action": "usage",
        "operationId": "getAssetUsage",
        "method": "GET",
        "path": "/v1/assets/{id}/usage",
        "summary": "Retrieve an asset's usage",
        "details": "Lists where an asset is used across templates, shared blocks, campaigns, journeys and the workspace brand. Deleting the asset is refused while any use is listed. See [Templates](https://kirora.io/docs/api/templates#retrieve-an-assets-usage).",
        "scope": "templates:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getAssetUsage\n"
      }
    ]
  },
  {
    "name": "attributes",
    "description": "Attributes are the custom fields your contacts carry, such as `plan` or `orders`, discovered from the values you send.",
    "operations": [
      {
        "action": "describe",
        "operationId": "describeAttribute",
        "method": "PUT",
        "path": "/v1/attributes/{key}",
        "summary": "Describe an attribute key",
        "details": "Sets what an attribute key means, in the workspace's words, or removes it with `null`. See [Contacts](https://kirora.io/docs/api/contacts#describe-an-attribute-key).",
        "scope": "attributes:write",
        "pathParams": [
          {
            "name": "key",
            "label": "key"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "description",
            "flag": "description",
            "kind": "string",
            "placeholder": "<value>",
            "description": "What the key means, at most 255 characters: shown in the attribute list on the Data page, and read by Kiro. `null` removes it.",
            "required": true,
            "nullable": true
          }
        ],
        "help": "\nExamples:\n  Say what an attribute key means:\n    $ kirora attributes describe <key> -d '{\"description\":\"The billing plan the contact pays for.\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/describeAttribute\n"
      },
      {
        "action": "list",
        "operationId": "listAttributes",
        "method": "GET",
        "path": "/v1/attributes",
        "summary": "List contact attribute keys",
        "details": "Lists every attribute key your contacts carry, with its inferred type and how many contacts have it. See [Contacts](https://kirora.io/docs/api/contacts#list-contact-attribute-keys).",
        "scope": "attributes:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only keys containing this, ignoring case."
          },
          {
            "name": "type",
            "flag": "type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "string",
              "number",
              "boolean",
              "date",
              "list",
              "mixed"
            ],
            "description": "Only keys of this type."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listAttributes\n"
      },
      {
        "action": "values",
        "operationId": "listAttributeValues",
        "method": "GET",
        "path": "/v1/attributes/{key}/values",
        "summary": "List the values of an attribute",
        "details": "Lists the 100 most common values contacts hold for one attribute key, with how many hold each. See [Contacts](https://kirora.io/docs/api/contacts#list-the-values-of-an-attribute).",
        "scope": "attributes:read",
        "pathParams": [
          {
            "name": "key",
            "label": "key"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listAttributeValues\n"
      }
    ]
  },
  {
    "name": "brand-kit",
    "description": "Retrieve the workspace brand kit",
    "operations": [
      {
        "action": "get",
        "operationId": "getBrandKit",
        "method": "GET",
        "path": "/v1/brand-kit",
        "summary": "Retrieve the workspace brand kit",
        "details": "Returns the workspace brand kit: the theme, logo, links, header and footer that emails fall back on. See [Templates](https://kirora.io/docs/api/templates#retrieve-the-workspace-brand-kit).",
        "scope": "templates:read",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getBrandKit\n"
      }
    ]
  },
  {
    "name": "campaigns",
    "description": "A campaign is one marketing send to an audience, a list or a segment, at once or at a scheduled time.",
    "operations": [
      {
        "action": "archive",
        "operationId": "archiveCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/archive",
        "summary": "Archive a campaign",
        "details": "Hides the campaign from the list (`GET /v1/campaigns` leaves archived campaigns out unless `archived=true`). Nothing else changes: statistics and messages stay. A scheduled or sending campaign is refused with 409. See [Campaigns](https://kirora.io/docs/api/campaigns#archive-a-campaign).",
        "scope": "campaigns:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/archiveCampaign\n"
      },
      {
        "action": "breakdown",
        "operationId": "getCampaignBreakdown",
        "method": "GET",
        "path": "/v1/campaigns/{id}/breakdown",
        "summary": "Retrieve a campaign's email results by domain, device or country",
        "details": "Splits a campaign's email results into rows by the recipient's email domain, device or country. See [Campaigns](https://kirora.io/docs/api/campaigns#retrieve-a-campaigns-email-results-by-domain-device-or-country).",
        "scope": "campaigns:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "groupBy",
            "flag": "group-by",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "domain",
              "device",
              "client",
              "os",
              "country",
              "attribute",
              "segment"
            ],
            "description": "What the results are split by: domain, device, email client, operating system, country, attribute or segment.",
            "required": true,
            "alias": "groupBy"
          },
          {
            "name": "attribute",
            "flag": "attribute",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The attribute to split by; required with `groupBy=attribute`."
          },
          {
            "name": "segmentId",
            "flag": "segment-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The segment to split by; required with `groupBy=segment`.",
            "alias": "segmentId"
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getCampaignBreakdown\n"
      },
      {
        "action": "cancel",
        "operationId": "cancelCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/cancel",
        "summary": "Cancel a campaign that is still sending",
        "details": "Stops a campaign that is still sending and skips the messages not yet handed to a worker. See [Campaigns](https://kirora.io/docs/api/campaigns#cancel-a-campaign-that-is-still-sending).",
        "scope": "campaigns:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/cancelCampaign\n"
      },
      {
        "action": "choose-ab-test-winner",
        "operationId": "chooseAbTestWinner",
        "method": "POST",
        "path": "/v1/campaigns/{id}/ab-test/winner",
        "summary": "Choose an A/B test's winner",
        "details": "Picks the winning version of a campaign in `testing` and sends it to the rest of the audience at once. See [Campaigns](https://kirora.io/docs/api/campaigns#choose-an-ab-tests-winner).",
        "scope": "campaigns:send",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "version",
            "flag": "ab-version",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The version the rest of the audience gets.",
            "required": true
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  Send version 2 to the rest of the audience:\n    $ kirora campaigns choose-ab-test-winner <id> -d '{\"version\":2}'\n\nAPI reference: https://kirora.io/docs/api/reference/chooseAbTestWinner\n"
      },
      {
        "action": "create",
        "operationId": "createCampaign",
        "method": "POST",
        "path": "/v1/campaigns",
        "summary": "Create a campaign",
        "details": "Creates a campaign in `draft` for email, push, SMS or several; only `name` is required. Creating does not send. See [Campaigns](https://kirora.io/docs/api/campaigns#create-a-campaign).",
        "scope": "campaigns:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "required": true
          },
          {
            "name": "channels",
            "flag": "channels",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "The channels to send on; each needs its own content. Defaults to `email`."
          },
          {
            "name": "allContacts",
            "flag": "all-contacts",
            "kind": "boolean",
            "description": "Send to all contacts: everyone its channels reach, with consent and suppressions applied as on any send. Choose at most one audience.",
            "alias": "allContacts"
          },
          {
            "name": "listIds",
            "flag": "list-ids",
            "kind": "list",
            "placeholder": "<ids...>",
            "description": "Send to these lists, up to 20: a member of any of them receives it once. Choose at most one audience.",
            "alias": "listIds"
          },
          {
            "name": "segmentId",
            "flag": "segment-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Send to this segment. Choose at most one audience.",
            "alias": "segmentId"
          },
          {
            "name": "topicId",
            "flag": "topic-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Send only to contacts the topic reaches. Omit to reach everyone with consent.",
            "nullable": true,
            "alias": "topicId"
          },
          {
            "name": "tags",
            "flag": "tags",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Tag names, up to 20, matched without case; a tag the workspace lacks is created. On update, replaces the tags whole: `[]` removes them all."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  audienceRules  one of { all* } | { any* }\n                 Send to contacts matching these rules.\n  exclusions     { listIds, segmentIds }\n                 Leave out the members of these lists and segments (\"don't send to\").\n  messageLimits  { apply*, retryFor }\n  utm            { enabled*, source, medium, campaign, content, term }\n                 UTM parameters added to the links in the email.\n  content        { email, push, sms }\n                 The content for each selected channel. Default: {}.\n  abTest         { versions*, testPercent*, winnerBy: \"clicks\" | \"opens\" | \"conversions\", conversionGoalId, decideAfter* }\n                 Test 2 to 4 versions of the email or push on part of the audience, then send the winner to the rest.\n  delivery       { rateLimit*, expiresAfter* }\n                 How fast it goes out, and until when.\n\nExamples:\n  An email draft for a list:\n    $ kirora campaigns create -d '{\"name\":\"October newsletter\",\"channels\":[\"email\"],\"listIds\":[\"0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e\"],\"messageLimits\":{\"apply\":true,\"retryFor\":{\"value\":24,\"unit\":\"hours\"}},\"content\":{\"email\":{\"subject\":\"New this month at Acme Shop\",\"previewText\":\"Autumn arrivals are in\",\"from\":\"Acme Shop <hello@mail.acme-shop.com>\",\"replyTo\":\"support@acme-shop.com\",\"templateSnapshot\":{\"schemaVersion\":1,\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Autumn arrivals\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, the new range is in.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Shop now\",\"href\":\"https://acme-shop.com\"}],\"theme\":{}}}},\"tags\":[\"Newsletter\"]}'\n  A flash sale at 5,000 people an hour, so the shop is not swamped, ending after 48 hours:\n    $ kirora campaigns create -d '{\"name\":\"Flash sale\",\"channels\":[\"email\"],\"allContacts\":true,\"content\":{\"email\":{\"subject\":\"New this month at Acme Shop\",\"previewText\":\"Autumn arrivals are in\",\"from\":\"Acme Shop <hello@mail.acme-shop.com>\",\"replyTo\":\"support@acme-shop.com\",\"templateSnapshot\":{\"schemaVersion\":1,\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Autumn arrivals\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, the new range is in.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Shop now\",\"href\":\"https://acme-shop.com\"}],\"theme\":{}}}},\"delivery\":{\"rateLimit\":{\"recipients\":5000,\"per\":\"hour\"},\"expiresAfter\":{\"value\":48,\"unit\":\"hours\"}}}'\n  A subject-line A/B test: 20% split between two subjects, the winner by clicks after 4 hours:\n    $ kirora campaigns create -d '{\"name\":\"October newsletter\",\"channels\":[\"email\"],\"listIds\":[\"0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e\"],\"messageLimits\":{\"apply\":true,\"retryFor\":{\"value\":24,\"unit\":\"hours\"}},\"content\":{\"email\":{\"subject\":\"New this month at Acme Shop\",\"previewText\":\"Autumn arrivals are in\",\"from\":\"Acme Shop <hello@mail.acme-shop.com>\",\"replyTo\":\"support@acme-shop.com\",\"templateSnapshot\":{\"schemaVersion\":1,\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Autumn arrivals\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, the new range is in.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Shop now\",\"href\":\"https://acme-shop.com\"}],\"theme\":{}}}},\"tags\":[\"Newsletter\"],\"abTest\":{\"versions\":[{\"email\":{\"subject\":\"Five autumn recipes, one pan each\"}}],\"testPercent\":20,\"winnerBy\":\"clicks\",\"decideAfter\":{\"value\":4,\"unit\":\"hours\"}}}'\n\nAPI reference: https://kirora.io/docs/api/reference/createCampaign\n"
      },
      {
        "action": "delete",
        "operationId": "deleteCampaign",
        "method": "DELETE",
        "path": "/v1/campaigns/{id}",
        "summary": "Delete a draft campaign",
        "details": "Deletes a draft. A campaign that was scheduled or sent keeps its history and is refused with 409 `CONFLICT`: archive it instead. See [Campaigns](https://kirora.io/docs/api/campaigns#delete-a-draft-campaign).",
        "scope": "campaigns:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteCampaign\n"
      },
      {
        "action": "duplicate",
        "operationId": "duplicateCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/duplicate",
        "summary": "Duplicate a campaign",
        "details": "Copies a campaign, with its content, audience and delivery settings, into a new `draft`. See [Campaigns](https://kirora.io/docs/api/campaigns#duplicate-a-campaign).",
        "scope": "campaigns:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The copy's name; defaults to \"Copy of\" and the original's."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  A draft copy, named for its send:\n    $ kirora campaigns duplicate <id> -d '{\"name\":\"October newsletter: second send\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/duplicateCampaign\n"
      },
      {
        "action": "eligibility",
        "operationId": "getCampaignEligibility",
        "method": "GET",
        "path": "/v1/campaigns/{id}/eligibility",
        "summary": "Retrieve a campaign's eligibility",
        "details": "Reports everything that would stop a campaign sending, without attempting a send. `canSend` is true when nothing does. See [Campaigns](https://kirora.io/docs/api/campaigns#retrieve-a-campaigns-eligibility).",
        "scope": "campaigns:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getCampaignEligibility\n"
      },
      {
        "action": "get",
        "operationId": "getCampaign",
        "method": "GET",
        "path": "/v1/campaigns/{id}",
        "summary": "Retrieve a campaign",
        "details": "Returns one campaign including its full content snapshot and audience selection. See [Campaigns](https://kirora.io/docs/api/campaigns#retrieve-a-campaign).",
        "scope": "campaigns:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getCampaign\n"
      },
      {
        "action": "links",
        "operationId": "listCampaignLinks",
        "method": "GET",
        "path": "/v1/campaigns/{id}/links",
        "summary": "List a campaign's links and their clicks",
        "details": "Lists every link in the campaign email, never-clicked ones included, with its clicks, most clicked first. See [Campaigns](https://kirora.io/docs/api/campaigns#list-a-campaigns-links-and-their-clicks).",
        "scope": "campaigns:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listCampaignLinks\n"
      },
      {
        "action": "list",
        "operationId": "listCampaigns",
        "method": "GET",
        "path": "/v1/campaigns",
        "summary": "List campaigns",
        "details": "Lists the campaigns in this workspace, newest first. See [Campaigns](https://kirora.io/docs/api/campaigns#list-campaigns).",
        "scope": "campaigns:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the campaign's name, ignoring case."
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "draft",
              "scheduled",
              "sending",
              "testing",
              "sent",
              "cancelled"
            ],
            "description": "Only campaigns in this status."
          },
          {
            "name": "archived",
            "flag": "archived",
            "kind": "boolean",
            "description": "`true` lists archived campaigns only; unset or `false` leaves them out."
          },
          {
            "name": "tag",
            "flag": "tag",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only items carrying this tag, its name matched without case."
          },
          {
            "name": "pendingAgentReview",
            "flag": "pending-agent-review",
            "kind": "boolean",
            "description": "`true`: only campaigns waiting in the agent review queue; `false`: only those not.",
            "alias": "pendingAgentReview"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listCampaigns\n"
      },
      {
        "action": "metrics",
        "operationId": "getCampaignMetrics",
        "method": "GET",
        "path": "/v1/campaigns/{id}/metrics",
        "summary": "Retrieve a campaign's metrics",
        "details": "Returns how a campaign did over its whole life: recipients, conversions, credited revenue and message counters per channel. See [Campaigns](https://kirora.io/docs/api/campaigns#retrieve-a-campaigns-metrics).",
        "scope": "campaigns:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getCampaignMetrics\n"
      },
      {
        "action": "preview",
        "operationId": "previewCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/preview",
        "summary": "Preview campaign content",
        "details": "Renders a campaign's email to HTML and plain text for one contact, without sending anything. See [Campaigns](https://kirora.io/docs/api/campaigns#preview-campaign-content).",
        "scope": "campaigns:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "contactId",
            "flag": "contact-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The contact whose values fill the merge tags.",
            "required": true,
            "alias": "contactId"
          },
          {
            "name": "version",
            "flag": "ab-version",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The A/B version to preview; 1 is the campaign's own content."
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  data  object\n        Values for `{{ data.<key> }}`, as a trigger would pass them; a triggered campaign previews with what one recipient would get.\n\nExamples:\n  The email as one contact would see it:\n    $ kirora campaigns preview <id> -d '{\"contactId\":\"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/previewCampaign\n"
      },
      {
        "action": "schedule",
        "operationId": "scheduleCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/schedule",
        "summary": "Schedule a campaign",
        "details": "Sets when a draft campaign sends, at one fixed time or at each contact's local time, and moves it to `scheduled`. See [Campaigns](https://kirora.io/docs/api/campaigns#schedule-a-campaign).",
        "scope": "campaigns:send",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nThe body (--data) is one of:\n  { type*: \"fixed\", sendAt* }\n  { type*: \"local_time\", localDateTime*, timezoneIfUnknown, ifTimeHasPassed: \"send_now\" | \"skip\" | \"next_day\" }\n\nExamples:\n  Everyone receives it at the same moment, 08:00 UTC:\n    $ kirora campaigns schedule <id> -d '{\"type\":\"fixed\",\"sendAt\":\"2026-11-03T08:00:00.000Z\"}'\n  Each person receives it at 08:00 in their own timezone (Europe/London where none is known):\n    $ kirora campaigns schedule <id> -d '{\"type\":\"local_time\",\"localDateTime\":\"2026-11-03T08:00\",\"timezoneIfUnknown\":\"Europe/London\",\"ifTimeHasPassed\":\"skip\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/scheduleCampaign\n"
      },
      {
        "action": "send",
        "operationId": "sendCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/send",
        "summary": "Send a campaign",
        "details": "Queues a campaign for immediate delivery. A campaign is sent at most once, so a retry never sends twice. See [Campaigns](https://kirora.io/docs/api/campaigns#send-a-campaign).",
        "scope": "campaigns:send",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/sendCampaign\n"
      },
      {
        "action": "series",
        "operationId": "getCampaignSeries",
        "method": "GET",
        "path": "/v1/campaigns/{id}/series",
        "summary": "Retrieve a campaign's metrics over time",
        "details": "Returns how a campaign's metrics built up over time, for each hour or day, with each channel counted apart. See [Campaigns](https://kirora.io/docs/api/campaigns#retrieve-a-campaigns-metrics-over-time).",
        "scope": "campaigns:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "interval",
            "flag": "interval",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "hour",
              "day"
            ],
            "description": "The bucket size.",
            "required": true
          },
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Inclusive: start the series at the bucket holding this time instead of the first send."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Exclusive: end the series with the bucket holding the moment before this time instead of now, in the same forms."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getCampaignSeries\n"
      },
      {
        "action": "trigger",
        "operationId": "triggerCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/trigger",
        "summary": "Trigger a campaign",
        "details": "Sends a draft now, once, to the contacts you list in `recipients`, each optionally with its own `data`. Needs an `Idempotency-Key` header. See [Campaigns](https://kirora.io/docs/api/campaigns#trigger-a-campaign).",
        "scope": "campaigns:send",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [],
        "idempotencyKey": "required",
        "help": "\nBody fields only --data can carry (* required):\n  data         object\n               Values every recipient shares.\n  recipients*  list of one of { contactId*, data } | { externalId*, data } | { email*, data }\n               The people to send to, each named by one identifier.\n\nExamples:\n  Each person with their own item:\n    $ kirora campaigns trigger <id> -d '{\"data\":{\"store\":\"Juniper Kitchen\"},\"recipients\":[{\"externalId\":\"customer-4821\",\"data\":{\"item\":\"Cast iron skillet\",\"price\":\"$39.00\"}},{\"email\":\"olivia@example.com\",\"data\":{\"item\":\"Chef knife\",\"price\":\"$54.00\"}},{\"externalId\":\"customer-9999\",\"data\":{\"item\":\"Dutch oven\",\"price\":\"$89.00\"}}]}' --idempotency-key <key>\n\nAPI reference: https://kirora.io/docs/api/reference/triggerCampaign\n"
      },
      {
        "action": "unarchive",
        "operationId": "unarchiveCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/unarchive",
        "summary": "Unarchive a campaign",
        "details": "Returns an archived campaign to the list. See [Campaigns](https://kirora.io/docs/api/campaigns#unarchive-a-campaign).",
        "scope": "campaigns:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/unarchiveCampaign\n"
      },
      {
        "action": "unschedule",
        "operationId": "unscheduleCampaign",
        "method": "POST",
        "path": "/v1/campaigns/{id}/unschedule",
        "summary": "Unschedule a campaign",
        "details": "Returns a scheduled campaign to `draft`, so nothing goes out at its scheduled time. See [Campaigns](https://kirora.io/docs/api/campaigns#unschedule-a-campaign).",
        "scope": "campaigns:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/unscheduleCampaign\n"
      },
      {
        "action": "update",
        "operationId": "updateCampaign",
        "method": "PATCH",
        "path": "/v1/campaigns/{id}",
        "summary": "Update a campaign",
        "details": "Updates a campaign that is still a `draft`; a field you leave out is kept. See [Campaigns](https://kirora.io/docs/api/campaigns#update-a-campaign).",
        "scope": "campaigns:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>"
          },
          {
            "name": "allContacts",
            "flag": "all-contacts",
            "kind": "boolean",
            "description": "Send to all contacts.",
            "alias": "allContacts"
          },
          {
            "name": "listIds",
            "flag": "list-ids",
            "kind": "list",
            "placeholder": "<ids...>",
            "description": "Send to these lists, up to 20; replaces the audience whole.",
            "nullable": true,
            "alias": "listIds"
          },
          {
            "name": "segmentId",
            "flag": "segment-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Send to this segment; replaces the audience whole.",
            "nullable": true,
            "alias": "segmentId"
          },
          {
            "name": "topicId",
            "flag": "topic-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The topic to send under; `null` reaches everyone with consent.",
            "nullable": true,
            "alias": "topicId"
          },
          {
            "name": "channels",
            "flag": "channels",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "The channels to send on. Send `content` with it so each has its content."
          },
          {
            "name": "tags",
            "flag": "tags",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Replaces the tags whole (`[]` removes them), matched without case."
          },
          {
            "name": "expectedRevision",
            "flag": "expected-revision",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The `revision` you read. When it is no longer current the update is refused with 409 `REVISION_CONFLICT`, whose details carry the current revision, `updatedAt` and who made the change. Omit it to overwrite whatever is there.",
            "alias": "expectedRevision"
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  audienceRules  one of { all* } | { any* }\n                 Send to contacts matching these rules; replaces the audience whole.\n  exclusions     { listIds, segmentIds }\n                 Lists and segments to leave out of its audience, beside all contacts, lists or a segment; `null` removes them.\n  messageLimits  { apply*, retryFor }\n  utm            { enabled*, source, medium, campaign, content, term }\n                 UTM parameters added to links; `null` removes them.\n  content        { email, push, sms }\n                 The content for each selected channel.\n  abTest         { versions*, testPercent*, winnerBy: \"clicks\" | \"opens\" | \"conversions\", conversionGoalId, decideAfter* }\n                 Replaces the A/B test whole; `null` removes it.\n  delivery       { rateLimit*, expiresAfter* }\n                 Replaces throttling and expiry whole; `null` removes them.\n\nExamples:\n  Change the subject, guarding against a concurrent edit:\n    $ kirora campaigns update <id> -d '{\"content\":{\"email\":{\"subject\":\"Autumn arrivals at Acme Shop\",\"previewText\":\"Autumn arrivals are in\",\"from\":\"Acme Shop <hello@mail.acme-shop.com>\",\"replyTo\":\"support@acme-shop.com\",\"templateSnapshot\":{\"schemaVersion\":1,\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Autumn arrivals\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, the new range is in.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Shop now\",\"href\":\"https://acme-shop.com\"}],\"theme\":{}}}},\"expectedRevision\":1}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateCampaign\n"
      }
    ]
  },
  {
    "name": "contacts",
    "description": "A contact is one person you can message, with their profile, custom attributes, consent on each channel and topic choices.",
    "operations": [
      {
        "action": "consent-changes",
        "operationId": "listContactConsentChanges",
        "method": "GET",
        "path": "/v1/contacts/{id}/consent-changes",
        "summary": "List a contact's consent changes",
        "details": "Lists every grant and withdrawal of consent for this contact, newest first, with where each came from and who made it. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-consent-changes).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listContactConsentChanges\n"
      },
      {
        "action": "delete",
        "operationId": "deleteContact",
        "method": "DELETE",
        "path": "/v1/contacts/{id}",
        "summary": "Delete a contact",
        "details": "Deletes one contact and its data, for a right-to-erasure request. It cannot be undone. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-contact).",
        "scope": "contacts:delete",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteContact\n"
      },
      {
        "action": "delete-many",
        "operationId": "deleteContacts",
        "method": "POST",
        "path": "/v1/contacts/delete",
        "summary": "Delete contacts",
        "details": "Deletes up to 100 contacts, each named by `contactId`, `externalId` or `email`, and reports an outcome per contact. See [Contacts](https://kirora.io/docs/api/contacts#delete-contacts).",
        "scope": "contacts:delete",
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "destructive": true,
        "help": "\nBody fields only --data can carry (* required):\n  contacts*  list of one of { contactId* } | { externalId* } | { email* }\n\nExamples:\n  Delete two contacts:\n    $ kirora contacts delete-many -d '{\"contacts\":[{\"email\":\"olivia@example.com\"},{\"externalId\":\"customer-0000\"}]}'\n\nAPI reference: https://kirora.io/docs/api/reference/deleteContacts\n"
      },
      {
        "action": "events",
        "operationId": "listContactEvents",
        "method": "GET",
        "path": "/v1/contacts/{id}/events",
        "summary": "List a contact's events",
        "details": "Lists the events tracked against this contact, newest first, by when they happened: accepted events only, in the same shape as the event log. Events past the retention period are gone and not listed. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-events).",
        "scope": "events:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only events of this name."
          },
          {
            "name": "occurredAfter",
            "flag": "occurred-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only events that happened at or after this time (inclusive).",
            "alias": "occurredAfter"
          },
          {
            "name": "occurredBefore",
            "flag": "occurred-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only events that happened before this time (exclusive).",
            "alias": "occurredBefore"
          },
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listContactEvents\n"
      },
      {
        "action": "export",
        "operationId": "getContactExport",
        "method": "GET",
        "path": "/v1/contacts/{id}/export",
        "summary": "Export a contact's data",
        "details": "Returns everything held about one contact, for answering a right-of-access request. Each export is recorded in the audit log. See [Contacts](https://kirora.io/docs/api/contacts#export-a-contacts-data).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getContactExport\n"
      },
      {
        "action": "get",
        "operationId": "getContact",
        "method": "GET",
        "path": "/v1/contacts/{id}",
        "summary": "Retrieve a contact",
        "details": "Returns one contact, including its current email suppression state. See [Contacts](https://kirora.io/docs/api/contacts#retrieve-a-contact).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getContact\n"
      },
      {
        "action": "identify",
        "operationId": "identifyContact",
        "method": "POST",
        "path": "/v1/contacts/identify",
        "summary": "Create or update a contact",
        "details": "Creates or updates a contact, matched by `externalId`, then `email`, then `phone`, and creates it if none matches. This is the endpoint to use for ingestion. See [Contacts](https://kirora.io/docs/api/contacts#create-or-update-a-contact).",
        "scope": "contacts:write",
        "query": [],
        "body": [
          {
            "name": "externalId",
            "flag": "external-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Your own id for the contact, up to 255 characters. Identify matches on it first.",
            "nullable": true,
            "alias": "externalId"
          },
          {
            "name": "email",
            "flag": "email",
            "kind": "string",
            "placeholder": "<email>",
            "nullable": true
          },
          {
            "name": "firstName",
            "flag": "first-name",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true,
            "alias": "firstName"
          },
          {
            "name": "lastName",
            "flag": "last-name",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true,
            "alias": "lastName"
          },
          {
            "name": "phone",
            "flag": "phone",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Phone number; normalised to E.164 (a leading `+` and country code).",
            "nullable": true
          },
          {
            "name": "timezone",
            "flag": "timezone",
            "kind": "string",
            "placeholder": "<value>",
            "description": "IANA timezone, e.g. `Europe/London`; used for send-time scheduling.",
            "nullable": true
          },
          {
            "name": "country",
            "flag": "country",
            "kind": "string",
            "placeholder": "<value>",
            "description": "ISO 3166-1 alpha-2 code. Omitted, it is inferred from the phone, else the timezone.",
            "nullable": true
          },
          {
            "name": "locale",
            "flag": "locale",
            "kind": "string",
            "placeholder": "<value>",
            "description": "BCP 47 tag (`fr`, `fr-CA`), stored canonical: the language the contact reads, and how merge tags format numbers, dates and money for them.",
            "nullable": true
          },
          {
            "name": "lists",
            "flag": "lists",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Names of lists to add the contact to, matched without case; a list the workspace lacks is created."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  dates       object\n              Named calendar dates, merged key by key; `null` removes one.\n  attributes  object\n              Custom attributes, merged key by key; `null` removes one.\n  consent     { email, push, sms, statement }\n              Consent on each channel, and how the contact agreed.\n  topics      object\n              Topic choices keyed by topic id, set as `PUT /v1/contacts/{id}/topics/{topicId}` sets them.\n\nExamples:\n  By your own id, with consent:\n    $ kirora contacts identify -d '{\"externalId\":\"customer-4821\",\"email\":\"olivia@example.com\",\"firstName\":\"Olivia\",\"lastName\":\"Bennett\",\"phone\":\"+447700900123\",\"timezone\":\"Europe/London\",\"dates\":{\"birthday\":\"1992-03-14\"},\"attributes\":{\"plan\":\"pro\",\"favourite_spice\":\"smoked paprika\",\"orders\":3},\"consent\":{\"email\":true,\"statement\":{\"basis\":\"opted_in\",\"evidence\":\"Checkout opt-in on shop.example.com\"}}}'\n  With topic choices:\n    $ kirora contacts identify -d '{\"externalId\":\"customer-4821\",\"topics\":{\"0192f3b0-6a1b-7c2d-8e3f-4a5b6c7d8e9f\":{\"channels\":{\"email\":true,\"push\":false}}}}'\n  By email address only:\n    $ kirora contacts identify -d '{\"email\":\"olivia@example.com\",\"attributes\":{\"orders\":3}}'\n\nAPI reference: https://kirora.io/docs/api/reference/identifyContact\n"
      },
      {
        "action": "identify-batch",
        "operationId": "identifyContactsBatch",
        "method": "POST",
        "path": "/v1/contacts/batch",
        "summary": "Identify contacts in a batch",
        "details": "Creates or updates up to 100 contacts in one request, each written as `POST /v1/contacts/identify` would. One failed contact does not stop the rest. See [Contacts](https://kirora.io/docs/api/contacts#identify-contacts-in-a-batch).",
        "scope": "contacts:write",
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  contacts*  list of one of { externalId* } | { email* } | { phone* }\n\nExamples:\n  One contact updated, two refused, each in its own result:\n    $ kirora contacts identify-batch -d '{\"contacts\":[{\"externalId\":\"customer-4821\",\"email\":\"olivia@example.com\",\"firstName\":\"Olivia\",\"topics\":{\"0192f3b0-6a1b-7c2d-8e3f-4a5b6c7d8e9f\":{\"subscribed\":true}}},{\"externalId\":\"customer-9999\",\"email\":\"olivia@example.com\"},{\"externalId\":\"customer-5310\",\"email\":\"mateo@example.com\",\"consent\":{\"email\":true}}]}'\n\nAPI reference: https://kirora.io/docs/api/reference/identifyContactsBatch\n"
      },
      {
        "action": "installations delete",
        "operationId": "deletePushInstallation",
        "method": "DELETE",
        "path": "/v1/contacts/{id}/installations/{externalInstallationId}",
        "summary": "Delete a push installation",
        "details": "Stops push to one device of a contact, as the SDK does on sign-out; the record is kept, marked `active: false`. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-push-installation).",
        "scope": "contacts:write",
        "pathParams": [
          {
            "name": "id",
            "label": "contact-id"
          },
          {
            "name": "externalInstallationId",
            "label": "external-installation-id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deletePushInstallation\n"
      },
      {
        "action": "installations list",
        "operationId": "listPushInstallations",
        "method": "GET",
        "path": "/v1/contacts/{id}/installations",
        "summary": "List a contact's push installations",
        "details": "Lists the devices and browsers registered against a contact, newest first, including inactive ones (`active: false` after a sign-out, a refused permission, or a provider reporting the device gone). The device token or browser subscription is never returned. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-push-installations).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listPushInstallations\n"
      },
      {
        "action": "installations register",
        "operationId": "registerPushInstallation",
        "method": "POST",
        "path": "/v1/contacts/{id}/installations",
        "summary": "Register a push installation",
        "details": "Registers a device or browser subscription against a contact so push can reach it. Registering the same token again updates the existing installation. See [Contacts](https://kirora.io/docs/api/contacts#register-a-push-installation).",
        "scope": "contacts:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nThe body (--data) is one of:\n  { pushAppId*, externalInstallationId*, appVersion, osVersion, locale, timezone, permission*: \"granted\" | \"denied\", targetKind*: \"apns_token\" | \"fcm_token\" | \"firebase_installation_id\", target* }\n  { pushAppId*, externalInstallationId*, appVersion, osVersion, locale, timezone, permission*: \"granted\" | \"denied\", targetKind*: \"web_push_subscription\", subscription* }\n  { pushAppId*, externalInstallationId*, appVersion, osVersion, locale, timezone, permission*: \"denied\", lastSeenAt* }\n\nExamples:\n  An iPhone with its APNs token:\n    $ kirora contacts installations register <id> -d '{\"pushAppId\":\"0192f3d0-4b5c-7d6e-8f70-1a2b3c4d5e6f\",\"externalInstallationId\":\"device-olivia-iphone\",\"permission\":\"granted\",\"targetKind\":\"apns_token\",\"target\":\"740f4707bebcf74f9b7c25d48e3358945f6aa01da5ddb387462c7eaf61bb78ad\",\"appVersion\":\"2.4.0\",\"osVersion\":\"17.4.1\",\"locale\":\"en-NG\",\"timezone\":\"Europe/London\"}'\n  A browser web push subscription:\n    $ kirora contacts installations register <id> -d '{\"pushAppId\":\"0192f3d0-4b5c-7d6e-8f70-1a2b3c4d5e6f\",\"externalInstallationId\":\"browser-olivia-chrome\",\"permission\":\"granted\",\"targetKind\":\"web_push_subscription\",\"subscription\":{\"endpoint\":\"https://fcm.googleapis.com/fcm/send/dXNlci1zdWJzY3JpcHRpb24\",\"expirationTime\":null,\"keys\":{\"p256dh\":\"BAcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc\",\"auth\":\"CQkJCQkJCQkJCQkJCQkJCQ\"}}}'\n\nAPI reference: https://kirora.io/docs/api/reference/registerPushInstallation\n"
      },
      {
        "action": "journeys",
        "operationId": "listContactJourneys",
        "method": "GET",
        "path": "/v1/contacts/{id}/journeys",
        "summary": "List a contact's journey enrollments",
        "details": "Lists every journey enrollment of this contact, newest first. Pass `status=active` for the journeys they are in now. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-journey-enrollments).",
        "scope": "journeys:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "active",
              "completed",
              "exited"
            ],
            "description": "Only enrollments in this status: `active` for the journeys they are in now."
          },
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listContactJourneys\n"
      },
      {
        "action": "list",
        "operationId": "listContacts",
        "method": "GET",
        "path": "/v1/contacts",
        "summary": "List contacts",
        "details": "Lists the contacts in this workspace, newest first, with filters to narrow them. See [Contacts](https://kirora.io/docs/api/contacts#list-contacts).",
        "scope": "contacts:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Searches any part of the email address or name, ignoring case and accents in any script."
          },
          {
            "name": "consent",
            "flag": "consent",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Comma-separated channels, e.g. `email,push`: consent granted on each."
          },
          {
            "name": "suppressed",
            "flag": "suppressed",
            "kind": "boolean",
            "description": "Whether email to the contact, or to its address, is suppressed."
          },
          {
            "name": "listId",
            "flag": "list-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only members of this list.",
            "alias": "listId"
          },
          {
            "name": "segmentId",
            "flag": "segment-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only the segment's members as stored at its last background sweep.",
            "alias": "segmentId"
          },
          {
            "name": "rfmGroup",
            "flag": "rfm-group",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "champions",
              "loyal",
              "cant_lose_them",
              "potential_loyalists",
              "new_customers",
              "need_attention",
              "about_to_sleep",
              "at_risk",
              "hibernating",
              "lost"
            ],
            "description": "Only customers the last scoring placed in this RFM group.",
            "alias": "rfmGroup"
          },
          {
            "name": "emailLostAfter",
            "flag": "email-lost-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only contacts email lost at or after this time (inclusive): they withdrew email consent or were blocked, as audience growth's `lostContacts` counts them.",
            "alias": "emailLostAfter"
          },
          {
            "name": "emailLostBefore",
            "flag": "email-lost-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only contacts email lost before this time (exclusive).",
            "alias": "emailLostBefore"
          },
          {
            "name": "pushDeviceLostAfter",
            "flag": "push-device-lost-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only contacts with a push device lost at or after this time (inclusive).",
            "alias": "pushDeviceLostAfter"
          },
          {
            "name": "pushDeviceLostBefore",
            "flag": "push-device-lost-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only contacts with a push device lost before this time (exclusive).",
            "alias": "pushDeviceLostBefore"
          },
          {
            "name": "emailLostReason",
            "flag": "email-lost-reason",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "unsubscribed",
              "bounced",
              "complained",
              "blocked"
            ],
            "description": "Only contacts lost for this reason, as audience growth's `lost` splits them; with the two bounds, those lost for it in that time.",
            "alias": "emailLostReason"
          },
          {
            "name": "createdAfter",
            "flag": "created-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only contacts created at or after this time (inclusive).",
            "alias": "createdAfter"
          },
          {
            "name": "createdBefore",
            "flag": "created-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only contacts created before this time (exclusive).",
            "alias": "createdBefore"
          },
          {
            "name": "recordSource",
            "flag": "record-source",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "dashboard",
              "api",
              "sdk",
              "import",
              "form",
              "integration",
              "transactional",
              "unknown"
            ],
            "description": "Only contacts first added this way (`recordSource.kind`).",
            "alias": "recordSource"
          },
          {
            "name": "recordSourceId",
            "flag": "record-source-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "With `recordSource`, only contacts added by this source (`recordSource.id`).",
            "alias": "recordSourceId"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listContacts\n"
      },
      {
        "action": "lists",
        "operationId": "listContactLists",
        "method": "GET",
        "path": "/v1/contacts/{id}/lists",
        "summary": "List a contact's lists",
        "details": "Returns the lists one contact belongs to, with the time each membership began. Results are cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it comes back `null`. The cursor is opaque — do not construct or parse one. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-lists).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listContactLists\n"
      },
      {
        "action": "merge",
        "operationId": "mergeContacts",
        "method": "POST",
        "path": "/v1/contacts/{id}/merge",
        "summary": "Merge a contact into another",
        "details": "Merges a duplicate contact into the one `keep` names, for one person recorded twice. The duplicate is deleted, and this cannot be undone. See [Contacts](https://kirora.io/docs/api/contacts#merge-a-contact-into-another).",
        "scope": "contacts:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  keep*  one of { contactId* } | { externalId* } | { email* }\n         The contact to keep, named one way; the contact in the path merges into it and is deleted.\n\nExamples:\n  Merge an email-only duplicate into Olivia:\n    $ kirora contacts merge <id> -d '{\"keep\":{\"externalId\":\"customer-4821\"}}'\n\nAPI reference: https://kirora.io/docs/api/reference/mergeContacts\n"
      },
      {
        "action": "messages",
        "operationId": "listContactMessages",
        "method": "GET",
        "path": "/v1/contacts/{id}/messages",
        "summary": "List a contact's messages",
        "details": "Lists every message sent or attempted to this contact, from any source, newest first, with its outcome. Filter by `status`, `channel` or `messageType`; `createdAfter` (inclusive) and `createdBefore` (exclusive) bound when each was accepted. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-messages).",
        "scope": "messages:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "queued",
              "sending",
              "skipped",
              "sent",
              "failed",
              "delivered",
              "bounced",
              "complained"
            ],
            "description": "Only messages in this status."
          },
          {
            "name": "channel",
            "flag": "channel",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "email",
              "push",
              "sms"
            ],
            "description": "Only messages on this channel."
          },
          {
            "name": "messageType",
            "flag": "message-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "marketing",
              "transactional"
            ],
            "description": "Only messages of this type: `marketing` or `transactional`.",
            "alias": "messageType"
          },
          {
            "name": "createdAfter",
            "flag": "created-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages accepted at or after this time (inclusive).",
            "alias": "createdAfter"
          },
          {
            "name": "createdBefore",
            "flag": "created-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages accepted before this time (exclusive).",
            "alias": "createdBefore"
          },
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listContactMessages\n"
      },
      {
        "action": "segments",
        "operationId": "listContactSegments",
        "method": "GET",
        "path": "/v1/contacts/{id}/segments",
        "summary": "List a contact's segments",
        "details": "Lists the segments the contact is in, newest entry first, up to about 15 minutes behind a live evaluation. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-segments).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the segment's name, ignoring case."
          },
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listContactSegments\n"
      },
      {
        "action": "topics list",
        "operationId": "listContactTopics",
        "method": "GET",
        "path": "/v1/contacts/{id}/topics",
        "summary": "List a contact's topics",
        "details": "Lists every topic, with whether it reaches this contact. See [Contacts](https://kirora.io/docs/api/contacts#list-a-contacts-topics).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listContactTopics\n"
      },
      {
        "action": "topics set",
        "operationId": "setContactTopic",
        "method": "PUT",
        "path": "/v1/contacts/{id}/topics/{topicId}",
        "summary": "Set a contact's topic choice",
        "details": "Joins a contact to a topic or removes them from it, for every channel or for chosen channels. A `statement` is needed to join. See [Contacts](https://kirora.io/docs/api/contacts#set-a-contacts-topic-choice).",
        "scope": "contacts:write",
        "pathParams": [
          {
            "name": "id",
            "label": "contact-id"
          },
          {
            "name": "topicId",
            "label": "topic-id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "body": [
          {
            "name": "subscribed",
            "flag": "subscribed",
            "kind": "boolean",
            "description": "Join (true) or leave (false) the topic on every channel; it clears each channel's own choice."
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  channels   object\n             One channel's choice each, applied after `subscribed`; a channel left out keeps its choice.\n  statement  { basis*: \"opted_in\" | \"existing_customer\", evidence*, consentedAt, wording }\n             How the contact agreed; required to join on any channel.\n\nExamples:\n  Join by email, not by push:\n    $ kirora contacts topics set <contact-id> <topic-id> -d '{\"channels\":{\"email\":true,\"push\":false},\"statement\":{\"basis\":\"opted_in\",\"evidence\":\"Preference centre\"}}'\n  Leave on every channel:\n    $ kirora contacts topics set <contact-id> <topic-id> -d '{\"subscribed\":false}'\n\nAPI reference: https://kirora.io/docs/api/reference/setContactTopic\n"
      },
      {
        "action": "update",
        "operationId": "updateContact",
        "method": "PATCH",
        "path": "/v1/contacts/{id}",
        "summary": "Update a contact",
        "details": "Updates the fields you send on an existing contact and leaves the rest alone. `attributes` merge key by key; `null` removes a key. See [Contacts](https://kirora.io/docs/api/contacts#update-a-contact).",
        "scope": "contacts:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "idType",
            "flag": "id-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "id",
              "externalId",
              "email"
            ],
            "description": "What `{id}` is: Kirora's id (`id`, the default), your own (`externalId`) or an email address (`email`).",
            "alias": "idType"
          }
        ],
        "body": [
          {
            "name": "externalId",
            "flag": "external-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Your own id for the contact, up to 255 characters. Identify matches on it first.",
            "nullable": true,
            "alias": "externalId"
          },
          {
            "name": "email",
            "flag": "email",
            "kind": "string",
            "placeholder": "<email>",
            "nullable": true
          },
          {
            "name": "firstName",
            "flag": "first-name",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true,
            "alias": "firstName"
          },
          {
            "name": "lastName",
            "flag": "last-name",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true,
            "alias": "lastName"
          },
          {
            "name": "phone",
            "flag": "phone",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Phone number; normalised to E.164 (a leading `+` and country code).",
            "nullable": true
          },
          {
            "name": "timezone",
            "flag": "timezone",
            "kind": "string",
            "placeholder": "<value>",
            "description": "IANA timezone, e.g. `Europe/London`; used for send-time scheduling.",
            "nullable": true
          },
          {
            "name": "country",
            "flag": "country",
            "kind": "string",
            "placeholder": "<value>",
            "description": "ISO 3166-1 alpha-2 code. Omitted, it is inferred from the phone, else the timezone.",
            "nullable": true
          },
          {
            "name": "locale",
            "flag": "locale",
            "kind": "string",
            "placeholder": "<value>",
            "description": "BCP 47 tag (`fr`, `fr-CA`), stored canonical: the language the contact reads, and how merge tags format numbers, dates and money for them.",
            "nullable": true
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  dates       object\n              Named calendar dates, merged key by key; `null` removes one.\n  attributes  object\n              Custom attributes, merged key by key; `null` removes one.\n  consent     { email, push, sms, statement }\n              Consent on each channel, and how the contact agreed.\n\nExamples:\n  Change a name and an attribute:\n    $ kirora contacts update <id> -d '{\"lastName\":\"Bennett\",\"attributes\":{\"plan\":\"pro\"}}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateContact\n"
      }
    ]
  },
  {
    "name": "conversion-goals",
    "description": "A conversion goal says what counts as a result for a campaign or a journey: an event, such as an order, done within a window after one of its messages, with an event property summed as revenue.",
    "operations": [
      {
        "action": "create",
        "operationId": "createConversionGoal",
        "method": "POST",
        "path": "/v1/conversion-goals",
        "summary": "Create a conversion goal",
        "details": "Creates a goal that counts an event as a conversion when the contact was sent the campaign or journey within the attribution window before it. One order is credited once, to the last message. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#create-a-conversion-goal).",
        "scope": "conversion-goals:write",
        "query": [],
        "body": [
          {
            "name": "campaignId",
            "flag": "campaign-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The campaign it measures.",
            "alias": "campaignId"
          },
          {
            "name": "journeyId",
            "flag": "journey-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The journey it measures.",
            "alias": "journeyId"
          },
          {
            "name": "eventName",
            "flag": "event-name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The event that counts as a conversion.",
            "required": true,
            "alias": "eventName"
          },
          {
            "name": "occurrence",
            "flag": "occurrence",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "first",
              "repeat"
            ],
            "description": "`first`: only the contact's first event of these names; `repeat`: any after it. Absent: every one."
          },
          {
            "name": "valueProperty",
            "flag": "value-property",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The event property summed as revenue, such as `total`.",
            "alias": "valueProperty"
          },
          {
            "name": "currency",
            "flag": "currency",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The revenue's currency, an ISO 4217 code; needs `valueProperty`."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  where              list of { property*, operator*: \"equals\" | \"notEquals\" | \"gt\" | \"gte\" | \"lt\" | \"lte\", value* }\n                     Property conditions the event must meet, up to 5; with several names, each of them must meet them.\n  attributionWindow  { value*, unit*: \"seconds\" | \"minutes\" | \"hours\" | \"days\" }\n                     How long after a message the event still counts: 1 to 3,650 whole days, default 30 days. Default: {\"value\":30,\"unit\":\"days\"}.\n\nExamples:\n  Count orders after the journey's messages as conversions, with revenue:\n    $ kirora conversion-goals create -d '{\"journeyId\":\"0192f3a4-3d5e-7a7f-8c43-6b8c9d0e1f2a\",\"eventName\":\"Order Completed\",\"valueProperty\":\"total\",\"currency\":\"USD\"}'\n  Count only contacts' first orders of $50 or more:\n    $ kirora conversion-goals create -d '{\"journeyId\":\"0192f3a4-3d5e-7a7f-8c43-6b8c9d0e1f2a\",\"eventName\":\"Order Completed\",\"where\":[{\"property\":\"total\",\"operator\":\"gte\",\"value\":\"50\"}],\"occurrence\":\"first\",\"valueProperty\":\"total\",\"currency\":\"USD\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/createConversionGoal\n"
      },
      {
        "action": "delete",
        "operationId": "deleteConversionGoal",
        "method": "DELETE",
        "path": "/v1/conversion-goals/{id}",
        "summary": "Delete a conversion goal",
        "details": "Removes the goal and the conversions recorded against it, for good. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#delete-a-conversion-goal).",
        "scope": "conversion-goals:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteConversionGoal\n"
      },
      {
        "action": "list",
        "operationId": "listConversionGoals",
        "method": "GET",
        "path": "/v1/conversion-goals",
        "summary": "List the conversion goals of a campaign or journey",
        "details": "Pass exactly one of `campaignId` or `journeyId`. Cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it is `null`. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#list-the-conversion-goals-of-a-campaign-or-journey).",
        "scope": "conversion-goals:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "campaignId",
            "flag": "campaign-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The campaign's goals.",
            "alias": "campaignId"
          },
          {
            "name": "journeyId",
            "flag": "journey-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The journey's goals.",
            "alias": "journeyId"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listConversionGoals\n"
      },
      {
        "action": "list-metrics",
        "operationId": "listConversionGoalMetrics",
        "method": "GET",
        "path": "/v1/conversion-goals/metrics",
        "summary": "Report every goal's results for a campaign or journey",
        "details": "Returns the results of every goal of a campaign or journey in one call, oldest goal first, for a table of its goals. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#report-every-goals-results-for-a-campaign-or-journey).",
        "scope": "conversion-goals:read",
        "query": [
          {
            "name": "campaignId",
            "flag": "campaign-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The campaign's goals.",
            "alias": "campaignId"
          },
          {
            "name": "journeyId",
            "flag": "journey-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The journey's goals.",
            "alias": "journeyId"
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listConversionGoalMetrics\n"
      },
      {
        "action": "metrics",
        "operationId": "getConversionGoalMetrics",
        "method": "GET",
        "path": "/v1/conversion-goals/{id}/metrics",
        "summary": "Report a conversion goal's results",
        "details": "Returns a goal's conversions, the contacts who converted out of those sent to, and revenue when the goal has a `valueProperty`. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#report-a-conversion-goals-results).",
        "scope": "conversion-goals:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getConversionGoalMetrics\n"
      },
      {
        "action": "update",
        "operationId": "updateConversionGoal",
        "method": "PATCH",
        "path": "/v1/conversion-goals/{id}",
        "summary": "Change a conversion goal",
        "details": "Changes the attribution window, value property or currency of a goal for events processed from now on. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#change-a-conversion-goal).",
        "scope": "conversion-goals:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "valueProperty",
            "flag": "value-property",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true,
            "alias": "valueProperty"
          },
          {
            "name": "currency",
            "flag": "currency",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  attributionWindow  { value*, unit*: \"seconds\" | \"minutes\" | \"hours\" | \"days\" }\n                     How long after a message the event still counts: 1 to 3,650 whole days.\n\nExamples:\n  Credit orders up to a week after a message:\n    $ kirora conversion-goals update <id> -d '{\"attributionWindow\":{\"value\":7,\"unit\":\"days\"}}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateConversionGoal\n"
      }
    ]
  },
  {
    "name": "embed-sessions",
    "description": "Embed sessions let a partner's customers use Kirora's segment and email builders inside the partner's app for 15 minutes, without a key of their own.",
    "operations": [
      {
        "action": "create",
        "operationId": "createEmbedSession",
        "method": "POST",
        "path": "/v1/embed-sessions",
        "summary": "Create an embed session",
        "details": "Creates a short-lived token that lets the embedded segment and email builders act for one tenant. Partner keys only. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#create-an-embed-session).",
        "scope": "embed:write",
        "query": [],
        "body": [
          {
            "name": "components",
            "flag": "components",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "The builders the browser may load; each opens only the routes it needs.",
            "required": true
          },
          {
            "name": "includeAttributeValues",
            "flag": "include-attribute-values",
            "kind": "boolean",
            "description": "Lets the session read attribute values and event property samples, for value suggestions. Off by default: they are the workspace's customer data.",
            "alias": "includeAttributeValues"
          },
          {
            "name": "testSendTo",
            "flag": "test-send-to",
            "kind": "list",
            "placeholder": "<emails...>",
            "description": "Up to 5 addresses the email builder may send a test to, such as your signed-in user's. Defaults to none, which hides test sending. The builder can send to no other address.",
            "alias": "testSendTo"
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  A session for the segment and email builders:\n    $ kirora embed-sessions create -d '{\"components\":[\"segment_builder\",\"email_builder\"],\"testSendTo\":[\"ada@acme-shop.com\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/createEmbedSession\n"
      }
    ]
  },
  {
    "name": "events",
    "description": "An event is something a contact did, such as `Order Completed`, with properties describing it.",
    "operations": [
      {
        "action": "catalog define",
        "operationId": "defineEventName",
        "method": "PUT",
        "path": "/v1/events/catalog/{name}",
        "summary": "Define or describe an event name",
        "details": "Adds an event name to the catalogue before the app sends it, or sets the description of a name already listed. See [Events](https://kirora.io/docs/api/events#define-or-describe-an-event-name).",
        "scope": "events:write",
        "pathParams": [
          {
            "name": "name",
            "label": "name"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "description",
            "flag": "description",
            "kind": "string",
            "placeholder": "<value>",
            "description": "What the event means, at most 255 characters: shown in the lists and pickers, and read by Kiro. `null` removes it.",
            "required": true,
            "nullable": true
          }
        ],
        "help": "\nExamples:\n  Define a name before the app sends it:\n    $ kirora events catalog define <name> -d '{\"description\":\"A contact moved to a paid plan.\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/defineEventName\n"
      },
      {
        "action": "catalog delete",
        "operationId": "deleteEventName",
        "method": "DELETE",
        "path": "/v1/events/catalog/{name}",
        "summary": "Delete an event name and its events",
        "details": "Deletes an event name and every event tracked under it, for a name sent by mistake. It cannot be undone. See [Events](https://kirora.io/docs/api/events#delete-an-event-name-and-its-events).",
        "scope": "events:delete",
        "pathParams": [
          {
            "name": "name",
            "label": "name"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteEventName\n"
      },
      {
        "action": "catalog list",
        "operationId": "listEventCatalog",
        "method": "GET",
        "path": "/v1/events/catalog",
        "summary": "List the event catalogue",
        "details": "Lists the workspace's event names with how often each is used and when it was last seen. See [Events](https://kirora.io/docs/api/events#list-the-event-catalogue).",
        "scope": "events:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only names containing this, ignoring case."
          },
          {
            "name": "origin",
            "flag": "origin",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "system",
              "standard",
              "custom"
            ],
            "description": "Only names of this origin."
          },
          {
            "name": "recorded",
            "flag": "recorded",
            "kind": "boolean",
            "description": "`true`: only names with events; `false`: only names without, such as one defined before it was sent."
          },
          {
            "name": "sort",
            "flag": "sort",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "-lastSeenAt",
              "lastSeenAt",
              "-last30DaysCount",
              "last30DaysCount",
              "name",
              "-name"
            ],
            "description": "A field ascending, or `-field` descending; ties go by name. A name with no events sorts last by `lastSeenAt` either way."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listEventCatalog\n"
      },
      {
        "action": "get",
        "operationId": "getEvent",
        "method": "GET",
        "path": "/v1/events/{eventId}",
        "summary": "Get an event",
        "details": "Returns one event by its `id`, accepted or rejected, in the shape `GET /events` lists it. See [Events](https://kirora.io/docs/api/events#get-an-event).",
        "scope": "events:read",
        "pathParams": [
          {
            "name": "eventId",
            "label": "event-id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getEvent\n"
      },
      {
        "action": "list",
        "operationId": "listEvents",
        "method": "GET",
        "path": "/v1/events",
        "summary": "List events",
        "details": "Lists every event the workspace tracked, accepted or rejected, newest first, so you can check whether an integration's event arrived and, if not, why. See [Events](https://kirora.io/docs/api/events#list-events).",
        "scope": "events:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only events of this name."
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "accepted",
              "rejected"
            ],
            "description": "Only `accepted` events, or only `rejected` ones (refused, kept with the error)."
          },
          {
            "name": "source",
            "flag": "source",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "api",
              "web",
              "ios",
              "android",
              "react_native",
              "flutter",
              "system",
              "stripe",
              "typeform",
              "tally",
              "zapier",
              "n8n",
              "segment",
              "posthog"
            ],
            "description": "Only events that came in this way. Nothing indexes it, so a page polling for new events also sets `occurredAfter`."
          },
          {
            "name": "sourceId",
            "flag": "source-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only events this source sent. Nothing indexes it, so a page polling for new events also sets `occurredAfter`.",
            "alias": "sourceId"
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "An event name, exactly as tracked, or a contact's id, email address or external id. Property values are not searched."
          },
          {
            "name": "occurredAfter",
            "flag": "occurred-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only events that happened at or after this time (inclusive).",
            "alias": "occurredAfter"
          },
          {
            "name": "occurredBefore",
            "flag": "occurred-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only events that happened before this time (exclusive).",
            "alias": "occurredBefore"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listEvents\n"
      },
      {
        "action": "series",
        "operationId": "getEventSeries",
        "method": "GET",
        "path": "/v1/events/series",
        "summary": "Retrieve an event's time series",
        "details": "Returns how many events of a name happened in each hour or day of the workspace's timezone, to catch tracking that broke. See [Events](https://kirora.io/docs/api/events#retrieve-an-events-time-series).",
        "scope": "events:read",
        "query": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The event name, exactly as it was tracked.",
            "required": true
          },
          {
            "name": "interval",
            "flag": "interval",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "hour",
              "day"
            ],
            "description": "The bucket size.",
            "required": true
          },
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Inclusive start of the window: a date-time, or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Exclusive, in the same forms: the series ends with the bucket holding the moment before it. Now by default."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getEventSeries\n"
      },
      {
        "action": "standard-names",
        "operationId": "listStandardEventNames",
        "method": "GET",
        "path": "/v1/events/standard-names",
        "summary": "List the standard event names",
        "details": "Lists Kirora's standard event names that the workspace has neither sent nor defined, with what each means. See [Events](https://kirora.io/docs/api/events#list-the-standard-event-names).",
        "scope": "events:read",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listStandardEventNames\n"
      },
      {
        "action": "summary",
        "operationId": "getEventSummary",
        "method": "GET",
        "path": "/v1/events/summary",
        "summary": "Retrieve an event's summary",
        "details": "Returns whether an event is arriving and what it looks like, before a segment or journey is built on it. See [Events](https://kirora.io/docs/api/events#retrieve-an-events-summary).",
        "scope": "events:read",
        "query": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The event name, exactly as it was tracked.",
            "required": true
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getEventSummary\n"
      },
      {
        "action": "track",
        "operationId": "trackEvent",
        "method": "POST",
        "path": "/v1/events/track",
        "summary": "Track an event",
        "details": "Records a behavioural event against a contact, which drives journey triggers and segment rules. Send an `Idempotency-Key` so a retry cannot record it twice. See [Events](https://kirora.io/docs/api/events#track-an-event).",
        "scope": "events:write",
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nThe body (--data) is one of:\n  { contactId*, name*, properties, occurredAt, context }\n  { externalId*, name*, properties, occurredAt, context }\n  { email*, name*, properties, occurredAt, context }\n\nExamples:\n  By Kirora contact id:\n    $ kirora events track -d '{\"contactId\":\"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d\",\"name\":\"Checkout Started\",\"occurredAt\":\"2026-10-01T09:30:00Z\"}'\n  By your own id, with properties:\n    $ kirora events track -d '{\"externalId\":\"customer-4821\",\"name\":\"Order Completed\",\"properties\":{\"order_id\":\"1001\",\"total\":46.5,\"currency\":\"USD\",\"products\":[{\"name\":\"Smoked paprika\",\"quantity\":3,\"price\":15.5}]},\"occurredAt\":\"2026-10-01T09:30:00Z\"}'\n  By email address, at the time it arrives:\n    $ kirora events track -d '{\"email\":\"olivia@example.com\",\"name\":\"Checkout Started\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/trackEvent\n"
      },
      {
        "action": "track-batch",
        "operationId": "trackEventsBatch",
        "method": "POST",
        "path": "/v1/events/batch",
        "summary": "Track events in a batch",
        "details": "Tracks up to 100 events in one request, each stored as a single track would, in order. One refused event does not stop the rest. See [Events](https://kirora.io/docs/api/events#track-events-in-a-batch).",
        "scope": "events:write",
        "query": [],
        "body": [],
        "help": "\nBody fields only --data can carry (* required):\n  events*  list of { idempotencyKey, event* }\n\nExamples:\n  Two events in one request:\n    $ kirora events track-batch -d '{\"events\":[{\"idempotencyKey\":\"order-1001-completed\",\"event\":{\"externalId\":\"customer-4821\",\"name\":\"Order Completed\",\"properties\":{\"order_id\":\"1001\",\"total\":45.5,\"currency\":\"USD\"},\"occurredAt\":\"2026-10-01T09:30:00Z\"}},{\"idempotencyKey\":\"order-1002-completed\",\"event\":{\"externalId\":\"customer-5307\",\"name\":\"Order Completed\",\"properties\":{\"order_id\":\"1002\",\"total\":18.5,\"currency\":\"USD\"},\"occurredAt\":\"2026-10-01T09:30:00Z\"}}]}'\n  One event fails, the other is recorded:\n    $ kirora events track-batch -d '{\"events\":[{\"idempotencyKey\":\"order-1003-completed\",\"event\":{\"contactId\":\"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d\",\"name\":\"Order Completed\",\"occurredAt\":\"2026-10-01T09:30:00Z\"}},{\"idempotencyKey\":\"order-1004-completed\",\"event\":{\"email\":\"nobody@example.com\",\"name\":\"Order Completed\",\"occurredAt\":\"2026-10-01T09:30:00Z\"}}]}'\n\nAPI reference: https://kirora.io/docs/api/reference/trackEventsBatch\n"
      }
    ]
  },
  {
    "name": "forms",
    "description": "A form is a hosted sign-up, contact or waitlist form that creates or updates contacts and records the consent they give.",
    "operations": [
      {
        "action": "archive",
        "operationId": "archiveForm",
        "method": "POST",
        "path": "/v1/forms/{id}/archive",
        "summary": "Archive a form",
        "details": "Hides the form from the list (`GET /v1/forms` leaves archived forms out unless `archived=true`) and stops it serving: a published form disappears from the sites embedding it. Its status, submissions and contacts stay. See [Forms](https://kirora.io/docs/api/forms#archive-a-form).",
        "scope": "forms:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/archiveForm\n"
      },
      {
        "action": "create",
        "operationId": "createForm",
        "method": "POST",
        "path": "/v1/forms",
        "summary": "Create a form",
        "details": "Creates a hosted form in draft, such as a sign-up, contact, waitlist or registration form. The response carries `url`, the hosted link. See [Forms](https://kirora.io/docs/api/forms#create-a-form).",
        "scope": "forms:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "required": true
          },
          {
            "name": "heading",
            "flag": "heading",
            "kind": "string",
            "placeholder": "<value>",
            "description": "What visitors see above the fields; `null` clears it.",
            "nullable": true
          },
          {
            "name": "intro",
            "flag": "intro",
            "kind": "string",
            "placeholder": "<value>",
            "description": "A line or two under the heading; `null` clears it.",
            "nullable": true
          },
          {
            "name": "slug",
            "flag": "slug",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The readable part of the form's link, unique across every workspace; `null` clears it.",
            "nullable": true
          },
          {
            "name": "acceptingSubmissions",
            "flag": "accepting-submissions",
            "kind": "boolean",
            "description": "`false` closes the form by hand, whatever its closing time and limit.",
            "alias": "acceptingSubmissions"
          },
          {
            "name": "closesAt",
            "flag": "closes-at",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "When the form closes; `null` for never.",
            "nullable": true,
            "alias": "closesAt"
          },
          {
            "name": "maxSubmissions",
            "flag": "max-submissions",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The form closes once it has taken this many submissions (honeypot catches aside); `null` for no limit.",
            "nullable": true,
            "alias": "maxSubmissions"
          },
          {
            "name": "closedMessage",
            "flag": "closed-message",
            "kind": "string",
            "placeholder": "<value>",
            "description": "What a closed form shows; `null` shows the default wording.",
            "nullable": true,
            "alias": "closedMessage"
          },
          {
            "name": "location",
            "flag": "location",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Where the form sits on your site, a label you choose such as `website-footer`; defaults to `form`."
          },
          {
            "name": "listId",
            "flag": "list-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The list every submitter is added to; `null` while the draft has none. A form cannot be published without one.",
            "nullable": true,
            "alias": "listId"
          },
          {
            "name": "allowedOrigins",
            "flag": "allowed-origins",
            "kind": "list",
            "placeholder": "<urls...>",
            "description": "Site origins (scheme and host, no path) the embed may load from, such as `https://example.com`.",
            "alias": "allowedOrigins"
          },
          {
            "name": "doubleOptIn",
            "flag": "double-opt-in",
            "kind": "boolean",
            "description": "Ask submitters to confirm by email before they are subscribed.",
            "alias": "doubleOptIn"
          },
          {
            "name": "notifyUserIds",
            "flag": "notify-user-ids",
            "kind": "list",
            "placeholder": "<ids...>",
            "description": "Users of this workspace to tell about each submission.",
            "alias": "notifyUserIds"
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  share         { title, description, imageUrl }\n                How the form's link previews in chat and social apps; `null` clears it.\n  fields*       list of { key*, type*: \"email\" | \"text\" | \"textarea\" | \"select\" | \"checkbox\" | \"date\" | \"phone\", label*, placeholder, required, options }\n                The fields, top to bottom.\n  hiddenFields  object\n                Values saved on each submitter with no field shown, each a contact attribute. Default: {}.\n  theme         { mode: \"light\" | \"dark\", accentColor, backgroundColor, textColor, buttonColor, buttonTextColor, fontFamily: \"system\" | \"sans\" | \"serif\" | \"mono\" | \"inter\" | \"roboto\" | \"open-sans\" | \"lato\" | \"montserrat\" | \"poppins\" | \"source-sans-3\" | \"nunito\" | \"raleway\" | \"work-sans\" | \"dm-sans\" | \"manrope\" | \"ibm-plex-sans\" | \"noto-sans\" | \"rubik\" | \"karla\" | \"merriweather\" | \"lora\" | \"playfair-display\" | \"libre-baskerville\" | \"source-serif-4\" | \"eb-garamond\" | \"ibm-plex-mono\" | \"jetbrains-mono\", borderRadius, buttonLabel, inputs, button, layout }\n  display       one of { mode*: \"inline\" } | { mode*: \"popup\", delay, scrollPercent, exitIntent, urlMatch, hideFor, hideAfterSubmit }\n  captcha       one of { mode*: \"kirora\" } | { mode*: \"own\", siteKey*, secretKey }\n                CAPTCHA for submissions; `null` for none.\n  consent*      { required*: true, label*, sms }\n                The consent box every submitter must tick.\n  success       one of { type*: \"message\", message* } | { type*: \"redirect\", redirectUrl* }\n                What happens after a submission. Default: {\"type\":\"message\",\"message\":\"Thanks for signing up.\"}.\n\nExamples:\n  A newsletter signup with double opt-in:\n    $ kirora forms create -d '{\"name\":\"Newsletter signup\",\"heading\":\"Join the Acme Shop newsletter\",\"intro\":\"New arrivals and offers, once a week.\",\"location\":\"website-footer\",\"slug\":\"acme-newsletter\",\"share\":{\"title\":\"Get the Acme Shop newsletter\"},\"hiddenFields\":{\"signup_campaign\":{\"source\":\"link\",\"param\":\"utm_campaign\"}},\"listId\":\"0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e\",\"fields\":[{\"key\":\"email\",\"type\":\"email\",\"label\":\"Email address\",\"placeholder\":\"you@example.com\",\"required\":true},{\"key\":\"firstName\",\"type\":\"text\",\"label\":\"First name\",\"required\":false}],\"allowedOrigins\":[\"https://acme-shop.com\"],\"doubleOptIn\":true,\"notifyUserIds\":[],\"theme\":{\"accentColor\":\"#b4461f\",\"fontFamily\":\"sans\",\"buttonLabel\":\"Subscribe\"},\"consent\":{\"required\":true,\"label\":\"I agree to receive emails from Acme Shop and can unsubscribe at any time.\"},\"success\":{\"type\":\"message\",\"message\":\"Thanks. Check your inbox to confirm.\"}}'\n\nAPI reference: https://kirora.io/docs/api/reference/createForm\n"
      },
      {
        "action": "delete",
        "operationId": "deleteForm",
        "method": "DELETE",
        "path": "/v1/forms/{id}",
        "summary": "Delete a form",
        "details": "Deletes the form and stops accepting submissions for it. See [Forms](https://kirora.io/docs/api/forms#delete-a-form).",
        "scope": "forms:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteForm\n"
      },
      {
        "action": "get",
        "operationId": "getForm",
        "method": "GET",
        "path": "/v1/forms/{id}",
        "summary": "Retrieve a form",
        "details": "Returns one form including its field and consent configuration. See [Forms](https://kirora.io/docs/api/forms#retrieve-a-form).",
        "scope": "forms:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getForm\n"
      },
      {
        "action": "list",
        "operationId": "listForms",
        "method": "GET",
        "path": "/v1/forms",
        "summary": "List forms",
        "details": "Lists the forms in this workspace, optionally only those in one `status`. See [Forms](https://kirora.io/docs/api/forms#list-forms).",
        "scope": "forms:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the form's name, ignoring case."
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "draft",
              "published"
            ],
            "description": "Only forms in this status."
          },
          {
            "name": "archived",
            "flag": "archived",
            "kind": "boolean",
            "description": "`true` lists archived forms only; unset or `false` leaves them out."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listForms\n"
      },
      {
        "action": "metrics",
        "operationId": "getFormMetrics",
        "method": "GET",
        "path": "/v1/forms/{id}/metrics",
        "summary": "Retrieve a form's metrics",
        "details": "Returns a form's submissions by outcome, views and the submit rate over the window (the last 30 days unless `from` and `to` say otherwise), split by where visitors came from (`byTrafficSource`) and how the form showed (`byPlacement`). See [Forms](https://kirora.io/docs/api/forms#retrieve-a-forms-metrics).",
        "scope": "forms:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getFormMetrics\n"
      },
      {
        "action": "publish",
        "operationId": "publishForm",
        "method": "POST",
        "path": "/v1/forms/{id}/publish",
        "summary": "Publish a form",
        "details": "Puts the form live, so its link (`url`) and embeds take submissions and add each submitter to its list. See [Forms](https://kirora.io/docs/api/forms#publish-a-form).",
        "scope": "forms:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/publishForm\n"
      },
      {
        "action": "submissions list",
        "operationId": "listFormSubmissions",
        "method": "GET",
        "path": "/v1/forms/{id}/submissions",
        "summary": "List a form's submissions",
        "details": "Lists every submission of the form, newest first, with the contact it created or updated as that contact is now; `outcome` narrows the list. Reading them needs `contacts:read`, since each names a person. See [Forms](https://kirora.io/docs/api/forms#list-a-forms-submissions).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "outcome",
            "flag": "outcome",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "created",
              "updated",
              "honeypot",
              "pending",
              "expired"
            ],
            "description": "Only submissions with this outcome."
          },
          {
            "name": "createdAfter",
            "flag": "created-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only submissions made at or after this time (inclusive): the form metrics' `window.from` to list what they counted.",
            "alias": "createdAfter"
          },
          {
            "name": "createdBefore",
            "flag": "created-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only submissions made before this time (exclusive): `window.to`.",
            "alias": "createdBefore"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listFormSubmissions\n"
      },
      {
        "action": "submissions submit",
        "operationId": "submitForm",
        "method": "POST",
        "path": "/v1/forms/{id}/submissions",
        "summary": "Submit a form",
        "details": "Submits a double opt-in form for a person your own system signs up, and emails them the form's confirmation link. Send an `Idempotency-Key` to retry safely. See [Forms](https://kirora.io/docs/api/forms#submit-a-form).",
        "scope": "contacts:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  fields*  object\n           Answers by field `key`.\n  choices  object\n           Each checkbox field's ticked option values, by field `key`. Default: {}.\n\nExamples:\n  Sign up a person your system collected; they confirm by email:\n    $ kirora forms submissions submit <id> -d '{\"fields\":{\"email\":\"olivia@example.com\",\"firstName\":\"Olivia\"}}'\n\nAPI reference: https://kirora.io/docs/api/reference/submitForm\n"
      },
      {
        "action": "unarchive",
        "operationId": "unarchiveForm",
        "method": "POST",
        "path": "/v1/forms/{id}/unarchive",
        "summary": "Unarchive a form",
        "details": "Returns an archived form to the list. See [Forms](https://kirora.io/docs/api/forms#unarchive-a-form).",
        "scope": "forms:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/unarchiveForm\n"
      },
      {
        "action": "unpublish",
        "operationId": "unpublishForm",
        "method": "POST",
        "path": "/v1/forms/{id}/unpublish",
        "summary": "Unpublish a form",
        "details": "Sets the form back to `draft`: its link and embeds stop taking submissions until it is published again. Its submissions and contacts stay. Unpublishing a draft returns it. Agent keys are refused with 403 `AGENT_KEY_REFUSED`. See [Forms](https://kirora.io/docs/api/forms#unpublish-a-form).",
        "scope": "forms:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/unpublishForm\n"
      },
      {
        "action": "update",
        "operationId": "updateForm",
        "method": "PATCH",
        "path": "/v1/forms/{id}",
        "summary": "Update a form",
        "details": "Changes a form's fields, consent text or success behaviour. Publishing is its own call. See [Forms](https://kirora.io/docs/api/forms#update-a-form).",
        "scope": "forms:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>"
          },
          {
            "name": "heading",
            "flag": "heading",
            "kind": "string",
            "placeholder": "<value>",
            "description": "What visitors see above the fields; `null` clears it.",
            "nullable": true
          },
          {
            "name": "intro",
            "flag": "intro",
            "kind": "string",
            "placeholder": "<value>",
            "description": "A line or two under the heading; `null` clears it.",
            "nullable": true
          },
          {
            "name": "slug",
            "flag": "slug",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The readable part of the form's link, unique across every workspace; `null` clears it.",
            "nullable": true
          },
          {
            "name": "acceptingSubmissions",
            "flag": "accepting-submissions",
            "kind": "boolean",
            "description": "`false` closes the form by hand, whatever its closing time and limit.",
            "alias": "acceptingSubmissions"
          },
          {
            "name": "closesAt",
            "flag": "closes-at",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "When the form closes; `null` for never.",
            "nullable": true,
            "alias": "closesAt"
          },
          {
            "name": "maxSubmissions",
            "flag": "max-submissions",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The form closes once it has taken this many submissions (honeypot catches aside); `null` for no limit.",
            "nullable": true,
            "alias": "maxSubmissions"
          },
          {
            "name": "closedMessage",
            "flag": "closed-message",
            "kind": "string",
            "placeholder": "<value>",
            "description": "What a closed form shows; `null` shows the default wording.",
            "nullable": true,
            "alias": "closedMessage"
          },
          {
            "name": "location",
            "flag": "location",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Where the form sits on your site, a label you choose such as `website-footer`."
          },
          {
            "name": "listId",
            "flag": "list-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The list every submitter is added to; `null` clears it, which only a draft may.",
            "nullable": true,
            "alias": "listId"
          },
          {
            "name": "allowedOrigins",
            "flag": "allowed-origins",
            "kind": "list",
            "placeholder": "<urls...>",
            "description": "Site origins (scheme and host, no path) the embed may load from.",
            "alias": "allowedOrigins"
          },
          {
            "name": "doubleOptIn",
            "flag": "double-opt-in",
            "kind": "boolean",
            "description": "Ask submitters to confirm by email before they are subscribed.",
            "alias": "doubleOptIn"
          },
          {
            "name": "notifyUserIds",
            "flag": "notify-user-ids",
            "kind": "list",
            "placeholder": "<ids...>",
            "description": "Users of this workspace to tell about each submission.",
            "alias": "notifyUserIds"
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  share         { title, description, imageUrl }\n                How the form's link previews in chat and social apps; `null` clears it.\n  fields        list of { key*, type*: \"email\" | \"text\" | \"textarea\" | \"select\" | \"checkbox\" | \"date\" | \"phone\", label*, placeholder, required, options }\n                The fields, top to bottom.\n  hiddenFields  object\n                Values saved on each submitter with no field shown, each a contact attribute.\n  theme         { mode: \"light\" | \"dark\", accentColor, backgroundColor, textColor, buttonColor, buttonTextColor, fontFamily: \"system\" | \"sans\" | \"serif\" | \"mono\" | \"inter\" | \"roboto\" | \"open-sans\" | \"lato\" | \"montserrat\" | \"poppins\" | \"source-sans-3\" | \"nunito\" | \"raleway\" | \"work-sans\" | \"dm-sans\" | \"manrope\" | \"ibm-plex-sans\" | \"noto-sans\" | \"rubik\" | \"karla\" | \"merriweather\" | \"lora\" | \"playfair-display\" | \"libre-baskerville\" | \"source-serif-4\" | \"eb-garamond\" | \"ibm-plex-mono\" | \"jetbrains-mono\", borderRadius, buttonLabel, inputs, button, layout }\n  display       one of { mode*: \"inline\" } | { mode*: \"popup\", delay, scrollPercent, exitIntent, urlMatch, hideFor, hideAfterSubmit }\n  captcha       one of { mode*: \"kirora\" } | { mode*: \"own\", siteKey*, secretKey }\n                CAPTCHA for submissions; `null` for none.\n  consent       { required*: true, label*, sms }\n                The consent box every submitter must tick.\n  success       one of { type*: \"message\", message* } | { type*: \"redirect\", redirectUrl* }\n                What happens after a submission.\n\nExamples:\n  Change the heading visitors see:\n    $ kirora forms update <id> -d '{\"heading\":\"Get 10% off your first order\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateForm\n"
      }
    ]
  },
  {
    "name": "journeys",
    "description": "A journey is an automation that contacts enter on a trigger, such as an event or joining a list, and move through step by step over time.",
    "operations": [
      {
        "action": "activate",
        "operationId": "activateJourney",
        "method": "POST",
        "path": "/v1/journeys/{id}/activate",
        "summary": "Activate a journey",
        "details": "Starts the journey running so matching contacts begin entering it, or resumes a paused one. It needs a whole journey and, for email steps, a verified sending domain. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#activate-a-journey).",
        "scope": "journeys:activate",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "enrollCurrentMembers",
            "flag": "enroll-current-members",
            "kind": "boolean",
            "description": "For a `list` or `segment` trigger: also enroll the people already in it. Default `false`.",
            "alias": "enrollCurrentMembers"
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  A list journey also enrolls the people already on the list:\n    $ kirora journeys activate <id> -d '{\"enrollCurrentMembers\":true}'\n\nAPI reference: https://kirora.io/docs/api/reference/activateJourney\n"
      },
      {
        "action": "activation-check",
        "operationId": "getJourneyActivationCheck",
        "method": "GET",
        "path": "/v1/journeys/{id}/activation-check",
        "summary": "Check a journey before activating",
        "details": "Lists everything activating the journey now would refuse, all at once and without activating it. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#check-a-journey-before-activating).",
        "scope": "journeys:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getJourneyActivationCheck\n"
      },
      {
        "action": "create",
        "operationId": "createJourney",
        "method": "POST",
        "path": "/v1/journeys",
        "summary": "Create a journey",
        "details": "Creates a multi-step automation in a draft state, which needs a name and a trigger and saves even when unfinished. It does not run until it is activated. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#create-a-journey).",
        "scope": "journeys:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "required": true
          },
          {
            "name": "maxEntries",
            "flag": "max-entries",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The most enrollments the journey starts over its life; `null` has no cap.",
            "nullable": true,
            "alias": "maxEntries"
          },
          {
            "name": "minHoursBetweenSends",
            "flag": "min-hours-between-sends",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The least time, in hours (1–168), between two of this journey's messages to one contact.",
            "nullable": true,
            "alias": "minHoursBetweenSends"
          },
          {
            "name": "tags",
            "flag": "tags",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Tag names, up to 20, matched without case; a tag the workspace lacks is created. On update, replaces the tags whole: `[]` removes them all."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  trigger*        one of { type*: \"event\", name*, where, reentry } | { type*: \"list\", listId, reentry } | { type*: \"segment\", segmentId, on: \"enter\" | \"exit\", reentry } | { type*: \"form\", formId, where, reentry } | { type*: \"attribute\", key*, where, reentry } | { field*, recurrence*: \"once\" | \"annual\", offset, time*, leapDay: \"feb28\" | \"mar1\" | \"skip\", type*: \"date\" }\n                  What starts an enrollment.\n  exitConditions  list of one of { type*: \"event\", name*, where, matchTriggerProperty, includeEarlierEvents } | { type*: \"conversion_goal\" }\n                  Events that end a contact's enrollment early. Default: [].\n  steps*          list of one of { id*, name, type*: \"wait\", duration, until, businessDays, window, nextStep } | { id*, name, type*: \"wait_until\", event*, timeout*, onMatchStep*, onTimeoutStep* } | { id*, name, type*: \"digest\", gatherFor*, nextStep } | { id*, name, type*: \"send\", channel*: \"email\", content*, nextStep, onUnreachableStep, onFailureStep, topicId, transactional } | { id*, name, type*: \"send\", channel*: \"push\", content*, nextStep, onUnreachableStep, onFailureStep, topicId, transactional } | { id*, name, type*: \"send\", channel*: \"sms\", content*, nextStep, onUnreachableStep, onFailureStep, transactional } | { id*, name, type*: \"branch\", where*, onMatchStep*, otherwiseStep* } | { id*, name, type*: \"filter\", mode*: \"once\" | \"continuous\", rules*, onMatchStep*, otherwiseStep } | { id*, name, type*: \"split\", paths*, otherwiseStep* } | { id*, name, type*: \"random_split\", paths* } | { id*, name, type*: \"action\", action*, nextStep }\n                  The steps; their order is the default path.\n  messageLimits   { apply*, retryFor }\n                  For the whole journey: a person over a limit skips that send and moves on.\n  utm             { enabled*, source, medium, campaign, content, term }\n                  Link tags for the journey's email, as on campaigns; unset follows the workspace.\n\nExamples:\n  Wait an hour after sign-up, then send a welcome email:\n    $ kirora journeys create -d '{\"name\":\"Welcome series\",\"trigger\":{\"type\":\"event\",\"name\":\"Signed Up\",\"reentry\":{\"mode\":\"once\"}},\"steps\":[{\"id\":\"wait-an-hour\",\"name\":\"Wait an hour\",\"type\":\"wait\",\"duration\":{\"value\":1,\"unit\":\"hours\"}},{\"id\":\"welcome-email\",\"name\":\"Welcome email\",\"type\":\"send\",\"channel\":\"email\",\"content\":{\"subject\":\"Welcome to Acme Shop\",\"previewText\":\"Your first order ships free\",\"from\":\"Acme Shop <hello@mail.acme-shop.com>\",\"templateSnapshot\":{\"schemaVersion\":1,\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Welcome to Acme Shop\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, your first order ships free.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Start shopping\",\"href\":\"https://acme-shop.com\"}],\"theme\":{}}},\"nextStep\":null}],\"messageLimits\":{\"apply\":true,\"retryFor\":{\"value\":24,\"unit\":\"hours\"}},\"tags\":[\"Onboarding\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/createJourney\n"
      },
      {
        "action": "delete",
        "operationId": "deleteJourney",
        "method": "DELETE",
        "path": "/v1/journeys/{id}",
        "summary": "Delete a journey",
        "details": "Deletes an ended journey, or one nobody has entered. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#delete-a-journey).",
        "scope": "journeys:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteJourney\n"
      },
      {
        "action": "duplicate",
        "operationId": "duplicateJourney",
        "method": "POST",
        "path": "/v1/journeys/{id}/duplicate",
        "summary": "Duplicate a journey",
        "details": "Copies the journey definition into a new draft. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#duplicate-a-journey).",
        "scope": "journeys:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The copy's name; defaults to \"Copy of\" and the original's, with \" (2)\", \" (3)\"… if that is taken."
          },
          {
            "name": "tags",
            "flag": "tags",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "The copy's tags; defaults to the original's."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  A draft copy with its own name and tags:\n    $ kirora journeys duplicate <id> -d '{\"name\":\"Welcome series (Spain)\",\"tags\":[\"Onboarding\",\"Spain\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/duplicateJourney\n"
      },
      {
        "action": "end",
        "operationId": "endJourney",
        "method": "POST",
        "path": "/v1/journeys/{id}/end",
        "summary": "End a journey",
        "details": "Ends the journey for good: nobody enters it again and every contact still partway through exits, so nothing more is sent. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#end-a-journey).",
        "scope": "journeys:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/endJourney\n"
      },
      {
        "action": "get",
        "operationId": "getJourney",
        "method": "GET",
        "path": "/v1/journeys/{id}",
        "summary": "Retrieve a journey",
        "details": "Returns one journey including its current step definition. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#retrieve-a-journey).",
        "scope": "journeys:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getJourney\n"
      },
      {
        "action": "list",
        "operationId": "listJourneys",
        "method": "GET",
        "path": "/v1/journeys",
        "summary": "List journeys",
        "details": "Lists the journeys in this workspace, optionally only those in one `status`. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#list-journeys).",
        "scope": "journeys:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the journey's name, ignoring case."
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "draft",
              "active",
              "paused",
              "ended"
            ],
            "description": "Only journeys in this status."
          },
          {
            "name": "tag",
            "flag": "tag",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only items carrying this tag, its name matched without case."
          },
          {
            "name": "pendingAgentReview",
            "flag": "pending-agent-review",
            "kind": "boolean",
            "description": "`true`: only journeys waiting in the agent review queue; `false`: only those not.",
            "alias": "pendingAgentReview"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listJourneys\n"
      },
      {
        "action": "metrics",
        "operationId": "getJourneyMetrics",
        "method": "GET",
        "path": "/v1/journeys/{id}/metrics",
        "summary": "Retrieve a journey's metrics",
        "details": "Returns enrollments, messages and conversions for one journey over a report window, the last 30 days by default. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#retrieve-a-journeys-metrics).",
        "scope": "journeys:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getJourneyMetrics\n"
      },
      {
        "action": "pause",
        "operationId": "pauseJourney",
        "method": "POST",
        "path": "/v1/journeys/{id}/pause",
        "summary": "Pause a journey",
        "details": "Stops new contacts entering the journey, leaving those already partway through where they are. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#pause-a-journey).",
        "scope": "journeys:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/pauseJourney\n"
      },
      {
        "action": "simulate",
        "operationId": "simulateJourney",
        "method": "POST",
        "path": "/v1/journeys/{id}/simulate",
        "summary": "Simulate a journey",
        "details": "Previews whether a contact would enter the journey and which path it would take, without sending anything. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#simulate-a-journey).",
        "scope": "journeys:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "contactId",
            "flag": "contact-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The contact to simulate.",
            "required": true,
            "alias": "contactId"
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  eventProperties  object\n                   Properties of a trigger event to simulate, checked against the trigger's conditions. Default: {}.\n\nExamples:\n  Preview one contact without sending:\n    $ kirora journeys simulate <id> -d '{\"contactId\":\"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/simulateJourney\n"
      },
      {
        "action": "step-metrics",
        "operationId": "getJourneyStepMetrics",
        "method": "GET",
        "path": "/v1/journeys/{id}/step-metrics",
        "summary": "Retrieve a journey's metrics step by step",
        "details": "Returns where contacts are and what each step did, by step id across every version of the journey. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#retrieve-a-journeys-metrics-step-by-step).",
        "scope": "journeys:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Count only enrollments that entered, and messages sent, from then, inclusive."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Count only enrollments that entered, and messages sent, before then, exclusive."
          },
          {
            "name": "includeRemovedSteps",
            "flag": "include-removed-steps",
            "kind": "boolean",
            "description": "`true`: also the steps no longer in the journey that enrollments passed through, with `removed: true`.",
            "alias": "includeRemovedSteps"
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getJourneyStepMetrics\n"
      },
      {
        "action": "update",
        "operationId": "updateJourney",
        "method": "PATCH",
        "path": "/v1/journeys/{id}",
        "summary": "Update a journey",
        "details": "Updates a journey's definition, which may be live; the edit must leave a live journey whole. People already partway through keep their path, and the edit applies to new entries. See [Journeys and goals](https://kirora.io/docs/api/journeys-and-goals#update-a-journey).",
        "scope": "journeys:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>"
          },
          {
            "name": "maxEntries",
            "flag": "max-entries",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The most enrollments the journey starts over its life; `null` has no cap.",
            "nullable": true,
            "alias": "maxEntries"
          },
          {
            "name": "minHoursBetweenSends",
            "flag": "min-hours-between-sends",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The least time, in hours (1–168), between two of this journey's messages to one contact.",
            "nullable": true,
            "alias": "minHoursBetweenSends"
          },
          {
            "name": "tags",
            "flag": "tags",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Replaces the tags whole (`[]` removes them), matched without case."
          },
          {
            "name": "expectedRevision",
            "flag": "expected-revision",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The `revision` you read. When it is no longer current the update is refused with 409 `REVISION_CONFLICT`, whose details carry the current revision, `updatedAt` and who made the change. Omit it to overwrite whatever is there.",
            "alias": "expectedRevision"
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  trigger         one of { type*: \"event\", name*, where, reentry } | { type*: \"list\", listId, reentry } | { type*: \"segment\", segmentId, on: \"enter\" | \"exit\", reentry } | { type*: \"form\", formId, where, reentry } | { type*: \"attribute\", key*, where, reentry } | { field*, recurrence*: \"once\" | \"annual\", offset, time*, leapDay: \"feb28\" | \"mar1\" | \"skip\", type*: \"date\" }\n                  What starts an enrollment; replaces the trigger whole.\n  exitConditions  list of one of { type*: \"event\", name*, where, matchTriggerProperty, includeEarlierEvents } | { type*: \"conversion_goal\" }\n                  Events that end a contact's enrollment early.\n  steps           list of one of { id*, name, type*: \"wait\", duration, until, businessDays, window, nextStep } | { id*, name, type*: \"wait_until\", event*, timeout*, onMatchStep*, onTimeoutStep* } | { id*, name, type*: \"digest\", gatherFor*, nextStep } | { id*, name, type*: \"send\", channel*: \"email\", content*, nextStep, onUnreachableStep, onFailureStep, topicId, transactional } | { id*, name, type*: \"send\", channel*: \"push\", content*, nextStep, onUnreachableStep, onFailureStep, topicId, transactional } | { id*, name, type*: \"send\", channel*: \"sms\", content*, nextStep, onUnreachableStep, onFailureStep, transactional } | { id*, name, type*: \"branch\", where*, onMatchStep*, otherwiseStep* } | { id*, name, type*: \"filter\", mode*: \"once\" | \"continuous\", rules*, onMatchStep*, otherwiseStep } | { id*, name, type*: \"split\", paths*, otherwiseStep* } | { id*, name, type*: \"random_split\", paths* } | { id*, name, type*: \"action\", action*, nextStep }\n                  The steps; their order is the default path.\n  messageLimits   { apply*, retryFor }\n                  For the whole journey: a person over a limit skips that send and moves on.\n  utm             { enabled*, source, medium, campaign, content, term }\n                  Link tags for the journey's email, as on campaigns; unset follows the workspace.\n\nExamples:\n  Rename, guarding against a concurrent edit:\n    $ kirora journeys update <id> -d '{\"name\":\"Welcome series (2026)\",\"expectedRevision\":1}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateJourney\n"
      }
    ]
  },
  {
    "name": "lists",
    "description": "A list is a fixed set of contacts you add and remove yourself; its membership changes only when you change it.",
    "operations": [
      {
        "action": "contacts add",
        "operationId": "addListContacts",
        "method": "POST",
        "path": "/v1/lists/{id}/contacts",
        "summary": "Add contacts to a list",
        "details": "Adds up to 500 contacts to a list in one batch, named by `contactIds`, `externalIds` or `emails`. Contacts already in the list are skipped. See [Contacts](https://kirora.io/docs/api/contacts#add-contacts-to-a-list).",
        "scope": "lists:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nThe body (--data) is one of:\n  { contactIds* }\n  { externalIds* }\n  { emails* }\n\nExamples:\n  Add contacts by email:\n    $ kirora lists contacts add <id> -d '{\"emails\":[\"olivia@example.com\",\"unknown@example.com\"]}'\n  Add contacts by Kirora id:\n    $ kirora lists contacts add <id> -d '{\"contactIds\":[\"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/addListContacts\n"
      },
      {
        "action": "contacts delete",
        "operationId": "deleteListContacts",
        "method": "POST",
        "path": "/v1/lists/{id}/contacts/delete",
        "summary": "Delete contacts from a list",
        "details": "Takes up to 500 contacts out of a list in one batch; the contacts themselves are kept. A POST, since some proxies drop the body of a DELETE. See [Contacts](https://kirora.io/docs/api/contacts#delete-contacts-from-a-list).",
        "scope": "lists:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "destructive": true,
        "help": "\nThe body (--data) is one of:\n  { contactIds* }\n  { externalIds* }\n  { emails* }\n\nExamples:\n  Take contacts out by your own id:\n    $ kirora lists contacts delete <id> -d '{\"externalIds\":[\"customer-4821\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/deleteListContacts\n"
      },
      {
        "action": "create",
        "operationId": "createList",
        "method": "POST",
        "path": "/v1/lists",
        "summary": "Create a list",
        "details": "Creates a static list: membership is explicit, unlike a segment, which is evaluated from rules. Names are unique within the workspace, ignoring case: \"VIP\" and \"vip\" are one list (409 `ALREADY_EXISTS`). See [Contacts](https://kirora.io/docs/api/contacts#create-a-list).",
        "scope": "lists:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Unique within the workspace, ignoring case.",
            "required": true
          },
          {
            "name": "description",
            "flag": "description",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  A static list:\n    $ kirora lists create -d '{\"name\":\"Newsletter\",\"description\":\"Everyone who wants the monthly newsletter\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/createList\n"
      },
      {
        "action": "delete",
        "operationId": "deleteList",
        "method": "DELETE",
        "path": "/v1/lists/{id}",
        "summary": "Delete a list",
        "details": "Deletes a list and its membership records; the contacts are kept. Refused while a campaign, form, goal, journey or segment still uses it. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-list).",
        "scope": "lists:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteList\n"
      },
      {
        "action": "get",
        "operationId": "getList",
        "method": "GET",
        "path": "/v1/lists/{id}",
        "summary": "Retrieve a list",
        "details": "Returns one list. Its members are read with `GET /v1/contacts?listId=`, which takes the same filters and pages as any contact list. See [Contacts](https://kirora.io/docs/api/contacts#retrieve-a-list).",
        "scope": "lists:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getList\n"
      },
      {
        "action": "list",
        "operationId": "listLists",
        "method": "GET",
        "path": "/v1/lists",
        "summary": "List lists",
        "details": "Returns lists in this workspace. Results are cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it comes back `null`. The cursor is opaque — do not construct or parse one. See [Contacts](https://kirora.io/docs/api/contacts#list-lists).",
        "scope": "lists:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the list's name, ignoring case."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listLists\n"
      },
      {
        "action": "update",
        "operationId": "updateList",
        "method": "PATCH",
        "path": "/v1/lists/{id}",
        "summary": "Update a list",
        "details": "Renames a list or changes its description. Membership is managed through the member operations, not here. See [Contacts](https://kirora.io/docs/api/contacts#update-a-list).",
        "scope": "lists:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Unique within the workspace, ignoring case."
          },
          {
            "name": "description",
            "flag": "description",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true
          }
        ],
        "help": "\nExamples:\n  Rename a list:\n    $ kirora lists update <id> -d '{\"name\":\"Monthly newsletter\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateList\n"
      },
      {
        "action": "usage",
        "operationId": "getListUsage",
        "method": "GET",
        "path": "/v1/lists/{id}/usage",
        "summary": "Retrieve a list's usage",
        "details": "Returns what names the list: campaigns, forms, goals, journeys, segments, templates and shared blocks, up to 50 of each. Shows what blocks deleting it. See [Contacts](https://kirora.io/docs/api/contacts#retrieve-a-lists-usage).",
        "scope": "lists:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getListUsage\n"
      }
    ]
  },
  {
    "name": "me",
    "description": "These operations return the calling API key, its scopes and its workspace.",
    "operations": [
      {
        "action": "get",
        "operationId": "getMe",
        "method": "GET",
        "path": "/v1/me",
        "summary": "Retrieve the current API key",
        "details": "Returns the calling API key and the workspace it acts in, which makes it a handy connection test. See [Authentication](https://kirora.io/docs/api/reference/authentication#retrieve-the-current-api-key).",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getMe\n"
      }
    ]
  },
  {
    "name": "messages",
    "description": "The message log holds every message Kirora sent or tried to send, from campaigns, journeys and transactional sends, with what became of it.",
    "operations": [
      {
        "action": "content",
        "operationId": "getMessageContent",
        "method": "GET",
        "path": "/v1/messages/{id}/content",
        "summary": "Retrieve a message's content",
        "details": "Returns the content of a transactional send as it was accepted, with merge tags unrendered. See [Message log and exports](https://kirora.io/docs/api/messages#retrieve-a-messages-content).",
        "scope": "messages:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getMessageContent\n"
      },
      {
        "action": "deliveries",
        "operationId": "listMessageDeliveries",
        "method": "GET",
        "path": "/v1/messages/{id}/deliveries",
        "summary": "List a push message's deliveries",
        "details": "Lists what each device reported for one push message, one delivery per device. See [Push notifications](https://kirora.io/docs/api/push#list-a-push-messages-deliveries).",
        "scope": "messages:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listMessageDeliveries\n"
      },
      {
        "action": "exports create",
        "operationId": "createMessageExport",
        "method": "POST",
        "path": "/v1/messages/exports",
        "summary": "Export sent messages as CSV",
        "details": "Queues a CSV export of the message log, filtered the same way as listing messages. See [Message log and exports](https://kirora.io/docs/api/messages#export-sent-messages-as-csv).",
        "scope": "messages:read",
        "query": [],
        "body": [
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "queued",
              "sending",
              "skipped",
              "sent",
              "failed",
              "delivered",
              "bounced",
              "complained"
            ],
            "description": "Only messages in this status."
          },
          {
            "name": "channel",
            "flag": "channel",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "email",
              "push",
              "sms"
            ],
            "description": "Only messages on this channel."
          },
          {
            "name": "recipient",
            "flag": "recipient",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The exact address the message went to."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the recipient's email address or name, matched against the contact the message went to."
          },
          {
            "name": "messageType",
            "flag": "message-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "marketing",
              "transactional"
            ],
            "description": "Only messages of this type: `marketing` or `transactional`.",
            "alias": "messageType"
          },
          {
            "name": "campaignId",
            "flag": "campaign-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only messages from this campaign.",
            "alias": "campaignId"
          },
          {
            "name": "journeyId",
            "flag": "journey-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only messages from this journey.",
            "alias": "journeyId"
          },
          {
            "name": "stepId",
            "flag": "step-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "With `journeyId`, only messages from the journey's step with this id, in every version of its steps.",
            "alias": "stepId"
          },
          {
            "name": "templateId",
            "flag": "template-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only transactional sends from this stored template; no other message records one.",
            "alias": "templateId"
          },
          {
            "name": "correlationId",
            "flag": "correlation-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only the transactional sends that carried this `correlationId`.",
            "alias": "correlationId"
          },
          {
            "name": "createdAfter",
            "flag": "created-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages accepted at or after this time (inclusive).",
            "alias": "createdAfter"
          },
          {
            "name": "createdBefore",
            "flag": "created-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages accepted before this time (exclusive).",
            "alias": "createdBefore"
          },
          {
            "name": "countedAfter",
            "flag": "counted-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages the send reports count at or after this time (inclusive).",
            "alias": "countedAfter"
          },
          {
            "name": "countedBefore",
            "flag": "counted-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages the send reports count before this time (exclusive), in the same sense.",
            "alias": "countedBefore"
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  Export this month’s marketing email:\n    $ kirora messages exports create -d '{\"channel\":\"email\",\"messageType\":\"marketing\",\"createdAfter\":\"2026-10-01T00:00:00.000Z\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/createMessageExport\n"
      },
      {
        "action": "exports download",
        "operationId": "downloadMessageExport",
        "method": "GET",
        "path": "/v1/messages/exports/{id}/download",
        "summary": "Download a message export",
        "details": "Downloads a ready export as a CSV file, one row per message, newest first. Returns `409 EXPORT_UNAVAILABLE` until the export is ready and `410 EXPORT_UNAVAILABLE` once it has expired. See [Message log and exports](https://kirora.io/docs/api/messages#download-a-message-export).",
        "scope": "messages:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "responseType": "text/csv",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/downloadMessageExport\n"
      },
      {
        "action": "exports get",
        "operationId": "getMessageExport",
        "method": "GET",
        "path": "/v1/messages/exports/{id}",
        "summary": "Retrieve a message export",
        "details": "Returns the progress of a message export, from `queued` to `ready`. See [Message log and exports](https://kirora.io/docs/api/messages#retrieve-a-message-export).",
        "scope": "messages:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getMessageExport\n"
      },
      {
        "action": "get",
        "operationId": "getMessage",
        "method": "GET",
        "path": "/v1/messages/{id}",
        "summary": "Retrieve an outbound message",
        "details": "Returns any outbound message in the message log, whatever its source and status, as the log lists it. See [Message log and exports](https://kirora.io/docs/api/messages#retrieve-an-outbound-message).",
        "scope": "messages:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getMessage\n"
      },
      {
        "action": "list",
        "operationId": "listMessages",
        "method": "GET",
        "path": "/v1/messages",
        "summary": "List outbound messages",
        "details": "Lists the workspace message log, one row per outbound message from campaigns, journeys and transactional sends, newest first. See [Message log and exports](https://kirora.io/docs/api/messages#list-outbound-messages).",
        "scope": "messages:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "queued",
              "sending",
              "skipped",
              "sent",
              "failed",
              "delivered",
              "bounced",
              "complained"
            ],
            "description": "Only messages in this status."
          },
          {
            "name": "channel",
            "flag": "channel",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "email",
              "push",
              "sms"
            ],
            "description": "Only messages on this channel."
          },
          {
            "name": "recipient",
            "flag": "recipient",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The exact address the message went to."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the recipient's email address or name, matched against the contact the message went to."
          },
          {
            "name": "messageType",
            "flag": "message-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "marketing",
              "transactional"
            ],
            "description": "Only messages of this type: `marketing` or `transactional`.",
            "alias": "messageType"
          },
          {
            "name": "campaignId",
            "flag": "campaign-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only messages from this campaign.",
            "alias": "campaignId"
          },
          {
            "name": "journeyId",
            "flag": "journey-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only messages from this journey.",
            "alias": "journeyId"
          },
          {
            "name": "stepId",
            "flag": "step-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "With `journeyId`, only messages from the journey's step with this id, in every version of its steps.",
            "alias": "stepId"
          },
          {
            "name": "templateId",
            "flag": "template-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only transactional sends from this stored template; no other message records one.",
            "alias": "templateId"
          },
          {
            "name": "correlationId",
            "flag": "correlation-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only the transactional sends that carried this `correlationId`.",
            "alias": "correlationId"
          },
          {
            "name": "sent",
            "flag": "sent",
            "kind": "boolean",
            "description": "`true`: handed to the provider, whatever happened after; `false`: never sent (queued, failed before sending or skipped)."
          },
          {
            "name": "delivered",
            "flag": "delivered",
            "kind": "boolean",
            "description": "`true`: delivery was confirmed, even if a complaint or bounce came later; `false`: never confirmed."
          },
          {
            "name": "bounced",
            "flag": "bounced",
            "kind": "boolean",
            "description": "`true`: a hard bounce was recorded, even if a complaint came later; `false`: none. A test send's acted-out bounce is no recorded bounce."
          },
          {
            "name": "complained",
            "flag": "complained",
            "kind": "boolean",
            "description": "`true`: a complaint was recorded; `false`: none. A test send's acted-out complaint is no recorded complaint."
          },
          {
            "name": "opened",
            "flag": "opened",
            "kind": "boolean",
            "description": "`true`: opened (or clicked) at least once; `false`: never."
          },
          {
            "name": "clicked",
            "flag": "clicked",
            "kind": "boolean",
            "description": "`true`: a link clicked at least once; `false`: never."
          },
          {
            "name": "createdAfter",
            "flag": "created-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages accepted at or after this time (inclusive).",
            "alias": "createdAfter"
          },
          {
            "name": "createdBefore",
            "flag": "created-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages accepted before this time (exclusive).",
            "alias": "createdBefore"
          },
          {
            "name": "countedAfter",
            "flag": "counted-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages the send reports count at or after this time (inclusive).",
            "alias": "countedAfter"
          },
          {
            "name": "countedBefore",
            "flag": "counted-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only messages the send reports count before this time (exclusive), in the same sense.",
            "alias": "countedBefore"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listMessages\n"
      }
    ]
  },
  {
    "name": "push-projects",
    "description": "A push project is a product whose iOS, Android and web apps receive push, with whether each can send.",
    "operations": [
      {
        "action": "list",
        "operationId": "listPushProjects",
        "method": "GET",
        "path": "/v1/push-projects",
        "summary": "List push projects",
        "details": "Lists the workspace's push projects, each grouping the iOS, Android and web apps of one product. See [Push notifications](https://kirora.io/docs/api/push#list-push-projects).",
        "scope": "push:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listPushProjects\n"
      }
    ]
  },
  {
    "name": "reports",
    "description": "Reports show how sending performs: the workspace overview, a comparison of campaigns, transactional delivery and conversion funnels.",
    "operations": [
      {
        "action": "campaigns",
        "operationId": "listCampaignReports",
        "method": "GET",
        "path": "/v1/reports/campaigns",
        "summary": "List campaign reports",
        "details": "Lists campaign performance over a window, one row per campaign with a marketing message in it. See [Reports](https://kirora.io/docs/api/reports#list-campaign-reports).",
        "scope": "reports:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          },
          {
            "name": "sort",
            "flag": "sort",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "firstAttemptedAt",
              "sent",
              "openRate",
              "clickRate",
              "bounceRate",
              "unsubscribeRate",
              "conversions",
              "-firstAttemptedAt",
              "-sent",
              "-openRate",
              "-clickRate",
              "-bounceRate",
              "-unsubscribeRate",
              "-conversions"
            ],
            "description": "A field ascending, or `-field` descending. Rates with no denominator sort last."
          },
          {
            "name": "tag",
            "flag": "tag",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only campaigns carrying this tag, its name matched without case: \"everything tagged Black Friday\"."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listCampaignReports\n"
      },
      {
        "action": "funnel",
        "operationId": "getFunnelReport",
        "method": "POST",
        "path": "/v1/reports/funnel",
        "summary": "Retrieve a funnel report",
        "details": "Counts the contacts who did each step's event, in order. See [Reports](https://kirora.io/docs/api/reports#retrieve-a-funnel-report).",
        "scope": "reports:read",
        "query": [],
        "body": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          },
          {
            "name": "breakdownLimit",
            "flag": "breakdown-limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many breakdown values to list: 1 to 50, 10 by default.",
            "alias": "breakdownLimit"
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  steps*            list of { eventName*, where }\n                    The events, in order.\n  conversionWindow  { value*, unit*: \"seconds\" | \"minutes\" | \"hours\" | \"days\" }\n                    How long after the first step a contact has to finish the rest: 1 minute to 90 days. Default: {\"value\":7,\"unit\":\"days\"}.\n  breakdown         one of { by*: \"eventProperty\", property* } | { by*: \"country\" } | { by*: \"attribute\", key* } | { by*: \"segment\", segmentId* }\n                    Splits every step by a value: a property of the contact's first matching first-step event, or something of the contact's.\n\nExamples:\n  Cart to order:\n    $ kirora reports funnel -d '{\"from\":\"2026-09-01\",\"to\":\"2026-10-01\",\"steps\":[{\"eventName\":\"Cart Abandoned\"},{\"eventName\":\"Order Completed\",\"where\":[{\"property\":\"total\",\"operator\":\"gte\",\"value\":\"20\"}]}],\"conversionWindow\":{\"value\":7,\"unit\":\"days\"}}'\n\nAPI reference: https://kirora.io/docs/api/reference/getFunnelReport\n"
      },
      {
        "action": "overview",
        "operationId": "getOverviewReport",
        "method": "GET",
        "path": "/v1/reports/overview",
        "summary": "Retrieve the performance overview",
        "details": "Returns how the workspace did in a window for email, push and SMS, each against the period before. See [Reports](https://kirora.io/docs/api/reports#retrieve-the-performance-overview).",
        "scope": "reports:read",
        "query": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          },
          {
            "name": "tag",
            "flag": "tag",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only email, push, SMS and conversions from campaigns and journeys carrying this tag."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getOverviewReport\n"
      },
      {
        "action": "rfm",
        "operationId": "getRfmSummary",
        "method": "GET",
        "path": "/v1/reports/rfm",
        "summary": "Retrieve the RFM summary",
        "details": "Returns how many customers were scored into RFM groups, how many each group holds, and when scoring last ran. See [Reports](https://kirora.io/docs/api/reports#retrieve-the-rfm-summary).",
        "scope": "reports:read",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getRfmSummary\n"
      },
      {
        "action": "transactional",
        "operationId": "getTransactionalReport",
        "method": "GET",
        "path": "/v1/reports/transactional",
        "summary": "Retrieve transactional delivery statistics",
        "details": "Returns transactional delivery statistics, per channel and for all channels together, by the day each message was sent. See [Reports](https://kirora.io/docs/api/reports#retrieve-transactional-delivery-statistics).",
        "scope": "reports:read",
        "query": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getTransactionalReport\n"
      },
      {
        "action": "transactional-messages",
        "operationId": "listTransactionalMessageReports",
        "method": "GET",
        "path": "/v1/reports/transactional/messages",
        "summary": "List transactional sends by template",
        "details": "Lists transactional sends in the window grouped by the stored template each used, most sent first. See [Reports](https://kirora.io/docs/api/reports#list-transactional-sends-by-template).",
        "scope": "reports:read",
        "query": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listTransactionalMessageReports\n"
      }
    ]
  },
  {
    "name": "segments",
    "description": "A segment is an audience described by rules, such as \"ordered twice in 90 days\", evaluated when it is used.",
    "operations": [
      {
        "action": "contacts",
        "operationId": "listSegmentContacts",
        "method": "GET",
        "path": "/v1/segments/{id}/contacts",
        "summary": "List contacts in a segment",
        "details": "Evaluates a saved segment now and returns the matching contacts, who a send would reach. See [Segments](https://kirora.io/docs/api/segments#list-contacts-in-a-segment).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSegmentContacts\n"
      },
      {
        "action": "create",
        "operationId": "createSegment",
        "method": "POST",
        "path": "/v1/segments",
        "summary": "Create a segment",
        "details": "Creates a segment, an audience defined by rules. A send evaluates the rules live. See [Segments](https://kirora.io/docs/api/segments#create-a-segment).",
        "scope": "segments:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Unique within the workspace.",
            "required": true
          },
          {
            "name": "description",
            "flag": "description",
            "kind": "string",
            "placeholder": "<value>",
            "description": "What the segment is for, up to 1,000 characters; `null` clears it.",
            "nullable": true
          },
          {
            "name": "tags",
            "flag": "tags",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Tag names, up to 20, matched without case; a tag the workspace lacks is created. On update, replaces the tags whole: `[]` removes them all."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  rules*  one of { all* } | { any* }\n\nExamples:\n  Newsletter members with no order in 90 days:\n    $ kirora segments create -d '{\"name\":\"Lapsed customers\",\"description\":\"Newsletter readers who have not ordered in 90 days, for the win-back offer\",\"rules\":{\"all\":[{\"type\":\"event\",\"name\":\"Order Completed\",\"count\":{\"operator\":\"equals\",\"value\":0},\"within\":{\"value\":90,\"unit\":\"days\"}},{\"type\":\"list\",\"listIds\":[\"0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e\"],\"member\":true}]},\"tags\":[\"Win-back\"]}'\n  Nested rules: premium customers with a phone, or anyone who clicked:\n    $ kirora segments create -d '{\"name\":\"Engaged or premium\",\"rules\":{\"any\":[{\"all\":[{\"type\":\"contact\",\"field\":\"phone\",\"operator\":\"exists\"},{\"type\":\"attribute\",\"field\":\"attributes.plan\",\"operator\":\"equals\",\"value\":\"premium\"}]},{\"type\":\"activity\",\"activity\":\"clicked\",\"within\":{\"value\":30,\"unit\":\"days\"}}]}}'\n\nAPI reference: https://kirora.io/docs/api/reference/createSegment\n"
      },
      {
        "action": "delete",
        "operationId": "deleteSegment",
        "method": "DELETE",
        "path": "/v1/segments/{id}",
        "summary": "Delete a segment",
        "details": "Deletes a segment definition; the contacts it matched are not affected. See [Segments](https://kirora.io/docs/api/segments#delete-a-segment).",
        "scope": "segments:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteSegment\n"
      },
      {
        "action": "get",
        "operationId": "getSegment",
        "method": "GET",
        "path": "/v1/segments/{id}",
        "summary": "Retrieve a segment",
        "details": "Returns one segment including its rule tree and `memberCount`, the size of its stored membership as last evaluated in the background. See [Segments](https://kirora.io/docs/api/segments#retrieve-a-segment).",
        "scope": "segments:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSegment\n"
      },
      {
        "action": "list",
        "operationId": "listSegments",
        "method": "GET",
        "path": "/v1/segments",
        "summary": "List segments",
        "details": "Lists the segments in this workspace, newest first unless `sort` says otherwise. See [Segments](https://kirora.io/docs/api/segments#list-segments).",
        "scope": "segments:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the segment's name, ignoring case."
          },
          {
            "name": "tag",
            "flag": "tag",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only items carrying this tag, its name matched without case."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSegments\n"
      },
      {
        "action": "membership-changes",
        "operationId": "listSegmentMembershipChanges",
        "method": "GET",
        "path": "/v1/segments/{id}/membership-changes",
        "summary": "List who joined or left a segment on a day",
        "details": "Lists the contacts who joined or left a segment on a day, newest first. See [Segments](https://kirora.io/docs/api/segments#list-who-joined-or-left-a-segment-on-a-day).",
        "scope": "contacts:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "change",
            "flag": "change",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "joined",
              "left"
            ],
            "description": "Who joined (`joined`) or left (`left`) the segment.",
            "required": true
          },
          {
            "name": "day",
            "flag": "day",
            "kind": "string",
            "placeholder": "<date>",
            "description": "The day, `YYYY-MM-DD` in the workspace timezone.",
            "required": true
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSegmentMembershipChanges\n"
      },
      {
        "action": "preview",
        "operationId": "previewSegment",
        "method": "POST",
        "path": "/v1/segments/preview",
        "summary": "Preview segment rules",
        "details": "Evaluates a rule tree that has not been saved and returns how many contacts it would match. See [Segments](https://kirora.io/docs/api/segments#preview-segment-rules).",
        "scope": "segments:read",
        "query": [],
        "body": [],
        "help": "\nBody fields only --data can carry (* required):\n  rules*  one of { all* } | { any* }\n          The unsaved rule tree to evaluate.\n\nExamples:\n  Count a rule tree before saving it:\n    $ kirora segments preview -d '{\"rules\":{\"all\":[{\"type\":\"event\",\"name\":\"Order Completed\",\"count\":{\"operator\":\"equals\",\"value\":0},\"within\":{\"value\":90,\"unit\":\"days\"}},{\"type\":\"list\",\"listIds\":[\"0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e\"],\"member\":true}]}}'\n\nAPI reference: https://kirora.io/docs/api/reference/previewSegment\n"
      },
      {
        "action": "size-history",
        "operationId": "getSegmentSizeHistory",
        "method": "GET",
        "path": "/v1/segments/{id}/size-history",
        "summary": "Retrieve a segment's size history",
        "details": "Returns the segment's size for each day in the report window. See [Segments](https://kirora.io/docs/api/segments#retrieve-a-segments-size-history).",
        "scope": "segments:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "from",
            "flag": "from",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "Start of the window, inclusive: a date-time on a quarter hour (`…T18:30:00Z`), or a date meaning the start of that day in the workspace timezone."
          },
          {
            "name": "to",
            "flag": "to",
            "kind": "string",
            "placeholder": "<date|date-time>",
            "description": "End of the window, exclusive, in the same forms."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSegmentSizeHistory\n"
      },
      {
        "action": "update",
        "operationId": "updateSegment",
        "method": "PATCH",
        "path": "/v1/segments/{id}",
        "summary": "Update a segment",
        "details": "Replaces a segment's rules, renames it or changes its description. See [Segments](https://kirora.io/docs/api/segments#update-a-segment).",
        "scope": "segments:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Unique within the workspace."
          },
          {
            "name": "description",
            "flag": "description",
            "kind": "string",
            "placeholder": "<value>",
            "description": "What the segment is for, up to 1,000 characters; `null` clears it.",
            "nullable": true
          },
          {
            "name": "tags",
            "flag": "tags",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Tag names, up to 20, matched without case; a tag the workspace lacks is created. On update, replaces the tags whole: `[]` removes them all."
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  rules  one of { all* } | { any* }\n         Replaces the whole rule tree.\n\nExamples:\n  Widen the window to 180 days:\n    $ kirora segments update <id> -d '{\"rules\":{\"all\":[{\"type\":\"event\",\"name\":\"Order Completed\",\"count\":{\"operator\":\"equals\",\"value\":0},\"within\":{\"value\":180,\"unit\":\"days\"}},{\"type\":\"list\",\"listIds\":[\"0192f3a2-1b3c-7e5d-8a21-4f6a7b8c9d0e\"],\"member\":true}]}}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateSegment\n"
      },
      {
        "action": "usage",
        "operationId": "getSegmentUsage",
        "method": "GET",
        "path": "/v1/segments/{id}/usage",
        "summary": "Retrieve a segment's usage",
        "details": "Returns the campaigns, journeys and other segments that use a segment. See [Segments](https://kirora.io/docs/api/segments#retrieve-a-segments-usage).",
        "scope": "segments:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSegmentUsage\n"
      }
    ]
  },
  {
    "name": "senders",
    "description": "A sender is a From address the workspace has saved, on one of its sending domains, with one default that new emails start with.",
    "operations": [
      {
        "action": "list",
        "operationId": "listSenders",
        "method": "GET",
        "path": "/v1/senders",
        "summary": "List senders",
        "details": "Lists the workspace's saved From addresses, the default first, so an integration can pick one that can send. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-senders).",
        "scope": "domains:read",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSenders\n"
      }
    ]
  },
  {
    "name": "sending-domains",
    "description": "A sending domain is a domain your email is sent from, with the DNS records that prove you own it.",
    "operations": [
      {
        "action": "check",
        "operationId": "checkSendingDomain",
        "method": "POST",
        "path": "/v1/sending-domains/{id}/check",
        "summary": "Check a sending domain",
        "details": "Re-reads DNS and updates the domain's `status`, `checks` and each record's `matches` and `reason`. Call this after publishing the records; while DNS propagates, the first check can find nothing yet. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#check-a-sending-domain).",
        "scope": "domains:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/checkSendingDomain\n"
      },
      {
        "action": "create",
        "operationId": "createSendingDomain",
        "method": "POST",
        "path": "/v1/sending-domains",
        "summary": "Add a sending domain",
        "details": "Registers a domain to send from and returns the DNS records to publish. It cannot send until `status` is `verified`. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#add-a-sending-domain).",
        "scope": "domains:write",
        "query": [],
        "body": [
          {
            "name": "domain",
            "flag": "domain",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The domain to send from, such as `mail.example.com`. A Unicode name is stored in its punycode form.",
            "required": true
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  Register a subdomain to send from:\n    $ kirora sending-domains create -d '{\"domain\":\"mail.acme-shop.com\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/createSendingDomain\n"
      },
      {
        "action": "delete",
        "operationId": "deleteSendingDomain",
        "method": "DELETE",
        "path": "/v1/sending-domains/{id}",
        "summary": "Delete a sending domain",
        "details": "Removes a sending domain. Refused with 409 `IN_USE` while a campaign, journey, template or the default sender still uses it. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#delete-a-sending-domain).",
        "scope": "domains:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteSendingDomain\n"
      },
      {
        "action": "get",
        "operationId": "getSendingDomain",
        "method": "GET",
        "path": "/v1/sending-domains/{id}",
        "summary": "Retrieve a sending domain",
        "details": "Returns one domain, its `status`, and the DNS records it expects with whether each was found. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-a-sending-domain).",
        "scope": "domains:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSendingDomain\n"
      },
      {
        "action": "list",
        "operationId": "listSendingDomains",
        "method": "GET",
        "path": "/v1/sending-domains",
        "summary": "List sending domains",
        "details": "Returns the sending domains in this workspace with each one's `status`. Results are cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it comes back `null`. The cursor is opaque — do not construct or parse one. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-sending-domains).",
        "scope": "domains:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSendingDomains\n"
      },
      {
        "action": "request-review",
        "operationId": "requestSendingDomainReview",
        "method": "POST",
        "path": "/v1/sending-domains/{id}/review",
        "summary": "Ask for a sending domain review again",
        "details": "Asks Kirora to review a declined sending domain again, once you have changed what its `review.declineReason` names. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#ask-for-a-sending-domain-review-again).",
        "scope": "domains:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/requestSendingDomainReview\n"
      },
      {
        "action": "usage",
        "operationId": "getSendingDomainUsage",
        "method": "GET",
        "path": "/v1/sending-domains/{id}/usage",
        "summary": "Retrieve a sending domain's usage",
        "details": "Lists the campaigns, journeys, templates and default sender that use this domain, which deleting it is refused for. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-a-sending-domains-usage).",
        "scope": "domains:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSendingDomainUsage\n"
      }
    ]
  },
  {
    "name": "shared-blocks",
    "description": "A shared block is a block kept once and placed in many templates, such as a footer or a product card.",
    "operations": [
      {
        "action": "create",
        "operationId": "createSharedBlock",
        "method": "POST",
        "path": "/v1/shared-blocks",
        "summary": "Create a shared block",
        "details": "Creates a shared block, such as a footer or product card, to place in many emails. See [Templates](https://kirora.io/docs/api/templates#create-a-shared-block).",
        "scope": "templates:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "required": true
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  blocks*  list of one of { id*, type*: \"header\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, width, align: \"left\" | \"center\" | \"right\", href } | { id*, type*: \"heading\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, size: \"28px\" | \"22px\" | \"18px\", align: \"left\" | \"center\" | \"right\", weight: \"regular\" | \"bold\" } | { id*, type*: \"text\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"image\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, width, align: \"left\" | \"center\" | \"right\", href } | { id*, type*: \"button\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, href, align: \"left\" | \"center\" | \"right\", fullWidth, color, buttonStyle: \"solid\" | \"outline\" } | { id*, type*: \"divider\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", thickness, color, lineStyle: \"solid\" | \"dashed\" | \"dotted\", width: \"100%\" | \"75%\" | \"50%\" | \"25%\", align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"spacer\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", size } | { id*, type*: \"columns\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", widths, valign: \"top\" | \"middle\" | \"bottom\", stackOnMobile, columns* } | { id*, type*: \"columns3\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", widths, valign: \"top\" | \"middle\" | \"bottom\", stackOnMobile, columns* } | { id*, type*: \"imagetext\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, text, side: \"left\" | \"right\" } | { id*, type*: \"imagegroup\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", count: one of 2 | 3, images } | { id*, type*: \"boxed\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"quote\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, text2 } | { id*, type*: \"list\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text } | { id*, type*: \"product\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", weight: \"regular\" | \"bold\", text, text2, desc, href, src, alt } | { id*, type*: \"video\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, text, href } | { id*, type*: \"social\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", align: \"left\" | \"center\" | \"right\", links, display: \"icons\" | \"both\" | \"text\", iconStyle: \"color\" | \"dark\" | \"light\" } | { id*, type*: \"menu\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", links, align: \"left\" | \"center\" | \"right\", separator: \"none\" | \"bar\" | \"dot\" } | { id*, type*: \"html\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text } | { id*, type*: \"section\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", backgroundImage, blocks* } | { id*, type*: \"footer\", style, text, locked: true, align: \"left\" | \"center\" | \"right\", unsubscribeLink, unsubscribeLabel } | { id*, type*: \"repeat\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", list*, limit, blocks* } | { id*, type*: \"shared\", style, visibleIfPresent, showOn: \"mobile\" | \"desktop\", sharedBlockId*, override }\n           The blocks, rendered top to bottom: at most 200 across the tree and five levels.\n\nExamples:\n  A footer note to reuse across emails:\n    $ kirora shared-blocks create -d '{\"name\":\"Footer note\",\"blocks\":[{\"id\":\"footer-note\",\"type\":\"text\",\"text\":\"Juniper Kitchen, 12 Market Street, London. Questions? Reply to this email.\",\"align\":\"center\"}]}'\n\nAPI reference: https://kirora.io/docs/api/reference/createSharedBlock\n"
      },
      {
        "action": "delete",
        "operationId": "deleteSharedBlock",
        "method": "DELETE",
        "path": "/v1/shared-blocks/{id}",
        "summary": "Delete a shared block",
        "details": "Deletes a shared block. Refused with 409 `IN_USE` while a template, campaign, journey or the brand kit uses it. See [Templates](https://kirora.io/docs/api/templates#delete-a-shared-block).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteSharedBlock\n"
      },
      {
        "action": "get",
        "operationId": "getSharedBlock",
        "method": "GET",
        "path": "/v1/shared-blocks/{id}",
        "summary": "Retrieve a shared block",
        "details": "Returns one shared block with its content. See [Templates](https://kirora.io/docs/api/templates#retrieve-a-shared-block).",
        "scope": "templates:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSharedBlock\n"
      },
      {
        "action": "list",
        "operationId": "listSharedBlocks",
        "method": "GET",
        "path": "/v1/shared-blocks",
        "summary": "List shared blocks",
        "details": "Lists the workspace's shared blocks, such as a footer or product card, without their content. See [Templates](https://kirora.io/docs/api/templates#list-shared-blocks).",
        "scope": "templates:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSharedBlocks\n"
      },
      {
        "action": "update",
        "operationId": "updateSharedBlock",
        "method": "PATCH",
        "path": "/v1/shared-blocks/{id}",
        "summary": "Update a shared block",
        "details": "Renames a shared block or replaces its content. Live emails keep the content they froze. See [Templates](https://kirora.io/docs/api/templates#update-a-shared-block).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>"
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  blocks  list of one of { id*, type*: \"header\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, width, align: \"left\" | \"center\" | \"right\", href } | { id*, type*: \"heading\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, size: \"28px\" | \"22px\" | \"18px\", align: \"left\" | \"center\" | \"right\", weight: \"regular\" | \"bold\" } | { id*, type*: \"text\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"image\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, width, align: \"left\" | \"center\" | \"right\", href } | { id*, type*: \"button\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, href, align: \"left\" | \"center\" | \"right\", fullWidth, color, buttonStyle: \"solid\" | \"outline\" } | { id*, type*: \"divider\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", thickness, color, lineStyle: \"solid\" | \"dashed\" | \"dotted\", width: \"100%\" | \"75%\" | \"50%\" | \"25%\", align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"spacer\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", size } | { id*, type*: \"columns\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", widths, valign: \"top\" | \"middle\" | \"bottom\", stackOnMobile, columns* } | { id*, type*: \"columns3\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", widths, valign: \"top\" | \"middle\" | \"bottom\", stackOnMobile, columns* } | { id*, type*: \"imagetext\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, text, side: \"left\" | \"right\" } | { id*, type*: \"imagegroup\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", count: one of 2 | 3, images } | { id*, type*: \"boxed\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"quote\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, text2 } | { id*, type*: \"list\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text } | { id*, type*: \"product\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", weight: \"regular\" | \"bold\", text, text2, desc, href, src, alt } | { id*, type*: \"video\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, text, href } | { id*, type*: \"social\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", align: \"left\" | \"center\" | \"right\", links, display: \"icons\" | \"both\" | \"text\", iconStyle: \"color\" | \"dark\" | \"light\" } | { id*, type*: \"menu\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", links, align: \"left\" | \"center\" | \"right\", separator: \"none\" | \"bar\" | \"dot\" } | { id*, type*: \"html\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text } | { id*, type*: \"section\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", backgroundImage, blocks* } | { id*, type*: \"footer\", style, text, locked: true, align: \"left\" | \"center\" | \"right\", unsubscribeLink, unsubscribeLabel } | { id*, type*: \"repeat\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", list*, limit, blocks* } | { id*, type*: \"shared\", style, visibleIfPresent, showOn: \"mobile\" | \"desktop\", sharedBlockId*, override }\n          The blocks, rendered top to bottom: at most 200 across the tree and five levels.\n\nExamples:\n  Rename the block:\n    $ kirora shared-blocks update <id> -d '{\"name\":\"Store footer\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateSharedBlock\n"
      },
      {
        "action": "usage",
        "operationId": "getSharedBlockUsage",
        "method": "GET",
        "path": "/v1/shared-blocks/{id}/usage",
        "summary": "Retrieve a shared block's usage",
        "details": "Lists the templates, unsent campaigns and journeys not yet ended that place a shared block. See [Templates](https://kirora.io/docs/api/templates#retrieve-a-shared-blocks-usage).",
        "scope": "templates:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSharedBlockUsage\n"
      }
    ]
  },
  {
    "name": "sms-connections",
    "description": "An SMS connection is the workspace's own Twilio, Infobip or Termii account, which its SMS are sent through and paid for at the provider.",
    "operations": [
      {
        "action": "get",
        "operationId": "getSmsConnection",
        "method": "GET",
        "path": "/v1/sms-connections/{id}",
        "summary": "Retrieve an SMS connection",
        "details": "One connection, with the provider balance (read at most every 5 minutes) and, for Termii, whether a delivery report has arrived.",
        "scope": "sms:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSmsConnection\n"
      },
      {
        "action": "list",
        "operationId": "listSmsConnections",
        "method": "GET",
        "path": "/v1/sms-connections",
        "summary": "List SMS connections",
        "details": "The workspace's own Twilio, Infobip and Termii accounts it sends SMS through, with whether each is blocked (`credentials_refused` or `insufficient_funds`). Credentials are never returned; the callback URLs are returned to admins only.",
        "scope": "sms:read",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSmsConnections\n"
      }
    ]
  },
  {
    "name": "sms-sender-groups",
    "description": "An SMS sender is a number, short code, Messaging Service or sender ID of a connection, and a sender group picks one per destination country.",
    "operations": [
      {
        "action": "get",
        "operationId": "getSmsSenderGroup",
        "method": "GET",
        "path": "/v1/sms-sender-groups/{id}",
        "summary": "Retrieve an SMS sender group",
        "details": "One sender group: its members, the countries each serves, and its fallback member. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-an-sms-sender-group).",
        "scope": "sms:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSmsSenderGroup\n"
      },
      {
        "action": "list",
        "operationId": "listSmsSenderGroups",
        "method": "GET",
        "path": "/v1/sms-sender-groups",
        "summary": "List SMS sender groups",
        "details": "Groups a message names in `senderId` like a sender: each recipient gets the member for their phone's country, else the fallback member, else the message is skipped (`no_sender_for_country`). See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-sms-sender-groups).",
        "scope": "sms:read",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSmsSenderGroups\n"
      }
    ]
  },
  {
    "name": "sms-senders",
    "description": "An SMS sender is a number, short code, Messaging Service or sender ID of a connection, and a sender group picks one per destination country.",
    "operations": [
      {
        "action": "get",
        "operationId": "getSmsSender",
        "method": "GET",
        "path": "/v1/sms-senders/{id}",
        "summary": "Retrieve an SMS sender",
        "details": "One sender, with whether it can send and whether it acts on STOP. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-an-sms-sender).",
        "scope": "sms:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getSmsSender\n"
      },
      {
        "action": "list",
        "operationId": "listSmsSenders",
        "method": "GET",
        "path": "/v1/sms-senders",
        "summary": "List SMS senders",
        "details": "Lists the numbers, short codes, Messaging Services and sender IDs a message can name in `senderId`. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-sms-senders).",
        "scope": "sms:read",
        "query": [
          {
            "name": "hidden",
            "flag": "hidden",
            "kind": "boolean",
            "description": "true lists only hidden senders; unset lists those not hidden."
          }
        ],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSmsSenders\n"
      }
    ]
  },
  {
    "name": "suppressions",
    "description": "A suppression is a block on an email address, held whether or not a contact has it, with its reason.",
    "operations": [
      {
        "action": "add",
        "operationId": "addSuppressions",
        "method": "POST",
        "path": "/v1/suppressions",
        "summary": "Add suppressed email addresses or phones",
        "details": "Blocks email addresses and phones from SMS, for example opt-outs carried over from another platform. Nothing is sent to anyone. See [Contacts](https://kirora.io/docs/api/contacts#add-suppressed-email-addresses-or-phones).",
        "scope": "suppressions:write",
        "query": [],
        "body": [
          {
            "name": "emails",
            "flag": "emails",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Email addresses to block, up to 10,000; trimmed and lowercased."
          },
          {
            "name": "phones",
            "flag": "phones",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Phones to block from SMS, up to 10,000, in E.164; trimmed."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  Opt-outs carried over from another platform:\n    $ kirora suppressions add -d '{\"emails\":[\"optout@example.com\",\"Old.Customer@Example.com\",\"not-an-address\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/addSuppressions\n"
      },
      {
        "action": "delete",
        "operationId": "deleteSuppressions",
        "method": "POST",
        "path": "/v1/suppressions/delete",
        "summary": "Delete suppressed email addresses or phones",
        "details": "Unblocks email addresses and phones from SMS that you blocked yourself. Bounces, complaints and unsubscribes stay blocked. See [Contacts](https://kirora.io/docs/api/contacts#delete-suppressed-email-addresses-or-phones).",
        "scope": "suppressions:write",
        "query": [],
        "body": [
          {
            "name": "emails",
            "flag": "emails",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Email addresses to unblock, up to 100; trimmed and lowercased."
          },
          {
            "name": "phones",
            "flag": "phones",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Phones to unblock from SMS, up to 100, in E.164."
          }
        ],
        "idempotencyKey": "optional",
        "destructive": true,
        "help": "\nExamples:\n  Unblock addresses blocked by mistake:\n    $ kirora suppressions delete -d '{\"emails\":[\"optout@example.com\",\"bounced@example.com\",\"never@example.com\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/deleteSuppressions\n"
      },
      {
        "action": "list",
        "operationId": "listSuppressions",
        "method": "GET",
        "path": "/v1/suppressions",
        "summary": "List suppressed email addresses or phones",
        "details": "Lists the email addresses this workspace blocks, newest first, or with `channel=sms` the phones it blocks from SMS. See [Contacts](https://kirora.io/docs/api/contacts#list-suppressed-email-addresses-or-phones).",
        "scope": "suppressions:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "channel",
            "flag": "channel",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "email",
              "sms"
            ],
            "description": "The list to read: `email` addresses (the default) or `sms` phones."
          },
          {
            "name": "email",
            "flag": "email",
            "kind": "string",
            "placeholder": "<value>",
            "description": "One address, matched trimmed and without case: is it blocked? The `email` list only."
          },
          {
            "name": "phone",
            "flag": "phone",
            "kind": "string",
            "placeholder": "<value>",
            "description": "One phone, in E.164: is it blocked? The `sms` list only."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Case-insensitive part of the address or phone."
          },
          {
            "name": "reason",
            "flag": "reason",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "manual",
              "imported",
              "unsubscribed",
              "bounced",
              "complained",
              "complained_transactional"
            ],
            "description": "Only blocks with this reason."
          },
          {
            "name": "createdAfter",
            "flag": "created-after",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only blocks made at or after this time (inclusive).",
            "alias": "createdAfter"
          },
          {
            "name": "createdBefore",
            "flag": "created-before",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "Only blocks made before this time (exclusive).",
            "alias": "createdBefore"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listSuppressions\n"
      }
    ]
  },
  {
    "name": "tags",
    "description": "A tag is a label on campaigns, journeys, segments and templates, such as \"Black Friday\", for filtering lists and reports.",
    "operations": [
      {
        "action": "create",
        "operationId": "createTag",
        "method": "POST",
        "path": "/v1/tags",
        "summary": "Create a tag",
        "details": "Creates a tag ahead of use. Naming a tag on a campaign, journey, segment or template also creates it. See [Contacts](https://kirora.io/docs/api/contacts#create-a-tag).",
        "scope": "tags:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Unique within the workspace, ignoring case.",
            "required": true
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  Prepare a tag before tagging anything:\n    $ kirora tags create -d '{\"name\":\"Black Friday\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/createTag\n"
      },
      {
        "action": "delete",
        "operationId": "deleteTag",
        "method": "DELETE",
        "path": "/v1/tags/{id}",
        "summary": "Delete a tag",
        "details": "Deletes a tag and takes it off every item; the items themselves are kept. Refused while a rule names it. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-tag).",
        "scope": "tags:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteTag\n"
      },
      {
        "action": "list",
        "operationId": "listTags",
        "method": "GET",
        "path": "/v1/tags",
        "summary": "List tags",
        "details": "Lists the workspace's tags by name, each with how many campaigns, journeys, segments and templates carry it. See [Contacts](https://kirora.io/docs/api/contacts#list-tags).",
        "scope": "tags:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the tag's name, ignoring case: what a picker types."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listTags\n"
      },
      {
        "action": "merge",
        "operationId": "mergeTags",
        "method": "POST",
        "path": "/v1/tags/{id}/merge",
        "summary": "Merge a tag into another",
        "details": "Moves every item carrying this tag onto `targetTagId`, then deletes this tag, so two tags become one. See [Contacts](https://kirora.io/docs/api/contacts#merge-a-tag-into-another).",
        "scope": "tags:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "targetTagId",
            "flag": "target-tag-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "The tag that takes over every item, and survives the merge.",
            "required": true,
            "alias": "targetTagId"
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  Fold \"BF\" into \"Black Friday\":\n    $ kirora tags merge <id> -d '{\"targetTagId\":\"0192f3e0-1a2b-7c3d-8e4f-5a6b7c8d9e0f\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/mergeTags\n"
      },
      {
        "action": "update",
        "operationId": "updateTag",
        "method": "PATCH",
        "path": "/v1/tags/{id}",
        "summary": "Rename a tag",
        "details": "Renames the tag on every item that carries it. A name another tag holds, ignoring case, is refused with 409 `ALREADY_EXISTS`: merge the two instead. See [Contacts](https://kirora.io/docs/api/contacts#rename-a-tag).",
        "scope": "tags:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The new name; unique within the workspace, ignoring case.",
            "required": true
          }
        ],
        "help": "\nExamples:\n  Rename a tag everywhere it is used:\n    $ kirora tags update <id> -d '{\"name\":\"Black Friday 2026\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateTag\n"
      }
    ]
  },
  {
    "name": "templates",
    "description": "A template is a reusable email design: a document of blocks and a theme, saved as a draft and published as numbered versions.",
    "operations": [
      {
        "action": "create",
        "operationId": "createTemplate",
        "method": "POST",
        "path": "/v1/templates",
        "summary": "Create an email template",
        "details": "Creates a reusable email, as a block design or HTML, and publishes it as version 1 for transactional sends. See [Templates](https://kirora.io/docs/api/templates#create-an-email-template).",
        "scope": "templates:write",
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nThe body (--data) is one of:\n  { kind: \"design\", schemaVersion, blocks*, theme, language, name*, plainTextOverride, transactionalDefaults, translations, alias, tags }\n  { kind*: \"html\", html*, name*, plainTextOverride, transactionalDefaults, translations, alias, tags }\n\nExamples:\n  A monthly newsletter brought as HTML, kept as code:\n    $ kirora templates create -d '{\"kind\":\"html\",\"name\":\"Monthly newsletter\",\"html\":\"<!DOCTYPE html><html lang=\\\"en\\\"><head><meta charset=\\\"utf-8\\\"><style>p{font-family:Arial,sans-serif}</style></head><body><h1>The Acme Shop monthly</h1><p>Hi {{ contact.firstName | default: \\\"there\\\" }}, here is what is new.</p><p><a href=\\\"{{unsubscribe_url}}\\\">Unsubscribe</a></p></body></html>\"}'\n  A welcome email, created with an integration key: live as version 1:\n    $ kirora templates create -d '{\"name\":\"Welcome email\",\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Welcome to Acme Shop\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, thanks for joining. Your first order ships free.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Start shopping\",\"href\":\"https://acme-shop.com\"},{\"id\":\"store-footer\",\"type\":\"shared\",\"sharedBlockId\":\"0192f3d1-3c4d-7e5f-8a61-7c8d9e0f1a2b\"},{\"id\":\"footer\",\"type\":\"footer\",\"text\":\"{{ org.name }}\\n{{ org.address }}\",\"locked\":true}],\"theme\":{\"bodyFontFamily\":\"Arial, sans-serif\",\"headingFontFamily\":\"Georgia, serif\",\"cardBackgroundColor\":\"#ffffff\",\"canvasBackgroundColor\":\"#f4f1ec\",\"textColor\":\"#1f2933\",\"accentColor\":\"#b4461f\",\"linkColor\":\"#b4461f\",\"cardWidth\":\"600px\",\"cardBorderRadius\":\"6px\",\"buttonStyle\":\"solid\"},\"transactionalDefaults\":{\"subject\":\"Welcome to Acme Shop\",\"previewText\":\"Your first order ships free\",\"from\":\"Acme Shop <hello@mail.acme-shop.com>\",\"replyTo\":\"support@acme-shop.com\"},\"alias\":\"welcome\",\"tags\":[\"Onboarding\"]}'\n  The same email, created with an agent key: a draft until a person publishes it:\n    $ kirora templates create -d '{\"name\":\"Welcome email\",\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Welcome to Acme Shop\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, thanks for joining. Your first order ships free.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Start shopping\",\"href\":\"https://acme-shop.com\"},{\"id\":\"store-footer\",\"type\":\"shared\",\"sharedBlockId\":\"0192f3d1-3c4d-7e5f-8a61-7c8d9e0f1a2b\"},{\"id\":\"footer\",\"type\":\"footer\",\"text\":\"{{ org.name }}\\n{{ org.address }}\",\"locked\":true}],\"theme\":{\"bodyFontFamily\":\"Arial, sans-serif\",\"headingFontFamily\":\"Georgia, serif\",\"cardBackgroundColor\":\"#ffffff\",\"canvasBackgroundColor\":\"#f4f1ec\",\"textColor\":\"#1f2933\",\"accentColor\":\"#b4461f\",\"linkColor\":\"#b4461f\",\"cardWidth\":\"600px\",\"cardBorderRadius\":\"6px\",\"buttonStyle\":\"solid\"},\"transactionalDefaults\":{\"subject\":\"Welcome to Acme Shop\",\"previewText\":\"Your first order ships free\",\"from\":\"Acme Shop <hello@mail.acme-shop.com>\",\"replyTo\":\"support@acme-shop.com\"},\"alias\":\"welcome\",\"tags\":[\"Onboarding\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/createTemplate\n"
      },
      {
        "action": "delete",
        "operationId": "deleteTemplate",
        "method": "DELETE",
        "path": "/v1/templates/{id}",
        "summary": "Delete a template",
        "details": "Deletes a template and its versions. Transactional sends that name it fail with 404 afterwards. See [Templates](https://kirora.io/docs/api/templates#delete-a-template).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteTemplate\n"
      },
      {
        "action": "duplicate",
        "operationId": "duplicateTemplate",
        "method": "POST",
        "path": "/v1/templates/{id}/duplicate",
        "summary": "Duplicate a template",
        "details": "Copies a template's draft into a new template, published as version 1. See [Templates](https://kirora.io/docs/api/templates#duplicate-a-template).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The name of the copy; when omitted, \"Copy of\" the original's, with \" (2)\", \" (3)\"… if that is taken."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  A copy under a new name, live as version 1:\n    $ kirora templates duplicate <id> -d '{\"name\":\"Welcome email, spring\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/duplicateTemplate\n"
      },
      {
        "action": "gallery",
        "operationId": "getTemplateGallery",
        "method": "GET",
        "path": "/v1/templates/gallery",
        "summary": "List sample emails and theme presets",
        "details": "Lists finished sample emails and coordinated theme presets to start a template from. See [Templates](https://kirora.io/docs/api/templates#list-sample-emails-and-theme-presets).",
        "scope": "templates:read",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getTemplateGallery\n"
      },
      {
        "action": "get",
        "operationId": "getTemplate",
        "method": "GET",
        "path": "/v1/templates/{id}",
        "summary": "Retrieve a template",
        "details": "Returns one template including its full content: a design's block tree and theme, or an HTML template's `html`. See [Templates](https://kirora.io/docs/api/templates#retrieve-a-template).",
        "scope": "templates:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getTemplate\n"
      },
      {
        "action": "list",
        "operationId": "listTemplates",
        "method": "GET",
        "path": "/v1/templates",
        "summary": "List templates",
        "details": "Lists the templates in this workspace without their content. See [Templates](https://kirora.io/docs/api/templates#list-templates).",
        "scope": "templates:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "query",
            "flag": "query",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Part of the template's name, ignoring case."
          },
          {
            "name": "tag",
            "flag": "tag",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Only items carrying this tag, its name matched without case."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listTemplates\n"
      },
      {
        "action": "publish",
        "operationId": "publishTemplate",
        "method": "POST",
        "path": "/v1/templates/{id}/publish",
        "summary": "Publish a template",
        "details": "Makes the draft the next published version, which transactional sends use from then on. Agent keys are refused with 403. See [Templates](https://kirora.io/docs/api/templates#publish-a-template).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/publishTemplate\n"
      },
      {
        "action": "render",
        "operationId": "renderTemplate",
        "method": "POST",
        "path": "/v1/templates/{id}/render",
        "summary": "Render a saved template",
        "details": "Renders a saved template to the subject, HTML and plain text a recipient would get, without sending anything. See [Templates](https://kirora.io/docs/api/templates#render-a-saved-template).",
        "scope": "templates:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "draft",
            "flag": "draft",
            "kind": "boolean",
            "description": "`true` renders the current draft; left out, the published version."
          },
          {
            "name": "version",
            "flag": "template-version",
            "kind": "number",
            "placeholder": "<number>",
            "description": "A published version to render instead of the current one."
          },
          {
            "name": "context",
            "flag": "context",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "marketing",
              "transactional"
            ],
            "description": "HTML only. `marketing` adds the postal address and unsubscribe link; `transactional` (the default) adds nothing."
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  contact  one of { contactId* } | { externalId* } | { email* }\n           A contact whose values fill the merge tags and decide each block's `visibleIf`.\n  data     object\n           Sample data for `{{ event.properties.* }}` tags and repeat lists.\n\nExamples:\n  Render what sends use, as one contact would see it:\n    $ kirora templates render <id> -d '{\"contact\":{\"externalId\":\"customer-881\"}}'\n  Render the draft with merge tags at their defaults:\n    $ kirora templates render <id> -d '{\"draft\":true}'\n\nAPI reference: https://kirora.io/docs/api/reference/renderTemplate\n"
      },
      {
        "action": "render-content",
        "operationId": "renderTemplateContent",
        "method": "POST",
        "path": "/v1/templates/render",
        "summary": "Render a design or HTML",
        "details": "Renders a block design or HTML sent in the request to the HTML and plain text a recipient would get, without saving anything. See [Templates](https://kirora.io/docs/api/templates#render-a-design-or-html).",
        "scope": "templates:read",
        "query": [],
        "body": [],
        "help": "\nThe body (--data) is one of:\n  { kind: \"design\", schemaVersion, blocks*, theme, language, plainTextOverride, contact, subject, data }\n  { kind*: \"html\", html*, context: \"marketing\" | \"transactional\", plainTextOverride, contact, subject, data }\n\nExamples:\n  Render a design for one contact without saving it:\n    $ kirora templates render-content -d '{\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Welcome to Acme Shop\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, thanks for joining. Your first order ships free.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Start shopping\",\"href\":\"https://acme-shop.com\"},{\"id\":\"store-footer\",\"type\":\"shared\",\"sharedBlockId\":\"0192f3d1-3c4d-7e5f-8a61-7c8d9e0f1a2b\"},{\"id\":\"footer\",\"type\":\"footer\",\"text\":\"{{ org.name }}\\n{{ org.address }}\",\"locked\":true}],\"theme\":{\"bodyFontFamily\":\"Arial, sans-serif\",\"headingFontFamily\":\"Georgia, serif\",\"cardBackgroundColor\":\"#ffffff\",\"canvasBackgroundColor\":\"#f4f1ec\",\"textColor\":\"#1f2933\",\"accentColor\":\"#b4461f\",\"linkColor\":\"#b4461f\",\"cardWidth\":\"600px\",\"cardBorderRadius\":\"6px\",\"buttonStyle\":\"solid\"},\"contact\":{\"contactId\":\"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d\"},\"subject\":\"Welcome to Acme Shop\"}'\n  Preview HTML in the code editor: what saving keeps, and what it removes:\n    $ kirora templates render-content -d '{\"kind\":\"html\",\"html\":\"<!DOCTYPE html><html lang=\\\"en\\\"><head><meta charset=\\\"utf-8\\\"><style>p{font-family:Arial,sans-serif}</style></head><body><h1>The Acme Shop monthly</h1><p>Hi {{ contact.firstName | default: \\\"there\\\" }}, here is what is new.</p><p><a href=\\\"{{unsubscribe_url}}\\\">Unsubscribe</a></p><script>track()</script></body></html>\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/renderTemplateContent\n"
      },
      {
        "action": "send-test",
        "operationId": "sendTemplateTest",
        "method": "POST",
        "path": "/v1/templates/test-send",
        "summary": "Send a test email",
        "details": "Sends the design or HTML in the request as a test email to one workspace member or test-list contact, from a verified sending domain. See [Templates](https://kirora.io/docs/api/templates#send-a-test-email).",
        "scope": "templates:write",
        "query": [],
        "body": [],
        "idempotencyKey": "optional",
        "help": "\nThe body (--data) is one of:\n  { kind: \"design\", schemaVersion, blocks*, theme, language, plainTextOverride, contact, subject*, data, from, to, toContactId }\n  { kind*: \"html\", html*, context: \"marketing\" | \"transactional\", plainTextOverride, contact, subject*, data, from, to, toContactId }\n\nExamples:\n  Send a draft to a workspace member, filled in for one contact:\n    $ kirora templates send-test -d '{\"blocks\":[{\"id\":\"title\",\"type\":\"heading\",\"text\":\"Welcome to Acme Shop\",\"size\":\"28px\"},{\"id\":\"intro\",\"type\":\"text\",\"text\":\"Hi {{ contact.firstName }}, thanks for joining. Your first order ships free.\"},{\"id\":\"shop\",\"type\":\"button\",\"text\":\"Start shopping\",\"href\":\"https://acme-shop.com\"},{\"id\":\"store-footer\",\"type\":\"shared\",\"sharedBlockId\":\"0192f3d1-3c4d-7e5f-8a61-7c8d9e0f1a2b\"},{\"id\":\"footer\",\"type\":\"footer\",\"text\":\"{{ org.name }}\\n{{ org.address }}\",\"locked\":true}],\"theme\":{\"bodyFontFamily\":\"Arial, sans-serif\",\"headingFontFamily\":\"Georgia, serif\",\"cardBackgroundColor\":\"#ffffff\",\"canvasBackgroundColor\":\"#f4f1ec\",\"textColor\":\"#1f2933\",\"accentColor\":\"#b4461f\",\"linkColor\":\"#b4461f\",\"cardWidth\":\"600px\",\"cardBorderRadius\":\"6px\",\"buttonStyle\":\"solid\"},\"contact\":{\"contactId\":\"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d\"},\"subject\":\"Welcome to Acme Shop\",\"to\":\"owner@acme-shop.com\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/sendTemplateTest\n"
      },
      {
        "action": "update",
        "operationId": "updateTemplate",
        "method": "PATCH",
        "path": "/v1/templates/{id}",
        "summary": "Update a template",
        "details": "Edits a template's draft; transactional sends keep the published version until you publish. See [Templates](https://kirora.io/docs/api/templates#update-a-template).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>"
          },
          {
            "name": "schemaVersion",
            "flag": "schema-version",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The block format version. A design only.",
            "alias": "schemaVersion"
          },
          {
            "name": "language",
            "flag": "language",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The email's language. A design only: an HTML template's `<html lang>` says it."
          },
          {
            "name": "html",
            "flag": "html",
            "kind": "string",
            "placeholder": "<value>",
            "description": "The whole email. An HTML template only: the kind never changes."
          },
          {
            "name": "plainTextOverride",
            "flag": "plain-text-override",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Plain text sent instead of the version generated from the design or HTML; `null` clears it.",
            "nullable": true,
            "alias": "plainTextOverride"
          },
          {
            "name": "alias",
            "flag": "alias",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Unique in the workspace; a transactional send may name the template by it in `email.template`. Null clears it.",
            "nullable": true
          },
          {
            "name": "tags",
            "flag": "tags",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Replaces the tags whole (`[]` removes them), matched without case."
          },
          {
            "name": "expectedRevision",
            "flag": "expected-revision",
            "kind": "number",
            "placeholder": "<number>",
            "description": "The `revision` you read. When it is no longer current the update is refused with 409 `REVISION_CONFLICT`, whose details carry the current revision, `updatedAt` and who made the change. Omit it to overwrite whatever is there.",
            "alias": "expectedRevision"
          }
        ],
        "help": "\nBody fields only --data can carry (* required):\n  blocks                 list of one of { id*, type*: \"header\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, width, align: \"left\" | \"center\" | \"right\", href } | { id*, type*: \"heading\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, size: \"28px\" | \"22px\" | \"18px\", align: \"left\" | \"center\" | \"right\", weight: \"regular\" | \"bold\" } | { id*, type*: \"text\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"image\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, width, align: \"left\" | \"center\" | \"right\", href } | { id*, type*: \"button\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, href, align: \"left\" | \"center\" | \"right\", fullWidth, color, buttonStyle: \"solid\" | \"outline\" } | { id*, type*: \"divider\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", thickness, color, lineStyle: \"solid\" | \"dashed\" | \"dotted\", width: \"100%\" | \"75%\" | \"50%\" | \"25%\", align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"spacer\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", size } | { id*, type*: \"columns\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", widths, valign: \"top\" | \"middle\" | \"bottom\", stackOnMobile, columns* } | { id*, type*: \"columns3\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", widths, valign: \"top\" | \"middle\" | \"bottom\", stackOnMobile, columns* } | { id*, type*: \"imagetext\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, text, side: \"left\" | \"right\" } | { id*, type*: \"imagegroup\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", count: one of 2 | 3, images } | { id*, type*: \"boxed\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, align: \"left\" | \"center\" | \"right\" } | { id*, type*: \"quote\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text, text2 } | { id*, type*: \"list\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text } | { id*, type*: \"product\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", weight: \"regular\" | \"bold\", text, text2, desc, href, src, alt } | { id*, type*: \"video\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", src, alt, text, href } | { id*, type*: \"social\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", align: \"left\" | \"center\" | \"right\", links, display: \"icons\" | \"both\" | \"text\", iconStyle: \"color\" | \"dark\" | \"light\" } | { id*, type*: \"menu\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", links, align: \"left\" | \"center\" | \"right\", separator: \"none\" | \"bar\" | \"dot\" } | { id*, type*: \"html\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", text } | { id*, type*: \"section\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", backgroundImage, blocks* } | { id*, type*: \"footer\", style, text, locked: true, align: \"left\" | \"center\" | \"right\", unsubscribeLink, unsubscribeLabel } | { id*, type*: \"repeat\", style, visibleIf, visibleIfPresent, showOn: \"mobile\" | \"desktop\", list*, limit, blocks* } | { id*, type*: \"shared\", style, visibleIfPresent, showOn: \"mobile\" | \"desktop\", sharedBlockId*, override }\n                         The blocks.\n  theme                  { bodyFontFamily, headingFontFamily, cardBackgroundColor, canvasBackgroundColor, textColor, accentColor, linkColor, headingColor, buttonTextColor, baseFontSize: \"14px\" | \"15px\" | \"16px\" | \"17px\" | \"18px\", cardWidth: \"560px\" | \"600px\" | \"680px\", cardBorderRadius: \"0px\" | \"6px\" | \"12px\" | \"16px\" | \"24px\" | \"999px\", buttonBorderRadius: \"0px\" | \"6px\" | \"12px\" | \"16px\" | \"24px\" | \"999px\", buttonStyle: \"solid\" | \"outline\" }\n                         Theme values this email overrides.\n  transactionalDefaults  { subject, previewText, from, replyTo }\n                         The subject, preview text and sender a transactional send of this template uses unless the send gives its own.\n  translations           object\n                         Replaces the translations whole; `null` removes them.\n\nExamples:\n  Change the subject, guarding against a concurrent edit:\n    $ kirora templates update <id> -d '{\"transactionalDefaults\":{\"subject\":\"Welcome to Acme Shop, {{ contact.firstName }}\"},\"expectedRevision\":1}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateTemplate\n"
      },
      {
        "action": "versions get",
        "operationId": "getTemplateVersion",
        "method": "GET",
        "path": "/v1/templates/{id}/versions/{version}",
        "summary": "Retrieve a template version",
        "details": "Returns one published version of a template with its full content, shared blocks and brand kit. See [Templates](https://kirora.io/docs/api/templates#retrieve-a-template-version).",
        "scope": "templates:read",
        "pathParams": [
          {
            "name": "id",
            "label": "template-id"
          },
          {
            "name": "version",
            "label": "template-version"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getTemplateVersion\n"
      },
      {
        "action": "versions list",
        "operationId": "listTemplateVersions",
        "method": "GET",
        "path": "/v1/templates/{id}/versions",
        "summary": "List a template's versions",
        "details": "Lists a template's published versions, newest first, without their content. The newest is the one sends use. See [Templates](https://kirora.io/docs/api/templates#list-a-templates-versions).",
        "scope": "templates:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listTemplateVersions\n"
      },
      {
        "action": "versions restore",
        "operationId": "restoreTemplateVersion",
        "method": "POST",
        "path": "/v1/templates/{id}/versions/{version}/restore",
        "summary": "Restore a template version",
        "details": "Restores an earlier version by publishing its content as the next version. Agent keys are refused with 403. See [Templates](https://kirora.io/docs/api/templates#restore-a-template-version).",
        "scope": "templates:write",
        "pathParams": [
          {
            "name": "id",
            "label": "template-id"
          },
          {
            "name": "version",
            "label": "template-version"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/restoreTemplateVersion\n"
      }
    ]
  },
  {
    "name": "topics",
    "description": "A topic is a kind of marketing a contact can choose, such as product updates, and a topic choice is their choice for it on every channel or one.",
    "operations": [
      {
        "action": "create",
        "operationId": "createTopic",
        "method": "POST",
        "path": "/v1/topics",
        "summary": "Create a topic",
        "details": "Creates a topic that contacts can choose to receive or leave, separately from lists. See [Contacts](https://kirora.io/docs/api/contacts#create-a-topic).",
        "scope": "topics:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Unique within the workspace.",
            "required": true
          },
          {
            "name": "description",
            "flag": "description",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true
          },
          {
            "name": "mode",
            "flag": "mode",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "opt_out",
              "opt_in"
            ],
            "description": "Who the topic reaches: everyone who has not left, or only who joined."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  A topic contacts leave when they opt out:\n    $ kirora topics create -d '{\"name\":\"Weekly offers\",\"description\":\"Discounts and bundles, once a week\",\"mode\":\"opt_out\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/createTopic\n"
      },
      {
        "action": "delete",
        "operationId": "deleteTopic",
        "method": "DELETE",
        "path": "/v1/topics/{id}",
        "summary": "Delete a topic",
        "details": "Deletes a topic and every contact's choices on it. Refused while a campaign sends on it or a rule names it. See [Contacts](https://kirora.io/docs/api/contacts#delete-a-topic).",
        "scope": "topics:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteTopic\n"
      },
      {
        "action": "get",
        "operationId": "getTopic",
        "method": "GET",
        "path": "/v1/topics/{id}",
        "summary": "Retrieve a topic",
        "details": "Returns one topic by id. See [Contacts](https://kirora.io/docs/api/contacts#retrieve-a-topic).",
        "scope": "topics:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getTopic\n"
      },
      {
        "action": "list",
        "operationId": "listTopics",
        "method": "GET",
        "path": "/v1/topics",
        "summary": "List topics",
        "details": "Lists the workspace's topics, which let contacts choose what marketing they get. See [Contacts](https://kirora.io/docs/api/contacts#list-topics).",
        "scope": "topics:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listTopics\n"
      },
      {
        "action": "update",
        "operationId": "updateTopic",
        "method": "PATCH",
        "path": "/v1/topics/{id}",
        "summary": "Update a topic",
        "details": "Renames or re-describes a topic. `mode` is fixed once created: sending the other mode is refused with 409 `CONFLICT` (`details.field: \"mode\"`); create a new topic instead. See [Contacts](https://kirora.io/docs/api/contacts#update-a-topic).",
        "scope": "topics:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Unique within the workspace."
          },
          {
            "name": "description",
            "flag": "description",
            "kind": "string",
            "placeholder": "<value>",
            "nullable": true
          },
          {
            "name": "mode",
            "flag": "mode",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "opt_out",
              "opt_in"
            ],
            "description": "Who the topic reaches: everyone who has not left, or only who joined."
          }
        ],
        "help": "\nExamples:\n  Rename a topic:\n    $ kirora topics update <id> -d '{\"name\":\"Weekly deals\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateTopic\n"
      }
    ]
  },
  {
    "name": "transactional",
    "description": "Transactional messages are one-off email or push sends to one recipient, such as receipts and password resets, that a person needs whatever their marketing choices.",
    "operations": [
      {
        "action": "cancel-scheduled",
        "operationId": "cancelScheduledTransactionalMessage",
        "method": "POST",
        "path": "/v1/transactional/messages/{id}/cancel",
        "summary": "Cancel a scheduled transactional message",
        "details": "Stops a message sent with `sendAt` before it goes, and returns its allowance to the plan. See [Transactional messages](https://kirora.io/docs/api/transactional#cancel-a-scheduled-transactional-message).",
        "scope": "transactional:send",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/cancelScheduledTransactionalMessage\n"
      },
      {
        "action": "send",
        "operationId": "sendTransactionalMessage",
        "method": "POST",
        "path": "/v1/transactional/messages",
        "summary": "Send a transactional message",
        "details": "Sends a one-off message to one recipient, such as a receipt or a password reset, on email, push, SMS or several channels at once. It skips campaigns and marketing preferences but respects suppression. See [Transactional messages](https://kirora.io/docs/api/transactional#send-a-transactional-message).",
        "scope": "transactional:send",
        "query": [],
        "body": [
          {
            "name": "sensitive",
            "flag": "sensitive",
            "kind": "boolean",
            "description": "Set when the message carries a secret."
          },
          {
            "name": "correlationId",
            "flag": "correlation-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Your own reference for this send, echoed on its webhooks and its read.",
            "alias": "correlationId"
          },
          {
            "name": "sendAt",
            "flag": "send-at",
            "kind": "string",
            "placeholder": "<date-time>",
            "description": "When to send, up to 90 days ahead, with its UTC offset.",
            "alias": "sendAt"
          },
          {
            "name": "fallbackOrder",
            "flag": "fallback-order",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "The channels to try, each once, in order.",
            "alias": "fallbackOrder"
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nBody fields only --data can carry (* required):\n  to*    one of { contactId* } | { externalId* } | { email* } | { phone* }\n         Who receives it.\n  data   object\n         Values the content reads as `{{ data.<key> }}`: a stored template, inline email, the push `title` and `body` and the SMS `body` alike.\n  email  one of { template*, language, subject, previewText, from, replyTo, attachments, threading, tracking, cc, bcc } | { subject*, previewText, html*, text, from*, replyTo, attachments, threading, tracking, cc, bcc, mergeTags }\n         Inline (`subject`, `from`, `html`), or a stored template by `template`; either may carry `attachments`, `threading`, `tracking`, `cc` and `bcc`.\n  push   { title*, body*, actionUrl, imageUrl, iconUrl, data, buttons, collapseKey, sound, badge, ttl, urgency: \"high\" | \"normal\", translations, overrides, pushProjectId }\n         A push notification to the contact's devices.\n  sms    { senderId, body* }\n         A text message to the contact's phone, from the workspace's connected SMS provider.\n\nExamples:\n  Email from a stored template:\n    $ kirora transactional send -d '{\"to\":{\"externalId\":\"customer-4821\"},\"correlationId\":\"order-1001\",\"data\":{\"order_id\":\"1001\",\"total\":\"$45.00\",\"item_count\":3},\"email\":{\"template\":\"order-receipt\"}}'\n  Email written in the request:\n    $ kirora transactional send -d '{\"to\":{\"email\":\"olivia@example.com\"},\"sensitive\":true,\"data\":{\"code\":\"482913\"},\"email\":{\"subject\":\"Your sign-in code\",\"from\":\"Juniper Kitchen <security@juniperkitchen.com>\",\"html\":\"<p>Your code is <strong>{{ data.code }}</strong>. It expires in 10 minutes.</p>\",\"text\":\"Your code is {{ data.code }}. It expires in 10 minutes.\"}}'\n  Push and email together:\n    $ kirora transactional send -d '{\"to\":{\"contactId\":\"0192f3a1-7c2e-7d4b-9a10-3e5f6a7b8c9d\"},\"correlationId\":\"delivery-7731\",\"push\":{\"pushProjectId\":\"0192f3a1-91d4-7b2a-8c3e-4d5e6f7a8b9c\",\"title\":\"Order {{ data.order_id }} is on its way\",\"body\":\"Arriving {{ data.eta }}.\"},\"data\":{\"order_id\":\"7731\",\"eta\":\"Thursday\"},\"email\":{\"template\":\"order-shipped\"}}'\n\nAPI reference: https://kirora.io/docs/api/reference/sendTransactionalMessage\n"
      },
      {
        "action": "send-batch",
        "operationId": "sendTransactionalMessagesBatch",
        "method": "POST",
        "path": "/v1/transactional/messages/batch",
        "summary": "Send transactional messages in a batch",
        "details": "Sends up to 100 transactional messages in one request, each with its own result. See [Transactional messages](https://kirora.io/docs/api/transactional#send-transactional-messages-in-a-batch).",
        "scope": "transactional:send",
        "query": [],
        "body": [],
        "help": "\nBody fields only --data can carry (* required):\n  messages*  list of { idempotencyKey, message* }\n\nExamples:\n  Two receipts in one request:\n    $ kirora transactional send-batch -d '{\"messages\":[{\"idempotencyKey\":\"order-1001-receipt\",\"message\":{\"to\":{\"externalId\":\"customer-4821\"},\"correlationId\":\"order-1001\",\"data\":{\"order_id\":\"1001\",\"total\":\"$45.00\",\"item_count\":3},\"email\":{\"template\":\"order-receipt\"}}},{\"idempotencyKey\":\"order-1002-receipt\",\"message\":{\"to\":{\"externalId\":\"customer-5307\"},\"correlationId\":\"order-1002\",\"data\":{\"order_id\":\"1002\",\"total\":\"$18.50\",\"item_count\":1},\"email\":{\"template\":\"order-receipt\"}}}]}'\n  One message fails, the other goes:\n    $ kirora transactional send-batch -d '{\"messages\":[{\"idempotencyKey\":\"order-1003-receipt\",\"message\":{\"to\":{\"externalId\":\"customer-4821\"},\"correlationId\":\"order-1003\",\"data\":{\"order_id\":\"1003\",\"total\":\"$24.00\",\"item_count\":2},\"email\":{\"template\":\"order-receipt\"}}},{\"idempotencyKey\":\"order-1004-receipt\",\"message\":{\"to\":{\"externalId\":\"customer-0000\"},\"correlationId\":\"order-1004\",\"data\":{\"order_id\":\"1004\",\"total\":\"$7.25\",\"item_count\":1},\"email\":{\"template\":\"order-receipt\"}}}]}'\n\nAPI reference: https://kirora.io/docs/api/reference/sendTransactionalMessagesBatch\n"
      }
    ]
  },
  {
    "name": "webhooks",
    "description": "A webhook is an endpoint of yours that receives Kirora's events, such as `message.delivered`.",
    "operations": [
      {
        "action": "create",
        "operationId": "createWebhook",
        "method": "POST",
        "path": "/v1/webhooks",
        "summary": "Create a webhook",
        "details": "Registers an HTTPS endpoint to receive the events you list, signed with the returned `secret`. See [Webhooks](https://kirora.io/docs/api/webhooks#create-a-webhook).",
        "scope": "webhooks:write",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Tells the endpoint apart in Data › Destinations; defaults to the URL’s host."
          },
          {
            "name": "url",
            "flag": "url",
            "kind": "string",
            "placeholder": "<url>",
            "description": "The HTTPS endpoint that receives deliveries; it must resolve to a public host.",
            "required": true
          },
          {
            "name": "events",
            "flag": "events",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Event types to receive, or `[\"*\"]` alone for every event, including future ones.",
            "required": true
          },
          {
            "name": "source",
            "flag": "source",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "zapier",
              "n8n"
            ],
            "description": "The tool subscribing, so the dashboard can say who made it."
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  Listen for new and unsubscribed contacts:\n    $ kirora webhooks create -d '{\"name\":\"Acme Shop receiver\",\"url\":\"https://hooks.acme-shop.com/kirora\",\"events\":[\"contact.created\",\"contact.unsubscribed\"]}'\n\nAPI reference: https://kirora.io/docs/api/reference/createWebhook\n"
      },
      {
        "action": "delete",
        "operationId": "deleteWebhook",
        "method": "DELETE",
        "path": "/v1/webhooks/{id}",
        "summary": "Delete a webhook",
        "details": "Deletes the webhook; nothing more is delivered to it. See [Webhooks](https://kirora.io/docs/api/webhooks#delete-a-webhook).",
        "scope": "webhooks:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteWebhook\n"
      },
      {
        "action": "deliveries get",
        "operationId": "getWebhookDelivery",
        "method": "GET",
        "path": "/v1/webhooks/deliveries/{id}",
        "summary": "Retrieve a webhook delivery",
        "details": "Returns one delivery: the one a test or a redelivery queued, to watch it move from `pending` to `delivered` or `failed`. See [Webhooks](https://kirora.io/docs/api/webhooks#retrieve-a-webhook-delivery).",
        "scope": "webhooks:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getWebhookDelivery\n"
      },
      {
        "action": "deliveries list",
        "operationId": "listWebhookDeliveries",
        "method": "GET",
        "path": "/v1/webhooks/deliveries",
        "summary": "List webhook deliveries",
        "details": "Lists outbound webhook deliveries, newest first, so you can see what was sent and whether it arrived. See [Webhooks](https://kirora.io/docs/api/webhooks#list-webhook-deliveries).",
        "scope": "webhooks:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "webhookId",
            "flag": "webhook-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only deliveries to this webhook.",
            "alias": "webhookId"
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "pending",
              "delivered",
              "failed"
            ],
            "description": "Only deliveries in this state: `failed` lists what to resend."
          },
          {
            "name": "eventType",
            "flag": "event-type",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "contact.created",
              "contact.unsubscribed",
              "contact.consent_changed",
              "form.submitted",
              "campaign.sent",
              "journey.enrolled",
              "message.delivered",
              "message.bounced",
              "message.complained",
              "message.opened",
              "message.clicked",
              "message.replied",
              "message.failed",
              "message.skipped",
              "message.sent",
              "journey.action_reached",
              "webhook.test"
            ],
            "description": "Only deliveries of this event type.",
            "alias": "eventType"
          },
          {
            "name": "eventId",
            "flag": "event-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Only this event's deliveries: one per webhook it went to.",
            "alias": "eventId"
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listWebhookDeliveries\n"
      },
      {
        "action": "deliveries redeliver",
        "operationId": "redeliverWebhookDelivery",
        "method": "POST",
        "path": "/v1/webhooks/deliveries/{deliveryId}/redeliver",
        "summary": "Redeliver a webhook delivery",
        "details": "Re-queues a failed delivery as the same event and returns it so you can watch it. See [Webhooks](https://kirora.io/docs/api/webhooks#redeliver-a-webhook-delivery).",
        "scope": "webhooks:write",
        "pathParams": [
          {
            "name": "deliveryId",
            "label": "delivery-id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/redeliverWebhookDelivery\n"
      },
      {
        "action": "events",
        "operationId": "listWebhookEvents",
        "method": "GET",
        "path": "/v1/webhooks/events",
        "summary": "List webhook events",
        "details": "Lists the event types a webhook can listen for, each with what fires it and an example delivery body. See [Webhooks](https://kirora.io/docs/api/webhooks#list-webhook-events).",
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listWebhookEvents\n"
      },
      {
        "action": "get",
        "operationId": "getWebhook",
        "method": "GET",
        "path": "/v1/webhooks/{id}",
        "summary": "Retrieve a webhook",
        "details": "Returns one webhook subscription: its URL, events and status. The secret is never returned by a read. See [Webhooks](https://kirora.io/docs/api/webhooks#retrieve-a-webhook).",
        "scope": "webhooks:read",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getWebhook\n"
      },
      {
        "action": "list",
        "operationId": "listWebhooks",
        "method": "GET",
        "path": "/v1/webhooks",
        "summary": "List webhooks",
        "details": "Lists the workspace's webhook subscriptions, newest first, a page at a time; `source` narrows to the ones an integration made. Secrets are never returned by a read. See [Webhooks](https://kirora.io/docs/api/webhooks#list-webhooks).",
        "scope": "webhooks:read",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          },
          {
            "name": "source",
            "flag": "source",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "zapier",
              "n8n"
            ],
            "description": "Only webhooks made by this integration."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listWebhooks\n"
      },
      {
        "action": "rotate-secret",
        "operationId": "rotateWebhookSecret",
        "method": "POST",
        "path": "/v1/webhooks/{id}/rotate-secret",
        "summary": "Rotate a webhook signing secret",
        "details": "Issues a new signing secret for a webhook, and keeps the old one signing for 24 hours. See [Webhooks](https://kirora.io/docs/api/webhooks#rotate-a-webhook-signing-secret).",
        "scope": "webhooks:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/rotateWebhookSecret\n"
      },
      {
        "action": "test",
        "operationId": "testWebhook",
        "method": "POST",
        "path": "/v1/webhooks/{id}/test",
        "summary": "Send a test webhook delivery",
        "details": "Sends a `webhook.test` event to this endpoint now and returns what the endpoint replied. See [Webhooks](https://kirora.io/docs/api/webhooks#send-a-test-webhook-delivery).",
        "scope": "webhooks:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/testWebhook\n"
      },
      {
        "action": "update",
        "operationId": "updateWebhook",
        "method": "PATCH",
        "path": "/v1/webhooks/{id}",
        "summary": "Update a webhook",
        "details": "Changes the URL or events of a webhook, or pauses or resumes it. See [Webhooks](https://kirora.io/docs/api/webhooks#update-a-webhook).",
        "scope": "webhooks:write",
        "pathParams": [
          {
            "name": "id",
            "label": "id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Tells the endpoint apart in Data › Destinations; unique among the workspace’s destinations, ignoring case."
          },
          {
            "name": "url",
            "flag": "url",
            "kind": "string",
            "placeholder": "<url>",
            "description": "The HTTPS endpoint that receives deliveries; it must resolve to a public host."
          },
          {
            "name": "events",
            "flag": "events",
            "kind": "list",
            "placeholder": "<values...>",
            "description": "Event types to receive, or `[\"*\"]` alone for every event, including future ones."
          },
          {
            "name": "status",
            "flag": "status",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "active",
              "paused"
            ],
            "description": "`paused` stops deliveries. `active` resumes them, and also re-enables a webhook the platform disabled."
          }
        ],
        "help": "\nExamples:\n  Pause deliveries:\n    $ kirora webhooks update <id> -d '{\"status\":\"paused\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateWebhook\n"
      }
    ]
  },
  {
    "name": "workspaces",
    "description": "Partner workspaces let a platform offer messaging to its own customers, one workspace per customer, created and run with a partner key and the `Kirora-Workspace` header.",
    "operations": [
      {
        "action": "cancel-deletion",
        "operationId": "cancelWorkspaceDeletion",
        "method": "POST",
        "path": "/v1/workspaces/{externalId}/cancel-deletion",
        "summary": "Cancel a tenant workspace's deletion",
        "details": "Cancels a tenant workspace's pending deletion, keeping the workspace. Partner keys only. New sends work again; messages skipped while it was being deleted are not sent. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#cancel-a-tenant-workspaces-deletion).",
        "scope": "workspaces:manage",
        "pathParams": [
          {
            "name": "externalId",
            "label": "external-id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/cancelWorkspaceDeletion\n"
      },
      {
        "action": "create",
        "operationId": "createWorkspace",
        "method": "POST",
        "path": "/v1/workspaces",
        "summary": "Create a tenant workspace",
        "details": "Creates a child workspace for one tenant of your product, identified by your own `externalId`. Partner keys only. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#create-a-tenant-workspace).",
        "scope": "workspaces:manage",
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>",
            "required": true
          },
          {
            "name": "externalId",
            "flag": "external-id",
            "kind": "string",
            "placeholder": "<id>",
            "description": "Your own id for the tenant (up to 128 letters, digits, `.`, `:`, `_`, `-`); unique among your workspaces.",
            "required": true,
            "alias": "externalId"
          },
          {
            "name": "country",
            "flag": "country",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Two-letter ISO 3166-1 country code.",
            "required": true
          },
          {
            "name": "timezone",
            "flag": "timezone",
            "kind": "string",
            "placeholder": "<value>",
            "description": "IANA timezone, such as `Europe/Berlin`."
          },
          {
            "name": "currency",
            "flag": "currency",
            "kind": "string",
            "placeholder": "<value>",
            "description": "ISO 4217, the currency the tenant prices in; its revenue totals convert into it. Omitted: the country's."
          },
          {
            "name": "website",
            "flag": "website",
            "kind": "string",
            "placeholder": "<url>",
            "description": "The business's website.",
            "nullable": true
          },
          {
            "name": "mailKind",
            "flag": "mail-kind",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "marketing",
              "transactional",
              "both"
            ],
            "description": "What the workspace sends.",
            "nullable": true,
            "alias": "mailKind"
          },
          {
            "name": "contactOptIn",
            "flag": "contact-opt-in",
            "kind": "string",
            "placeholder": "<value>",
            "description": "How its contacts agreed to hear from it: a signup form, checkout, an app.",
            "nullable": true,
            "alias": "contactOptIn"
          }
        ],
        "idempotencyKey": "optional",
        "help": "\nExamples:\n  A workspace for one of your tenants:\n    $ kirora workspaces create -d '{\"name\":\"Juniper Kitchen London\",\"externalId\":\"tenant-london-01\",\"country\":\"GB\",\"timezone\":\"Europe/London\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/createWorkspace\n"
      },
      {
        "action": "delete",
        "operationId": "deleteWorkspace",
        "method": "DELETE",
        "path": "/v1/workspaces/{externalId}",
        "summary": "Delete a tenant workspace",
        "details": "Deletes a tenant workspace and everything in it after a grace period, which you can cancel before then. Partner keys only. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#delete-a-tenant-workspace).",
        "scope": "workspaces:manage",
        "pathParams": [
          {
            "name": "externalId",
            "label": "external-id"
          }
        ],
        "query": [],
        "destructive": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/deleteWorkspace\n"
      },
      {
        "action": "get",
        "operationId": "getWorkspace",
        "method": "GET",
        "path": "/v1/workspaces/{externalId}",
        "summary": "Retrieve a tenant workspace",
        "details": "Returns a tenant workspace, looked up by your `externalId`. Partner keys only. A workspace another partner owns is 404, the same as one that does not exist. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#retrieve-a-tenant-workspace).",
        "scope": "workspaces:manage",
        "pathParams": [
          {
            "name": "externalId",
            "label": "external-id"
          }
        ],
        "query": [],
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/getWorkspace\n"
      },
      {
        "action": "list",
        "operationId": "listWorkspaces",
        "method": "GET",
        "path": "/v1/workspaces",
        "summary": "List your tenant workspaces",
        "details": "Lists your tenant workspaces, newest first. Partner keys only. Results are cursor-paginated: pass `meta.pagination.nextCursor` back as `cursor` until it comes back `null`. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#list-your-tenant-workspaces).",
        "scope": "workspaces:manage",
        "query": [
          {
            "name": "limit",
            "flag": "limit",
            "kind": "number",
            "placeholder": "<number>",
            "description": "How many items a page holds: 1 to 100, 20 by default."
          },
          {
            "name": "cursor",
            "flag": "cursor",
            "kind": "string",
            "placeholder": "<cursor>",
            "description": "Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it."
          }
        ],
        "paginate": true,
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/listWorkspaces\n"
      },
      {
        "action": "resume",
        "operationId": "resumeWorkspace",
        "method": "POST",
        "path": "/v1/workspaces/{externalId}/resume",
        "summary": "Resume a tenant workspace",
        "details": "Resumes a suspended tenant workspace, lifting the suspension. Partner keys only. Messages skipped while suspended are not sent again; send or schedule anew. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#resume-a-tenant-workspace).",
        "scope": "workspaces:manage",
        "pathParams": [
          {
            "name": "externalId",
            "label": "external-id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/resumeWorkspace\n"
      },
      {
        "action": "suspend",
        "operationId": "suspendWorkspace",
        "method": "POST",
        "path": "/v1/workspaces/{externalId}/suspend",
        "summary": "Suspend a tenant workspace",
        "details": "Suspends a tenant workspace, stopping every send in it without touching your other tenants. Partner keys only. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#suspend-a-tenant-workspace).",
        "scope": "workspaces:manage",
        "pathParams": [
          {
            "name": "externalId",
            "label": "external-id"
          }
        ],
        "query": [],
        "idempotencyKey": "optional",
        "help": "\nAPI reference: https://kirora.io/docs/api/reference/suspendWorkspace\n"
      },
      {
        "action": "update",
        "operationId": "updateWorkspace",
        "method": "PATCH",
        "path": "/v1/workspaces/{externalId}",
        "summary": "Update a tenant workspace",
        "details": "Changes a tenant workspace's name, country or timezone; a field left out is unchanged. Partner keys only. The timezone decides local-time sends and report days. See [Sending setup and partner workspaces](https://kirora.io/docs/api/sending-setup-and-partners#update-a-tenant-workspace).",
        "scope": "workspaces:manage",
        "pathParams": [
          {
            "name": "externalId",
            "label": "external-id"
          }
        ],
        "query": [],
        "body": [
          {
            "name": "name",
            "flag": "name",
            "kind": "string",
            "placeholder": "<value>"
          },
          {
            "name": "country",
            "flag": "country",
            "kind": "string",
            "placeholder": "<value>",
            "description": "Two-letter ISO 3166-1 country code."
          },
          {
            "name": "timezone",
            "flag": "timezone",
            "kind": "string",
            "placeholder": "<value>",
            "description": "IANA timezone, such as `Europe/Berlin`."
          },
          {
            "name": "currency",
            "flag": "currency",
            "kind": "string",
            "placeholder": "<value>",
            "description": "ISO 4217; changing it reconverts every revenue total."
          },
          {
            "name": "website",
            "flag": "website",
            "kind": "string",
            "placeholder": "<url>",
            "description": "The business's website.",
            "nullable": true
          },
          {
            "name": "mailKind",
            "flag": "mail-kind",
            "kind": "string",
            "placeholder": "<value>",
            "choices": [
              "marketing",
              "transactional",
              "both"
            ],
            "description": "What the workspace sends.",
            "nullable": true,
            "alias": "mailKind"
          },
          {
            "name": "contactOptIn",
            "flag": "contact-opt-in",
            "kind": "string",
            "placeholder": "<value>",
            "description": "How its contacts agreed to hear from it: a signup form, checkout, an app.",
            "nullable": true,
            "alias": "contactOptIn"
          }
        ],
        "help": "\nExamples:\n  Rename the workspace:\n    $ kirora workspaces update <external-id> -d '{\"name\":\"Juniper Kitchen UK\"}'\n\nAPI reference: https://kirora.io/docs/api/reference/updateWorkspace\n"
      }
    ]
  }
];

/** The webhook event types the API sends. */
export const WEBHOOK_EVENTS = ["contact.created","contact.unsubscribed","contact.consent_changed","form.submitted","campaign.sent","journey.enrolled","message.delivered","message.bounced","message.complained","message.opened","message.clicked","message.replied","message.failed","message.skipped","message.sent","journey.action_reached","webhook.test"];
