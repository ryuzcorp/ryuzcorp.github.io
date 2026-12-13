import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["dist", ".astro"],
  },
  lint: {
    ignorePatterns: ["dist", ".astro"],
  },
  staged: {
    "*": "vp check --fix",
  },
});
