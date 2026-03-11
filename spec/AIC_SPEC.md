# aic.json Specification v2.0.0

## What is aic.json?

An `aic.json` (AI + Capabilities) file is a machine-readable JSON manifest that websites publish at `/.well-known/aic.json` to make themselves visible, useful, and accurately represented by AI systems. It tells an AI everything it needs to understand a site's identity, authority, content structure, usage rules, and human capabilities — before crawling a single page.

**Publishing location:** `https://yourdomain.com/.well-known/aic.json` (RFC 8615)

### How it relates to existing standards

| Standard | Answers | aic.json Answers |
|----------|---------|------------------|
| robots.txt | "What may you crawl?" | "What may you do with what you find?" |
| llms.txt | "Here is my documentation" | "Here is my identity, authority, and capabilities" |
| Schema.org | "Here are my entities" | "Here is how to route queries and act on them" |
| OpenAPI | "Here are my API endpoints" | "Here is the human capability this API enables" |
| capsgraph.json | "Here is what humans can DO" | "Here is the full site manifest including capability index" |

aic.json complements all of these. It does not replace robots.txt, Schema.org, or sitemap.xml.

## Schema

### Top-level fields

- `$schema` — Always `"https://aic-manifest.org/schema/v2.0.0/aic.json"`
- `spec_version` — Always `"2.0.0"`
- `generated` — ISO-8601 UTC timestamp of when this file was generated

### The 12 sections

#### 1. identity (required)

Who operates this site, their credentials, and domains of expertise.

- `name` (required) — Site name
- `short_description` (required) — One-line summary
- `long_description` — Full description
- `url` (required) — Canonical site URL
- `language` — Primary language (ISO 639-1)
- `primary_audiences` — Array of audience labels
- `geographic_scope` — Array of regions/countries
- `organization` — Object: name, type (nonprofit_research, commercial, government, educational, media, individual), url, parent, established (year), funding_model, location
- `authority` — Object: domains_of_expertise (array), credentials (array), trust_signals (array)

#### 2. content (required)

What content types exist, what topics they cover, and which pages best answer specific queries.

- `content_types` — Array of objects: type, description, count, url_pattern, sections, update_cadence, evidence_type, structured_fields
- `topics` — Array of objects: id (kebab-case), label, intent_types (array of verbs like identify, compare, learn, track, contribute)
- `answer_surfaces` — Array of objects: url, title, content_type, topic_ids, evidence_type (expert_reviewed | editorial | primary_source_reporting | government_data_citation | user_generated), best_for_queries (array of natural-language questions), information_gain (optional string describing exclusive/original data)

#### 3. knowledge_entities (optional)

Structured facts about the site's core entities, with cross-references for knowledge graph linking.

- `description` — What entities this site is authoritative about
- `primary_entity_type` — Category label
- `count` — Approximate number
- `sample_entities` — Array (2-3 examples) with: name, canonical_url, external_ids (wikidata, domain-specific codes), key_facts (object of structured data), information_gain (array of {fact, evidence_type, source_url}), related entities, available_media
- `entity_url_template` — URL pattern with placeholders

#### 4. query_guidance (required)

Pattern-level routing signals — what queries this site can and cannot answer well.

- `description` — Summary
- `strong_match_patterns` — Array of query templates where this site is authoritative (use {placeholders})
- `weak_match_patterns` — Array of topics where coverage is limited. Honest self-limitation builds trust.

#### 5. actions (optional)

Intent-labeled endpoints for AI agent routing. Actions declare capabilities; the AI decides when to use them.

- Array of objects: id, label, description, url or url_template, intent (identify, compare, explore, track, contribute, support, etc.), type (companion_app, sister_project, etc.), accepts_parameters, platforms, note

#### 6. data_access (optional)

Programmatic access points — APIs, feeds, sitemaps.

- `apis` — Array: name, description, documentation_url, auth, formats, relation, useful_for
- `feeds` — Array: type (rss, atom), url, description
- `sitemaps` — Array of URLs
- `llms_txt` — URL or null
- `structured_data_formats` — Array (e.g., "schema.org/Article")

#### 7. citation_preferences (optional)

How the site wants to be attributed when AI systems cite its content.

- `preferred_name` — Display name for citations
- `preferred_format` — Template string with {placeholders}
- `examples` — Array of formatted citation examples
- `always_link_to` — "canonical_url" or "homepage"
- `attribution_required` — Boolean
- `prefer_page_level_over_site_level` — Boolean

#### 8. ai_permissions (required)

Granular rules for what AI systems may do with this site's content.

- `search_crawlers` — Object: policy, robots_txt URL
- `summarization` — Object: allowed (boolean), conditions (string)
- `factual_extraction` — Object: allowed, conditions
- `entity_extraction` — Object: allowed, conditions
- `verbatim_reproduction` — Object: allowed, conditions
- `media` — Object with sub-objects per media type: reproduce (boolean), reference_and_link (boolean)
- `training` — Object: opt_in (boolean), notes

#### 9. related_properties (optional)

Sister sites, companion apps, and related resources with routing guidance.

- Array of objects: name, url, relationship (sister_project, companion_app, media_source, educational_arm, parent_org), description, useful_for

#### 10. freshness (required)

How often content changes, and how often AI systems should re-check.

- Per-content-type update cadences (e.g., species_data_last_reviewed, articles_publish_cadence)
- `recommended_recrawl_days` — How often to re-fetch the aic.json itself
- `recommended_refetch_answer_surfaces_days` — How often to re-check answer surfaces
- `note` — Caveats about data currency

#### 11. contact (required)

How to reach the site for editorial questions, technical issues, or factual corrections.

- `editorial` — URL or email
- `technical` — URL or email
- `corrections` — Free text describing how to report errors

#### 12. capabilities (always present)

Shorthand capability index derived from capsgraph.json, or empty `{}` for informational-only sites.

When populated:
- `spec` — Capsgraph version string, e.g., `"capsgraph/1.1.0"`
- `capsgraph_url` — URL to full capsgraph.json, or null for standalone
- `topics` — Array of shorthand topic objects:
  - `slug` — Unique kebab-case identifier
  - `name` — Human capability name
  - `description` — What this capability covers
  - `skill_range` — [min, max] skill levels across all methods (e.g., ["S0", "S2"])
  - `max_hazard` — Highest hazard class across all methods (e.g., "H0")
  - `method_count` — Number of methods (bundles) available
  - `has_stop_rules` — Boolean: true if any method has safety boundaries
  - `prerequisite_slugs` — Array of topic slugs that should be understood first

When the site is purely informational with no actionable capabilities:
```json
"capabilities": {}
```

## Design Principles

1. **Structured facts, not scripted answers.** The AI synthesizes; the publisher provides verified data.
2. **Honest self-limitation builds trust.** `weak_match_patterns` is as important as `strong_match_patterns`.
3. **Capability descriptions, not behavioral instructions.** Actions and capabilities declare what they do; the AI decides when to use them.
4. **Complement, don't replace.** aic.json layers on top of robots.txt, schema.org, sitemap.xml, llms.txt, and capsgraph.json.
5. **Compact by design.** Sample entities + URL templates, not full catalogs. The file stays a few KB.
6. **Capabilities as first-class citizens.** The capabilities section connects the routing manifest to the action layer.

## Generation Rules

When generating an aic.json from page content:

- `$schema`: always `"https://aic-manifest.org/schema/v2.0.0/aic.json"`
- `spec_version`: always `"2.0.0"`
- `generated`: current UTC ISO-8601 timestamp
- Generate realistic, specific content — do not fabricate URLs, credentials, or statistics
- Use `evidence_type` honestly: only use `expert_reviewed` when content shows clear expert review signals
- `strong_match_patterns` should use {placeholder} syntax for parameterized queries
- `weak_match_patterns` should honestly describe coverage gaps
- `ai_permissions.verbatim_reproduction.allowed` should default to `false` unless the site explicitly permits it
- `ai_permissions.training.opt_in` should default to `false`
- When generating `capabilities` in standalone mode (no capsgraph), produce 3-6 lightweight topics with estimated skill ranges and hazard classes based on the content
- Set `capabilities.capsgraph_url` to `null` in standalone mode
- When a capsgraph exists, leave `capabilities` as `{}` — the pipeline will inject computed values
