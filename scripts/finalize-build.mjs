/**
 * Post-build finalizer, chained after `docusaurus build` in package.json.
 *
 * 1. Restores the hand-curated static/llms.txt over the auto-generated one from
 *    @signalwire/docusaurus-plugin-llms-txt — plugin postBuild ordering is not
 *    controllable, and the curated file (with its agent-instructions section)
 *    must win at /llms.txt. Exhaustive machine discovery is served by
 *    /openapi/index.json and /sitemap.xml instead of a 3,400-line link dump.
 * 2. Fills the {{API_…}} tokens in the static files agents read (llms.txt,
 *    agents.md, the skills) with figures measured from this build's spec. An
 *    unknown token or a zero fails the build instead of being published.
 */
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import stats from "./api-spec-stats.cjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const staticDir = join(root, "static");
const buildDir = join(root, "build");

if (existsSync(buildDir)) {
  copyFileSync(join(staticDir, "llms.txt"), join(buildDir, "llms.txt"));
  console.log("[finalize-build] restored hand-curated llms.txt");

  const { operations, megabytes } = stats.specStats(join(root, "openapi.yaml"));
  const catalog = JSON.parse(readFileSync(join(buildDir, "openapi/index.json"), "utf8"));
  const values = {
    API_OPERATIONS: operations,
    API_SPEC_MB: megabytes,
    API_DOMAINS: catalog.tags.length,
  };

  for (const file of readdirSync(staticDir, { recursive: true })) {
    if (!/\.(md|txt)$/.test(file)) continue;
    const source = readFileSync(join(staticDir, file), "utf8");
    if (!source.includes("{{")) continue;
    writeFileSync(join(buildDir, file), stats.renderTokens(source, values));
    console.log(`[finalize-build] filled the API figures in ${file}`);
  }
}
