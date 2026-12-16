import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["dist", ".astro", "docs", "public/vice"],
  },
  lint: {
    ignorePatterns: ["dist", ".astro", "docs", "public/vice"],
  },
  staged: {
    "*": "vp check --fix",
  },
});
