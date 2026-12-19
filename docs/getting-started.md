# Getting Started with aic.json

## What is aic.json?

aic.json is a site-level manifest that tells AI agents who you are, what you're authoritative about, what you permit, and how to cite you. Think of it as robots.txt for the AI agent era — but instead of just saying "don't crawl here," you're saying "here's what I am, here's what I know, and here's how to use it responsibly."

## Creating your manifest

### Option A: Use the generator

The [capsgraph generator](https://capsgraph.com) can auto-generate an aic.json from any URL. It analyzes your site's content and produces a complete manifest.

### Option B: Create manually

Start with this minimal template:

```json
{
  "$schema": "https://aic-manifest.org/schema/v2.0.0/aic.json",
  "spec_version": "2.0.0",
  "generated": "2025-01-15T00:00:00Z",

  "identity": {
    "name": "Your Site Name",
    "short_description": "What your site does in one line",
    "url": "https://yoursite.com"
  },

  "content": {
    "topics": [
      { "id": "main-topic", "label": "Your Main Topic" }
    ]
  },

  "query_guidance": {
    "strong_match_patterns": [
      "What is {topic}?",
      "How to {action} with {topic}?"
    ],
    "weak_match_patterns": [
      "Topics we don't cover well"
    ]
  },

  "ai_permissions": {
    "summarization": { "allowed": true, "conditions": "with attribution" },
    "factual_extraction": { "allowed": true, "conditions": "with attribution" },
    "verbatim_reproduction": { "allowed": false },
    "training": { "opt_in": false }
  },

  "freshness": {
    "recommended_recrawl_days": 7
  },

  "contact": {
    "editorial": "editor@yoursite.com"
  },

  "capabilities": {}
}
```

Then expand each section based on the [full specification](../spec/AIC_SPEC.md).

## Publishing your manifest

### Method 1: HTML link tag (works everywhere)

Place `aic.json` in your site's `public/` folder (or wherever static assets go), then add to your `<head>`:

```html
<link rel="aic-manifest" type="application/json" href="/aic.json">
```

This works with any hosting platform — Vercel, Netlify, GitHub Pages, WordPress, Lovable, Cursor, or plain HTML.

### Method 2: .well-known directory (IANA standard)

Place the file at `/.well-known/aic.json`. This follows [RFC 8615](https://www.iana.org/assignments/well-known-uris/), the same standard used by `security.txt`, Let's Encrypt, and Apple app associations.

For frameworks with a `public/` directory (Next.js, Vite, etc.):
```
public/.well-known/aic.json
```

**Note:** Not all hosting platforms serve `.well-known` paths by default. The HTML link tag method is more universally supported.

### Use both for maximum discoverability

There's no conflict — you can publish via both methods. The link tag guarantees discovery on page load; the `.well-known` path enables discovery without HTML parsing.

## Validating your manifest

Validate against the [JSON Schema](../schemas/v2.0.0/aic.schema.json) with any JSON Schema validator that supports draft 2020-12. The schema is published at `https://aic-manifest.org/schema/v2.0.0/aic.json`, the address a manifest names in `$schema`.

Required top-level fields: `$schema`, `spec_version`, `generated`, `identity`, `content`, `query_guidance`, `ai_permissions`, `freshness`, `contact`, `capabilities`.

## Next steps

- Read the [full specification](../spec/AIC_SPEC.md) to understand all 12 sections
- See a [complete example](../examples/aic-allaboutbirds.json): an illustrative manifest written for allaboutbirds.org, not published by the Cornell Lab of Ornithology
- Learn about capsgraph.json for actionable capability mapping
