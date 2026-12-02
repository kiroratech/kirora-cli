<!-- Generated from the published spec by `pnpm codegen`. Do not edit. -->

# kirora attributes

Attributes are the custom fields your contacts carry, such as `plan` or `orders`, discovered from the values you send.

## kirora attributes describe <key>

Describe an attribute key. `PUT /v1/attributes/{key}`, needs `attributes:write`.

Sets what an attribute key means, in the workspace's words, or removes it with `null`. See [Contacts](https://kirora.io/docs/api/contacts#describe-an-attribute-key).

- `-d, --data` takes the whole JSON body; flags set fields on top.

| Flag | |
| --- | --- |
| `--description <value>`, `--no-description` (clears it) | **Required.** What the key means, at most 255 characters: shown in the attribute list on the Data page, and read by Kiro. `null` removes it. |

```text
Examples:
  Say what an attribute key means:
    $ kirora attributes describe <key> -d '{"description":"The billing plan the contact pays for."}'

API reference: https://kirora.io/docs/api/reference/describeAttribute
```

## kirora attributes list

List contact attribute keys. `GET /v1/attributes`, needs `attributes:read`.

Lists every attribute key your contacts carry, with its inferred type and how many contacts have it. See [Contacts](https://kirora.io/docs/api/contacts#list-contact-attribute-keys).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |
| `--query <value>` | Only keys containing this, ignoring case. |
| `--type <value>` | Only keys of this type. One of `string`, `number`, `boolean`, `date`, `list`, `mixed`. |

```text
API reference: https://kirora.io/docs/api/reference/listAttributes
```

## kirora attributes values <key>

List the values of an attribute. `GET /v1/attributes/{key}/values`, needs `attributes:read`.

Lists the 100 most common values contacts hold for one attribute key, with how many hold each. See [Contacts](https://kirora.io/docs/api/contacts#list-the-values-of-an-attribute).

- `--paginate` follows every page and prints one JSON item per line.

| Flag | |
| --- | --- |
| `--limit <number>` | How many items a page holds: 1 to 100, 20 by default. |
| `--cursor <cursor>` | Where the page starts: the previous page's `meta.pagination.nextCursor`. Omit it for the first page, and send the same filters with it. |

```text
API reference: https://kirora.io/docs/api/reference/listAttributeValues
```
