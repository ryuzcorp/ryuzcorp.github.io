export interface ProductLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  org: "ryuzcorp" | "ilhajs";
  tagline: string;
  description: string;
  icon: string;
  iconAlt: string;
  license: string;
  stage: string;
  highlights: string[];
  command?: string;
  primaryLink: ProductLink;
  secondaryLink: ProductLink;
  extraLink?: ProductLink;
}

export interface StackLayer {
  index: string;
  name: string;
  org: "ryuzcorp" | "ilhajs";
  role: string;
  contract: string;
  anchor: string;
  products: {
    name: string;
    icon: string;
    href: string;
    external?: boolean;
  }[];
}

export interface PrincipleItem {
  index: string;
  title: string;
  body: string;
}

export const STACK_LAYERS: StackLayer[] = [
  {
    index: "04",
    name: "Platforms",
    org: "ryuzcorp",
    role: "Run apps for AI agents or self-host your own PaaS.",
    contract: "Deploy via MCP (outer.now/mcp) or git push · automated TLS, logs & data browser",
    anchor: "#platforms",
    products: [
      { name: "Outer", icon: "/brands/outer.svg", href: "https://outer.now", external: true },
      { name: "Noite", icon: "/brands/noite.svg", href: "https://noite.now", external: true },
    ],
  },
  {
    index: "03",
    name: "Runtime",
    org: "ryuzcorp",
    role: "Self-hosted Cloudflare Durable Objects & Workers on Linux.",
    contract: "Serves dist/wrangler.json · single-writer SQLite cells backed by S3, R2, GCS, or Azure",
    anchor: "#runtime-stack",
    products: [
      {
        name: "Cello",
        icon: "/brands/cello.svg",
        href: "https://cello.ryuzcorp.com",
        external: true,
      },
    ],
  },
  {
    index: "02",
    name: "Full-Stack",
    org: "ryuzcorp",
    role: "One opinionated, agent-first setup wired end to end.",
    contract: "Void · Ilha · Cello · Effect + StyleX + coatx · bun create vice & vice mcp",
    anchor: "#runtime-stack",
    products: [
      { name: "VICE Stack", icon: "/brands/vice.svg", href: "https://vice.ryuz.eu", external: true },
    ],
  },
  {
    index: "01",
    name: "UI & Styling",
    org: "ilhajs",
    role: "Isomorphic islands, StyleX recipes, and headless primitives.",
    contract: "Atoms + DOM morphing · scoped OKLCH tokens · data-* / aria-* state attributes",
    anchor: "#ilhajs",
    products: [
      { name: "Ilha", icon: "/brands/ilha.svg", href: "https://ilha.build", external: true },
      { name: "coatx", icon: "/brands/coatx.svg", href: "https://coatx.ilha.build", external: true },
      {
        name: "@ilha/ui-sdk",
        icon: "/brands/ui-sdk.svg",
        href: "https://github.com/ilhajs/ilha/tree/main/packages/ui-sdk",
        external: true,
      },
    ],
  },
];

export const PLATFORM_PRODUCTS: ProductItem[] = [
  {
    id: "outer",
    name: "Outer",
    org: "ryuzcorp",
    tagline: "Your agent builds it. Outer runs it.",
    description:
      "Managed app hosting for AI agents over MCP. Agents write VICE apps with Ilha + Void, commit over https://outer.now/mcp, and ship live URLs with D1, KV, Durable Objects, R2, sign-in, and email.",
    icon: "/brands/outer.svg",
    iconAlt: "Outer logo",
    license: "Apache-2.0",
    stage: "Managed · Open Beta",
    highlights: [
      "Connect Claude, Codex, or any MCP client at outer.now/mcp",
      "Every deploy returns live URL, log tail, or exact lines to fix",
      "Built-in D1, KV, Durable Objects, R2, queues, cron, and email",
    ],
    command: "https://outer.now/mcp",
    primaryLink: { label: "Visit outer.now", href: "https://outer.now", external: true },
    secondaryLink: {
      label: "GitHub",
      href: "https://github.com/ryuzcorp/outer",
      external: true,
    },
  },
  {
    id: "noite",
    name: "Noite",
    org: "ryuzcorp",
    tagline: "The app platform you own.",
    description:
      "A single-image, self-hostable PaaS for Cello apps. Deploy Workers and VICE apps with git push, inspect D1, R2, and Durable Objects in the dashboard, and keep every byte in one S3-compatible bucket.",
    icon: "/brands/noite.svg",
    iconAlt: "Noite logo",
    license: "Apache-2.0",
    stage: "Self-Hosted · Alpha",
    highlights: [
      "Automatic Caddy TLS, scale-to-zero, and one-click rollbacks",
      "Live logs, latency & error metrics, and D1 / R2 / DO data browser",
      "Passkey accounts, per-app roles, and unprivileged tenant sandboxes",
    ],
    command: "curl -fsSL https://noite.now/run.sh | bash -s install",
    primaryLink: { label: "Visit noite.now", href: "https://noite.now", external: true },
    secondaryLink: {
      label: "GitHub",
      href: "https://github.com/ryuzcorp/noite",
      external: true,
    },
  },
];

export const RUNTIME_STACK_PRODUCTS: ProductItem[] = [
  {
    id: "cello",
    name: "Cello",
    org: "ryuzcorp",
    tagline: "Self-hosted Cloudflare Durable Objects & Workers on Linux.",
    description:
      "Runs V8 Workers and single-writer SQLite Durable Objects backed directly by S3, R2, GCS, or Azure Blob — with no separate control plane or consensus cluster to operate.",
    icon: "/brands/cello.svg",
    iconAlt: "Cello logo",
    license: "Apache-2.0",
    stage: "Runtime",
    highlights: [
      "~7 ms p99 warm reads and ~25 ms p99 RPO=0 fleet writes",
      "~11 s tail failover with no Raft cluster or external coordinator",
      "311 / 311 workerd-diff compatibility tests passing across Workers APIs",
    ],
    command: "curl -fsSL https://cello.ryuzcorp.com/install.sh | sh",
    primaryLink: {
      label: "Visit cello.ryuzcorp.com",
      href: "https://cello.ryuzcorp.com",
      external: true,
    },
    secondaryLink: {
      label: "GitHub",
      href: "https://github.com/ryuzcorp/cello",
      external: true,
    },
  },
  {
    id: "vice",
    name: "VICE Stack",
    org: "ryuzcorp",
    tagline: "Void · Ilha · Cello · Effect + StyleX + coatx.",
    description:
      "The opinionated web stack that powers Outer and Noite apps. Two templates (app and website), eight composable examples, AGENTS.md in every repo, JSON output on every command, and a stdio MCP server.",
    icon: "/brands/vice.svg",
    iconAlt: "VICE Stack logo",
    license: "MIT",
    stage: "Full-Stack",
    highlights: [
      "Shared apply engine matched byte-for-byte with Outer's Rust mirror",
      "8 composable features: passkeys, photos, Stripe, blog, forms & more",
      "Interactive /new builder plus vice create-json and vice mcp",
    ],
    command: "bun create vice my-app --template app",
    primaryLink: { label: "Read VICE docs", href: "https://vice.ryuz.eu", external: true },
    secondaryLink: { label: "Open /new builder", href: "https://vice.ryuz.eu/new", external: true },
    extraLink: {
      label: "GitHub",
      href: "https://github.com/ryuzcorp/vice",
      external: true,
    },
  },
];

export const ILHAJS_PRODUCTS: ProductItem[] = [
  {
    id: "ilha",
    name: "Ilha",
    org: "ilhajs",
    tagline: "Tiny isomorphic islands UI library.",
    description:
      "Render components on the server and hydrate only interactive islands — around 5× less client JS than whole-page hydration. Atoms + direct DOM morphing, no VDOM, no compiler required. Ships @ilha/void and @ilha/astro.",
    icon: "/brands/ilha.svg",
    iconAlt: "Ilha logo",
    license: "MIT",
    stage: "UI + Void Plugin",
    highlights: [
      "Same TSX function for SSR and local hydration",
      "@ilha/void full-stack Vite plugin for Workers",
      "@ilha/astro integration for content sites",
    ],
    primaryLink: { label: "Visit ilha.build", href: "https://ilha.build", external: true },
    secondaryLink: {
      label: "GitHub",
      href: "https://github.com/ilhajs/ilha",
      external: true,
    },
  },
  {
    id: "coatx",
    name: "coatx",
    org: "ilhajs",
    tagline: "shadcn/ui ported to StyleX.",
    description:
      "All 51 shadcn/ui components as framework-neutral StyleX recipes with scoped OKLCH tokens and pre-compiled atomic CSS. Zero-compiler class strings work in Ilha, React, Solid, Vue, Svelte, or plain HTML.",
    icon: "/brands/coatx.svg",
    iconAlt: "coatx logo",
    license: "MIT",
    stage: "Design System",
    highlights: [
      "51 components with scoped light & dark OKLCH tokens",
      "Pre-compiled layered CSS — no global reset",
      "Styles data-* and ARIA states from @ui-sdk/* directly",
    ],
    primaryLink: {
      label: "Visit coatx.ilha.build",
      href: "https://coatx.ilha.build",
      external: true,
    },
    secondaryLink: {
      label: "GitHub",
      href: "https://github.com/ilhajs/coatx",
      external: true,
    },
  },
  {
    id: "ui-sdk",
    name: "@ilha/ui-sdk",
    org: "ilhajs",
    tagline: "Headless accessible primitives for Ilha.",
    description:
      "Ilha bindings for @ui-sdk/core headless behaviors across 80+ tree-shakeable subpath exports. Keyboard navigation, focus management, and ARIA attributes driven by Ilha atoms with zero shipped CSS.",
    icon: "/brands/ui-sdk.svg",
    iconAlt: "@ilha/ui-sdk logo",
    license: "MIT",
    stage: "Headless A11y",
    highlights: [
      "80+ tree-shakeable subpath exports",
      "Emits standard data-* / aria-* state attributes",
      "Pairs directly with coatx recipes and StyleX",
    ],
    primaryLink: {
      label: "Package & docs",
      href: "https://github.com/ilhajs/ilha/tree/main/packages/ui-sdk",
      external: true,
    },
    secondaryLink: {
      label: "npm",
      href: "https://www.npmjs.com/package/@ilha/ui-sdk",
      external: true,
    },
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: "01",
    title: "Own the critical path",
    body: "UI primitives, styling recipes, full-stack templates, the Workers runtime, and the hosting platforms are engineered and versioned together — no glue code drifting across third-party adapters.",
  },
  {
    index: "02",
    title: "Agent-first by default",
    body: "Every tool exposes machine-readable contracts alongside its human UI: AGENTS.md in generated apps, --json CLI output, llms.txt on every docs site, and native MCP servers in Outer and VICE.",
  },
  {
    index: "03",
    title: "Open source & measured at the tail",
    body: "Core infrastructure ships under Apache-2.0 and MIT so you can inspect it or self-host it on your own bucket. Performance is reported at p99 and verified against automated compatibility suites.",
  },
];
