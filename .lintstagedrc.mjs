export default {
  "*.{ts,tsx,js,jsx}": ["biome check --write --no-errors-on-unmatched", "vitest related --run"],
  "*.css": ["stylelint --fix", "biome format --write --no-errors-on-unmatched"],
  "*.json": ["biome check --write --no-errors-on-unmatched"],
  "*.tsx": ["markuplint"],
};
