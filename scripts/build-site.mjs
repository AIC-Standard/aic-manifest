// Builds aic-manifest.org into dist/ from the repository's own files, so the
// site cannot say something the spec, the guide or the schema does not.
//
//   /                              overview (written here)
//   /spec/                         spec/AIC_SPEC.md
//   /getting-started/              docs/getting-started.md
//   /schema/v2.0.0/aic.json        schemas/v2.0.0/aic.schema.json (its $id)
//   /examples/<name>.json          examples/
//   /.well-known/aic.json          this site's own manifest (also /aic.json)
//   /llms.txt /robots.txt /sitemap.xml /_headers /404.html
//
// Run: npm run build
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const ROOT = new URL("../", import.meta.url);
const SITE = "https://aic-manifest.org";
const VERSION = "2.0.0";
const SCHEMA_PATH = `/schema/v${VERSION}/aic.json`;
const REPO_URL = "https://github.com/AIC-Standard/aic-manifest";
/** The repository is private until its first public release. While false, the site links to nothing on GitHub. */
const REPO_PUBLIC = false;

const read = (path) => readFileSync(new URL(path, ROOT), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const SECTIONS = [
  ["identity", true, "Who operates the site, their expertise and authority signals"],
  ["content", true, "Content types, topics, and the pages that best answer specific queries"],
  ["knowledge_entities", false, "Structured facts about the site's core entities"],
  ["query_guidance", true, "Query patterns the site answers well, and those it does not"],
  ["actions", false, "Intent-labeled endpoints an agent can route a person to"],
  ["data_access", false, "APIs, feeds, sitemaps and llms.txt"],
  ["citation_preferences", false, "How the site wants to be attributed"],
  ["ai_permissions", true, "Rules for summarization, extraction, reproduction and training"],
  ["related_properties", false, "Sister sites and companion apps"],
  ["freshness", true, "Update cadences and how often to re-check"],
  ["contact", true, "Where to send editorial questions and corrections"],
  ["capabilities", true, "Capability index, or {} for an informational site"],
];

const PAGES = [
  { path: "/", title: "aic.json: the AI + Capabilities manifest", nav: "Overview" },
  { path: "/spec/", title: `aic.json specification v${VERSION}`, nav: "Specification" },
  { path: "/getting-started/", title: "Getting started with aic.json", nav: "Getting started" },
];

/** Links between the repository's Markdown files, as addresses on the site. */
function siteLinks(markdown) {
  return markdown
    .replace(/\]\((?:\.\.\/)?spec\/AIC_SPEC\.md\)/g, "](/spec/)")
    .replace(/\]\((?:\.\.\/)?docs\/getting-started\.md\)/g, "](/getting-started/)")
    .replace(/\]\((?:\.\.\/)?schemas\/v2\.0\.0\/aic\.schema\.json\)/g, `](${SCHEMA_PATH})`)
    .replace(/\]\((?:\.\.\/)?examples\/([\w.-]+\.json)\)/g, "](/examples/$1)");
}

function renderMarkdown(markdown) {
  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth }) => {
    const html = marked.Parser.parseInline(tokens);
    return depth === 1 ? `<h1>${html}</h1>\n` : `<h${depth} id="${slug(html)}">${html}</h${depth}>\n`;
  };
  return marked.parse(siteLinks(markdown), { renderer, gfm: true });
}

function layout({ path, title, description, body }) {
  const nav = PAGES.map(
    (p) => `<a href="${p.path}"${p.path === path ? ' aria-current="page"' : ""}>${p.nav}</a>`,
  ).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="aic-manifest" type="application/json" href="/.well-known/aic.json">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<header class="top">
  <a class="mark" href="/">aic<span>.json</span></a>
  <nav aria-label="Primary">${nav}<a href="${SCHEMA_PATH}">Schema</a>${REPO_PUBLIC ? `<a href="${REPO_URL}">GitHub</a>` : ""}</nav>
</header>
<main>
${body}
</main>
<footer>
  <p>Specification text is licensed CC-BY-4.0. The schema and examples are licensed Apache-2.0.</p>
  <p>Version ${VERSION}</p>
</footer>
</body>
</html>
`;
}

const MINIMAL = `{
  "$schema": "${SITE}${SCHEMA_PATH}",
  "spec_version": "${VERSION}",
  "generated": "2026-01-15T00:00:00Z",
  "identity": {
    "name": "Your Site Name",
    "short_description": "What your site does in one line",
    "url": "https://yoursite.com"
  },
  "content": {
    "topics": [{ "id": "main-topic", "label": "Your Main Topic" }]
  },
  "query_guidance": {
    "strong_match_patterns": ["What is {topic}?"],
    "weak_match_patterns": ["Topics we don't cover well"]
  },
  "ai_permissions": {
    "summarization": { "allowed": true, "conditions": "with attribution" },
    "verbatim_reproduction": { "allowed": false },
    "training": { "opt_in": false }
  },
  "freshness": { "recommended_recrawl_days": 7 },
  "contact": { "editorial": "editor@yoursite.com" },
  "capabilities": {}
}`;

function overview(examples) {
  const rows = SECTIONS.map(
    ([name, required, purpose]) =>
      `<tr><td><code>${name}</code></td><td>${required ? "Required" : "Optional"}</td><td>${esc(purpose)}</td></tr>`,
  ).join("\n");
  return `<section class="hero">
<p class="eyebrow">Open standard · v${VERSION}</p>
<h1>Tell AI systems who you are, before they guess.</h1>
<p class="lede"><code>aic.json</code> is a JSON manifest a website publishes at <code>/.well-known/aic.json</code>. It states the site's identity, what it is and is not a good source for, what AI systems may do with its content, and how it wants to be cited.</p>
<p class="actions"><a class="button" href="/getting-started/">Get started</a><a class="button quiet" href="/spec/">Read the specification</a></p>
</section>

<h2 id="what-it-adds">What it adds</h2>
<div class="table"><table>
<thead><tr><th>Format</th><th>Answers</th><th>aic.json answers</th></tr></thead>
<tbody>
<tr><td>robots.txt</td><td>What may you crawl?</td><td>What may you do with what you find?</td></tr>
<tr><td>llms.txt</td><td>Here is my documentation</td><td>Here is my identity, authority and capabilities</td></tr>
<tr><td>Schema.org</td><td>Here are my entities</td><td>Here is how to route queries and act on them</td></tr>
<tr><td>sitemap.xml</td><td>Here are my URLs</td><td>Here are the pages that answer specific questions</td></tr>
</tbody>
</table></div>
<p>It complements these formats and replaces none of them.</p>

<h2 id="a-minimal-manifest">A minimal manifest</h2>
<pre><code>${esc(MINIMAL)}</code></pre>
<p>Publish it at <code>/.well-known/aic.json</code>, and link it from your pages:</p>
<pre><code>${esc('<link rel="aic-manifest" type="application/json" href="/.well-known/aic.json">')}</code></pre>

<h2 id="the-12-sections">The 12 sections</h2>
<div class="table"><table>
<thead><tr><th>Section</th><th></th><th>Purpose</th></tr></thead>
<tbody>
${rows}
</tbody>
</table></div>

<h2 id="design-principles">Design principles</h2>
<ul>
<li><strong>Structured facts, not scripted answers.</strong> The publisher provides verified data; the AI system writes the answer.</li>
<li><strong>Honest self-limitation.</strong> Saying what a site is a weak source for matters as much as saying what it is strong for.</li>
<li><strong>Compact by design.</strong> Sample entities and URL templates, not full catalogs. The file stays a few kilobytes.</li>
</ul>

<h2 id="resources">Resources</h2>
<ul>
<li><a href="/spec/">Specification v${VERSION}</a></li>
<li><a href="/getting-started/">Getting started</a></li>
<li><a href="${SCHEMA_PATH}">JSON Schema</a> (draft 2020-12), served at the address manifests name in <code>$schema</code></li>
${examples.map((f) => `<li><a href="/examples/${f}">Example: <code>${f}</code></a>, an illustrative manifest</li>`).join("\n")}
<li><a href="/.well-known/aic.json">This site's own manifest</a></li>
</ul>`;
}

/** The manifest aic-manifest.org publishes about itself. */
export function siteManifest(now = new Date()) {
  return {
    $schema: `${SITE}${SCHEMA_PATH}`,
    spec_version: VERSION,
    generated: now.toISOString(),
    identity: {
      name: "aic.json",
      short_description:
        "The specification, JSON Schema and guide for aic.json, a manifest in which a website states its identity, content structure, AI permissions and citation preferences.",
      url: SITE,
      language: "en",
      primary_audiences: ["website owners", "developers of AI agents and crawlers"],
    },
    content: {
      content_types: [
        { type: "specification", description: `The aic.json specification, version ${VERSION}.`, count: 1, url_pattern: `${SITE}/spec/` },
        { type: "schema", description: "JSON Schema (draft 2020-12) for validating a manifest.", count: 1, url_pattern: `${SITE}/schema/v{version}/aic.json` },
        { type: "guide", description: "How to write and publish a manifest.", count: 1, url_pattern: `${SITE}/getting-started/` },
      ],
      topics: [
        { id: "aic-spec", label: "The aic.json format: sections, fields and rules", intent_types: ["learn", "implement"] },
        { id: "aic-publishing", label: "Writing, publishing and validating a manifest", intent_types: ["learn", "implement"] },
      ],
      answer_surfaces: [
        {
          url: `${SITE}/spec/`,
          title: `aic.json specification v${VERSION}`,
          content_type: "specification",
          topic_ids: ["aic-spec"],
          evidence_type: "primary_source_reporting",
          best_for_queries: ["what fields does aic.json have", "which aic.json sections are required"],
        },
        {
          url: `${SITE}/getting-started/`,
          title: "Getting started with aic.json",
          content_type: "guide",
          topic_ids: ["aic-publishing"],
          evidence_type: "primary_source_reporting",
          best_for_queries: ["how do I add aic.json to my site", "where should aic.json be published"],
        },
      ],
    },
    query_guidance: {
      description: "Authoritative for the aic.json format itself. Not a source for how any particular AI system treats the file.",
      strong_match_patterns: ["what is aic.json", "what does the {section} section of aic.json contain", "how do I publish aic.json", "aic.json schema"],
      weak_match_patterns: [
        "which AI crawlers or assistants read aic.json",
        "robots.txt, llms.txt or Schema.org in their own right",
        "search engine optimization advice",
      ],
    },
    data_access: {
      apis: [],
      feeds: [],
      sitemaps: [`${SITE}/sitemap.xml`],
      llms_txt: `${SITE}/llms.txt`,
      structured_data_formats: [],
    },
    citation_preferences: {
      preferred_name: "aic.json specification",
      preferred_format: `aic.json specification v${VERSION}. {url}`,
      always_link_to: "canonical_url",
      attribution_required: true,
    },
    ai_permissions: {
      search_crawlers: { policy: "allow", robots_txt: `${SITE}/robots.txt` },
      summarization: { allowed: true, conditions: "With attribution." },
      factual_extraction: { allowed: true },
      entity_extraction: { allowed: true },
      verbatim_reproduction: {
        allowed: true,
        conditions: "Specification text is CC-BY-4.0: reproduce with attribution. The schema and examples are Apache-2.0.",
      },
      training: { opt_in: true, notes: "Permitted under the licenses above." },
    },
    freshness: {
      recommended_recrawl_days: 30,
      recommended_refetch_answer_surfaces_days: 30,
      note: `Describes version ${VERSION}. A new version is published at a new schema address.`,
    },
    contact: REPO_PUBLIC
      ? { editorial: `${REPO_URL}/issues`, technical: `${REPO_URL}/issues`, corrections: `Open an issue at ${REPO_URL}/issues.` }
      : { corrections: "The specification's repository is not public yet. A contact address will be listed here when it is." },
    capabilities: {},
  };
}

function llmsTxt(examples) {
  return [
    "# aic.json",
    "",
    "> aic.json is a JSON manifest a website publishes at /.well-known/aic.json to state its identity, content structure, AI permissions and citation preferences.",
    "",
    "## Docs",
    "",
    `- [Specification v${VERSION}](${SITE}/spec/): the twelve sections and their fields`,
    `- [Getting started](${SITE}/getting-started/): a minimal manifest, and how to publish and validate it`,
    `- [JSON Schema](${SITE}${SCHEMA_PATH}): draft 2020-12 schema for validating a manifest`,
    "",
    "## Optional",
    "",
    ...examples.map((f) => `- [Example: ${f}](${SITE}/examples/${f}): an illustrative manifest`),
    `- [This site's manifest](${SITE}/.well-known/aic.json)`,
    "",
  ].join("\n");
}

const HEADERS = `# Manifests, the schema and the examples are fetched by validators and agents
# from other origins, so they are readable cross-origin.
/schema/*
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=3600
/examples/*
  Access-Control-Allow-Origin: *
/.well-known/aic.json
  Access-Control-Allow-Origin: *
/aic.json
  Access-Control-Allow-Origin: *
`;

export function build(outDir = new URL("dist/", ROOT)) {
  rmSync(outDir, { recursive: true, force: true });
  const write = (path, body) => {
    const url = new URL(path, outDir);
    mkdirSync(new URL("./", url), { recursive: true });
    writeFileSync(url, body);
  };
  const examples = readdirSync(new URL("examples/", ROOT)).filter((f) => f.endsWith(".json")).sort();

  write(
    "index.html",
    layout({
      path: "/",
      title: PAGES[0].title,
      description: "aic.json is an open standard: a manifest in which a website states its identity, content structure, AI permissions and citation preferences.",
      body: overview(examples),
    }),
  );
  write(
    "spec/index.html",
    layout({
      path: "/spec/",
      title: PAGES[1].title,
      description: `The aic.json specification, version ${VERSION}: the twelve sections, their fields, design principles and generation rules.`,
      body: `<article class="doc">${renderMarkdown(read("spec/AIC_SPEC.md"))}</article>`,
    }),
  );
  write(
    "getting-started/index.html",
    layout({
      path: "/getting-started/",
      title: PAGES[2].title,
      description: "Write a minimal aic.json, publish it at /.well-known/aic.json, and validate it against the JSON Schema.",
      body: `<article class="doc">${renderMarkdown(read("docs/getting-started.md"))}</article>`,
    }),
  );
  write(
    "404.html",
    layout({ path: "/404", title: "Page not found", description: "Page not found.", body: '<h1>Page not found</h1><p><a href="/">Back to the overview</a></p>' }),
  );

  write(SCHEMA_PATH.slice(1), read(`schemas/v${VERSION}/aic.schema.json`));
  for (const f of examples) write(`examples/${f}`, read(`examples/${f}`));
  cpSync(new URL("site/styles.css", ROOT), new URL("styles.css", outDir));

  const manifest = `${JSON.stringify(siteManifest(), null, 2)}\n`;
  write(".well-known/aic.json", manifest);
  write("aic.json", manifest);
  write("llms.txt", llmsTxt(examples));
  write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join("\n")}\n</urlset>\n`,
  );
  write("_headers", HEADERS);
  return outDir;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(`Built ${fileURLToPath(build())}`);
}
