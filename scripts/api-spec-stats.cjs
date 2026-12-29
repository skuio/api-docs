/**
 * The size of the API, measured from openapi.yaml at build time. Every page or
 * file that states it reads it from here, because the hand-typed figures went
 * stale: in December 2026 the agent files still said "~3,200 operations, 6 MB"
 * for a spec of 12,008 operations and 88 MB.
 *
 *   docusaurus.config.ts   — customFields, for React and MDX (<ApiSpecStat />)
 *   finalize-build.mjs     — fills the {{API_…}} tokens in static/ files
 *   plugins/publish-openapi — the description in /openapi/index.json
 */
const fs = require("fs");

/** Operations are the `operationId:` lines merge-openapi.py emits at 6 spaces. */
function specStats(specPath) {
  const spec = fs.readFileSync(specPath);
  return {
    operations: (spec.toString("utf8").match(/^ {6}operationId:/gm) || []).length,
    megabytes: Math.round(spec.length / 1e6),
  };
}

/** Replaces {{NAME}} tokens. Throws on one it has no value for. */
function renderTokens(text, values) {
  return text.replace(/\{\{([A-Z_]+)\}\}/g, (token, name) => {
    if (!values[name]) throw new Error(`no value for ${token}`);
    return values[name].toLocaleString("en-US");
  });
}

module.exports = { specStats, renderTokens };
