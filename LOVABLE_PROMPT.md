# Lovable Prompt: aic-manifest.org

Paste everything below the line into Lovable as the initial prompt.

---

Build a single-page website for **aic-manifest.org** — the home of the AIC (AI + Capabilities) JSON manifest format, an open standard for helping AI agents understand what a website is, what it's authoritative about, what it permits, and how to cite it.

## Design direction

Clean, modern developer-docs style. Think stripe.com/docs meets json-schema.org. Dark/light mode toggle. Monospace accents for code. Muted color palette with one accent color (blue or teal). No illustrations — let the content breathe. Mobile-responsive.

## Tech stack

React + TypeScript + Tailwind CSS + Vite. Use shadcn/ui components. No backend needed — this is a static informational site.

## Page structure (single scrolling page with sticky nav)

### 1. Hero section

Headline: **"Before AI crawls your site, tell it who you are."**

Subhead: "aic.json is an open standard that lets website owners declare their identity, authority, content structure, permissions, and citation preferences — so AI agents can discover and respect your site without guessing."

Two CTAs:
- "Read the Spec" (scrolls to spec section)
- "View on GitHub" (links to https://github.com/anthropics/aic-manifest — placeholder URL, will be updated)

Below the CTAs, show a minimal JSON preview in a styled code block:

```json
{
  "$schema": "https://aic-manifest.org/schema/v2.0.0/aic.json",
  "spec_version": "2.0.0",
  "identity": {
    "name": "All About Birds",
    "short_description": "Authoritative bird guide from Cornell Lab of Ornithology",
    "url": "https://www.allaboutbirds.org"
  },
  "ai_permissions": {
    "summarization": { "allowed": true, "conditions": "with attribution" },
    "verbatim_reproduction": { "allowed": false }
  },
  "contact": {
    "editorial": "cornellbirds@cornell.edu"
  }
}
```

### 2. "Why aic.json?" section

Three cards in a row:

**Identity & Authority** — "Declare who operates your site, your domains of expertise, credentials, and trust signals. AI agents can assess source reliability before using your content."

**Permissions & Citation** — "Set clear rules for summarization, extraction, verbatim reproduction, and training. Specify exactly how you want to be cited."

**Discovery & Routing** — "Map your content types, topics, answer surfaces, and actions so AI agents can route queries to the right pages without blind crawling."

### 3. "How it compares" section

A comparison table with these columns: Format | Purpose | Scope | AI-Aware

Rows:
- robots.txt | Crawler access control | URL patterns | No
- llms.txt | Documentation for LLMs | Free-text guidance | Partial
- Schema.org | Structured entity data | Per-page markup | No
- OpenAPI | API endpoint descriptions | API routes | No
- sitemap.xml | URL discovery | URL list | No
- **aic.json** | **Site identity + AI permissions + content routing** | **Whole site** | **Yes**

### 4. "The 12 Sections" section

An accordion or expandable list showing each section with a one-line description and a small JSON example. The 12 sections:

1. **identity** (required) — Site operator credentials, expertise domains, authority signals
2. **content** (required) — Content types, topics, and answer surfaces
3. **knowledge_entities** (optional) — Structured facts about core entities with external IDs
4. **query_guidance** (required) — Strong and weak match query patterns for routing
5. **actions** (optional) — Intent-labeled endpoints for AI agent routing
6. **data_access** (optional) — APIs, feeds, sitemaps, llms.txt references
7. **citation_preferences** (optional) — How the site wants to be attributed
8. **ai_permissions** (required) — Granular rules for summarization, extraction, reproduction, training
9. **related_properties** (optional) — Sister sites and companion apps with routing hints
10. **freshness** (required) — Update cadences and recommended recrawl intervals
11. **contact** (required) — Editorial, technical, and corrections contacts
12. **capabilities** (required) — Shorthand capability index (derived from capsgraph.json)

For each section, show the name, required/optional badge, one-line description, and a small inline code example when expanded.

### 5. "Get Started" section

Three steps with code blocks:

**Step 1: Generate your manifest**
"Use the capsgraph generator or create one manually."
Link to https://capsgraph.com (placeholder) for the generator tool.

**Step 2: Add to your site**
Show two options in tabs:

Tab "HTML link tag (recommended)":
```html
<link rel="aic-manifest" type="application/json" href="/aic.json">
```
"Place aic.json in your public/ folder and add this tag to your <head>. Works with any hosting."

Tab ".well-known (IANA standard)":
```
public/.well-known/aic.json
```
"Place the file at /.well-known/aic.json. This follows the IANA well-known URI standard (RFC 8615), used by security.txt and other machine-discoverable metadata. AI agents check this path automatically, but not all hosting platforms serve it by default."

**Step 3: Validate**
"Paste your aic.json to check conformance." Include a textarea input where users can paste JSON. On paste, validate against required fields ($schema, spec_version, generated, identity, content, query_guidance, ai_permissions, freshness, contact, capabilities) and show green checkmarks or red X marks for each. This is a client-side-only validator — no API needed.

### 6. "Full Example" section

A large, syntax-highlighted, collapsible JSON code block showing a complete real-world aic.json example (the All About Birds manifest). Include a "Copy" button. Show it collapsed by default with a "Show full example (625 lines)" toggle.

### 7. "Open Standard" section

"aic.json is an open, community-driven format. The specification is licensed under CC-BY-4.0. Tooling and reference implementations are Apache-2.0."

Three links:
- "Specification" → links to /spec in the GitHub repo
- "JSON Schema" → links to /schemas in the GitHub repo
- "Contributing" → links to CONTRIBUTING.md in the GitHub repo

GitHub star/fork badges.

### 8. Footer

"aic-manifest.org" | "Spec v2.0.0" | GitHub link | "Licensed under CC-BY-4.0 (spec) and Apache-2.0 (tooling)"

## Additional requirements

- All code blocks should have a "Copy" button that copies content to clipboard
- The JSON validator in the Get Started section should work entirely client-side
- Use smooth scroll for internal navigation links
- The sticky nav should have: Logo ("aic.json"), Why, Sections, Get Started, Example, GitHub
- Deploy-ready as a static site (Vite build output)
- Responsive: single column on mobile, multi-column on desktop where noted
- Add appropriate meta tags for SEO: title "aic.json — AI + Capabilities Manifest", description about the open standard
