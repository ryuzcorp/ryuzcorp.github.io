import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { transformAsync } from "@babel/core";
import syntaxTypescript from "@babel/plugin-syntax-typescript";
import stylexBabelPlugin from "@stylexjs/babel-plugin";
import { defineConfig } from "astro/config";
import ilha from "@ilha/astro";

const HERE = import.meta.dirname;
const LANDING_DIR = path.join(HERE, "src", "landing");
const VIRTUAL_STYLEX_ID = "virtual:ryuz-stylex.css";
const RESOLVED_VIRTUAL_STYLEX_ID = `\0${VIRTUAL_STYLEX_ID}`;

function landingStylexFiles() {
  const out = [];
  for (const entry of readdirSync(LANDING_DIR, { withFileTypes: true })) {
    if (!entry.isFile() || !/\.[jt]sx?$/u.test(entry.name)) {
      continue;
    }
    const full = path.join(LANDING_DIR, entry.name);
    if (readFileSync(full, "utf8").includes("@stylexjs/stylex")) {
      out.push(full);
    }
  }
  return out.sort();
}

async function transformStylexFile(code, filename) {
  const transformed = await transformAsync(code, {
    babelrc: false,
    configFile: false,
    filename,
    plugins: [
      [syntaxTypescript, { isTSX: filename.endsWith(".tsx") }],
      [
        stylexBabelPlugin,
        {
          dev: false,
          genConditionalClasses: true,
          runtimeInjection: false,
          treeshakeCompensation: true,
          unstable_moduleResolution: {
            rootDir: HERE,
            type: "commonJS",
          },
        },
      ],
    ],
  });

  const meta = transformed?.metadata;

  return {
    code: transformed?.code ?? code,
    rules: Array.isArray(meta?.stylex) ? meta.stylex : [],
  };
}

function ryuzStylex() {
  return {
    name: "ryuz-landing-stylex",
    hooks: {
      "astro:config:setup"({ updateConfig }) {
        const rulesByFile = new Map();

        updateConfig({
          vite: {
            plugins: [
              {
                name: "ryuz-landing-stylex-vite",
                enforce: "pre",
                resolveId(id) {
                  if (id === VIRTUAL_STYLEX_ID) {
                    return RESOLVED_VIRTUAL_STYLEX_ID;
                  }
                  return undefined;
                },
                async load(id) {
                  if (id !== RESOLVED_VIRTUAL_STYLEX_ID) {
                    return undefined;
                  }
                  const files = landingStylexFiles();
                  for (const file of files) {
                    if (!rulesByFile.has(file)) {
                      const source = readFileSync(file, "utf8");
                      const { rules } = await transformStylexFile(source, file);
                      rulesByFile.set(file, rules);
                    }
                  }
                  const allRules = files.flatMap((file) => rulesByFile.get(file) ?? []);
                  return allRules.length > 0
                    ? stylexBabelPlugin.processStylexRules(allRules, {
                        useLayers: true,
                      })
                    : "/* ryuz stylex */";
                },
                async transform(code, id) {
                  const cleanId = id.split("?")[0] ?? id;
                  if (
                    !cleanId.includes("/src/landing/") ||
                    !/\.[jt]sx?$/u.test(cleanId) ||
                    !code.includes("@stylexjs/stylex")
                  ) {
                    return undefined;
                  }
                  const { code: nextCode, rules } = await transformStylexFile(code, cleanId);
                  rulesByFile.set(cleanId, rules);
                  return { code: nextCode, map: null };
                },
              },
            ],
          },
        });
      },
    },
  };
}

export default defineConfig({
  site: "https://ryuzcorp.com",
  output: "static",
  integrations: [ilha(), ryuzStylex()],
  vite: {
    plugins: [
      {
        name: "docs-directory-index",
        configureServer(server) {
          // Astro dev serves public files by exact filename, unlike Pages.
          server.middlewares.use((req, _res, next) => {
            req.url = req.url.replace(
              /^\/(vice|coatx)((?:\/[^./?]+)*)\/?(?=\?|$)/,
              "/$1$2/index.html",
            );
            next();
          });
        },
      },
    ],
  },
});
