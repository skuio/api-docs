/**
 * Makes webpack's persistent cache (node_modules/.cache/webpack) reusable
 * across CI runs.
 *
 * Webpack decides whether a cached module is still valid from the file's
 * modification time by default. In CI every file is new on every run (fresh
 * checkout, docs/api regenerated), so nothing would ever be reused. With
 * content hashes instead, a module is reused exactly when its bytes are the
 * same as last time.
 */
module.exports = function webpackHashSnapshot() {
  return {
    name: "webpack-hash-snapshot",
    configureWebpack() {
      if (process.env.WEBPACK_HASH_SNAPSHOT !== "on") return {};
      return {
        snapshot: {
          module: { hash: true },
          resolve: { hash: true },
          buildDependencies: { hash: true },
          resolveBuildDependencies: { hash: true },
        },
      };
    },
  };
};
