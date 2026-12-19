// aic-manifest.org: a static site (dist/, from `npm run build`) served by
// Cloudflare as an assets-only Worker. Deploy: npm run deploy
import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "aic-manifest",
    compatibilityDate: "2026-12-01",
    assets: { notFoundHandling: "404-page" },
    // Custom domains: Cloudflare creates the DNS records and certificates.
    domains: ["aic-manifest.org", "www.aic-manifest.org"],
    // The workers.dev address stays on so the site can be checked before DNS moves.
    workersDev: true,
  },
});
