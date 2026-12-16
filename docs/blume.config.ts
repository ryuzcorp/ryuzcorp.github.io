import ilha from "@ilha/astro";
import { vite as stylex } from "@stylexjs/unplugin";
import { defineConfig } from "blume";

export default defineConfig({
  agents: { llmsTxt: true },
  deployment: {
    base: "/vice",
    site: "https://ryuzcorp.com",
  },
  description:
    "VICE — the opinionated web stack: Void, Ilha, Cello and Effect, styled with StyleX + coatx. Agent-first, from idea to deploy.",
  github: {
    dir: "docs",
    owner: "ryuzcorp",
    repo: "ryuzcorp.github.io",
  },
  integrations: [
    ilha(),
    {
      name: "vice-stylex",
      hooks: {
        "astro:config:setup"({ command, updateConfig, injectScript }) {
          const dev = command === "dev";
          updateConfig({ vite: { plugins: [stylex({ dev, useCSSLayers: true })] } });
          if (dev) injectScript("page", 'import "virtual:stylex:runtime";');
        },
      },
    },
  ],
  logo: "/logo.svg",
  markdown: {
    code: {
      theme: { dark: "catppuccin-mocha", light: "catppuccin-latte" },
    },
  },
  navigation: {
    actions: [{ href: "https://ryuzcorp.com", label: "Ryuz Corp" }],
    repo: "https://github.com/ryuzcorp/vice",
    sidebar: [
      {
        icon: "rocket",
        items: ["/", "/quickstart"],
        label: "Get Started",
      },
      {
        icon: "layers",
        items: ["/stack/void", "/stack/ilha", "/stack/cello", "/stack/effect", "/stack/styling"],
        label: "Stack",
      },
      {
        icon: "layout-template",
        items: ["/templates/app", "/templates/website", "/templates/game"],
        label: "Templates",
        root: "/templates/app",
      },
      {
        icon: "blocks",
        items: [
          "/examples",
          "/examples/blog",
          "/examples/landing",
          "/examples/newsletter",
          "/examples/contact-form",
          "/examples/list-form",
          "/examples/passkeys",
          "/examples/photos",
          "/examples/stripe-checkout",
        ],
        label: "Examples",
        root: "/examples",
      },
      {
        icon: "file-text",
        items: ["/cli", "/agents", "/deploy", "/structure", "/changelog"],
        label: "Reference",
      },
    ],
    tabs: [
      { href: "/", icon: "book-open", label: "Docs", path: "/" },
      { href: "/examples", icon: "layout-grid", label: "Examples", path: "/examples" },
      { href: "/new", icon: "hammer", label: "Builder", path: "/new" },
    ],
  },
  // Skip Blume's React compiler pass so Vite honors tsconfig `jsxImportSource: "ilha"`.
  react: { compiler: false },
  seo: {
    og: { enabled: false },
    robots: true,
    sitemap: true,
  },
  theme: {
    accent: { dark: "#ffab87", light: "#a53a21" },
    background: { dark: "#100e23", light: "#fff6e8" },
    fonts: {
      body: "figtree",
      display: "space-grotesk",
      mono: "jetbrains-mono",
    },
    radius: "md",
  },
  title: "VICE",
});
