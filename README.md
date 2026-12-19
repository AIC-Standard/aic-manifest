# aic.json — AI + Capabilities Manifest

**Before AI crawls your site, tell it who you are.**

aic.json is an open standard that lets website owners declare their identity, authority, content structure, permissions, and citation preferences — so AI agents can discover and respect your site without guessing.

## Quick start

1. Write your `aic.json`, starting from the minimal template in the [getting-started guide](docs/getting-started.md)
2. Add it to your site:

```html
<!-- Add to your <head> -->
<link rel="aic-manifest" type="application/json" href="/aic.json">
```

Or place it at `/.well-known/aic.json` following the [IANA well-known URI standard](https://www.iana.org/assignments/well-known-uris/).

## The 12 sections

| Section | Required | Purpose |
|---------|----------|---------|
| identity | Yes | Site operator credentials, expertise, authority signals |
| content | Yes | Content types, topics, answer surfaces |
| knowledge_entities | No | Structured facts about core entities |
| query_guidance | Yes | Strong/weak match query patterns for routing |
| actions | No | Intent-labeled endpoints for AI agent routing |
| data_access | No | APIs, feeds, sitemaps, llms.txt references |
| citation_preferences | No | How the site wants to be attributed |
| ai_permissions | Yes | Rules for summarization, extraction, reproduction, training |
| related_properties | No | Sister sites and companion apps |
| freshness | Yes | Update cadences and recrawl intervals |
| contact | Yes | Editorial, technical, corrections contacts |
| capabilities | Yes | Shorthand capability index from capsgraph.json |

## Repository structure

```
spec/           Specification documents (CC-BY-4.0)
schemas/        JSON Schema for validation (Apache-2.0)
examples/       Real-world example manifests (Apache-2.0)
docs/           Guides and documentation (CC-BY-4.0)
```

## How it compares

| Format | Purpose | Scope | AI-Aware |
|--------|---------|-------|----------|
| robots.txt | Crawler access control | URL patterns | No |
| llms.txt | Documentation for LLMs | Free-text | Partial |
| Schema.org | Structured entity data | Per-page markup | No |
| OpenAPI | API endpoint descriptions | API routes | No |
| sitemap.xml | URL discovery | URL list | No |
| **aic.json** | **Site identity + AI permissions + content routing** | **Whole site** | **Yes** |

## License

- **Specification text** (`spec/`, `docs/`): [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- **Schema, tooling, reference implementations** (`schemas/`, `examples/`): [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to propose changes to the spec, report issues, or contribute tooling.

## Links

- Website: [aic-manifest.org](https://aic-manifest.org)
- Specification: [spec/AIC_SPEC.md](spec/AIC_SPEC.md)
- JSON Schema: [schemas/v2.0.0/aic.schema.json](schemas/v2.0.0/aic.schema.json)
- Example: [examples/aic-allaboutbirds.json](examples/aic-allaboutbirds.json) (illustrative; not published by the site it describes)
