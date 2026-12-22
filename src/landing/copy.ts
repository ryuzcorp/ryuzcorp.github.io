export interface ProductLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  license: string;
  command?: string;
  primaryLink: ProductLink;
  secondaryLink?: ProductLink;
  sourceLink: ProductLink;
}

export const PLATFORM_PRODUCTS: ProductItem[] = [
  {
    id: "outer",
    name: "Outer",
    description:
      "Hosting for the apps you build with an AI agent. You describe the app, your agent deploys it, and you get a live URL with storage, sign-in, and email.",
    icon: "/brands/outer.svg",
    license: "Apache-2.0",
    command: "https://outer.now/mcp",
    primaryLink: { label: "Visit outer.now", href: "https://outer.now", external: true },
    sourceLink: {
      label: "GitHub",
      href: "https://github.com/ryuzcorp/outer",
      external: true,
    },
  },
  {
    id: "noite",
    name: "Noite",
    description:
      "A self-hosted platform for running Cello apps on your own server. Push your code with git and get automatic HTTPS, deploy logs, and a data browser, all stored in one bucket you control.",
    icon: "/brands/noite.svg",
    license: "Apache-2.0",
    command: "curl -fsSL https://noite.now/run.sh | bash -s install",
    primaryLink: { label: "Visit noite.now", href: "https://noite.now", external: true },
    sourceLink: {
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
    description:
      "A self-hosted runtime for Cloudflare Workers and Durable Objects on your own Linux servers. Run small Worker apps and APIs without a separate control plane, storing state in SQLite and object storage you control.",
    icon: "/brands/cello.svg",
    license: "Apache-2.0",
    command: "curl -fsSL https://cello.ryuzcorp.com/install.sh | sh",
    primaryLink: {
      label: "Website & docs",
      href: "https://cello.ryuzcorp.com",
      external: true,
    },
    sourceLink: {
      label: "GitHub",
      href: "https://github.com/ryuzcorp/cello",
      external: true,
    },
  },
  {
    id: "vice",
    name: "VICE Stack",
    description:
      "A starter kit for building full-stack web apps with AI coding agents. Pick an app, website, or game template and get typed commands an agent can run, with deployment to Outer, Noite, or Cloudflare. UI convention: Ilha + @ilha/ui-sdk, styled with coatx.",
    icon: "/brands/vice.svg",
    license: "MIT",
    command: "bun create vice my-app --template app",
    primaryLink: { label: "VICE docs", href: "/vice/" },
    secondaryLink: { label: "Open builder", href: "/vice/new/" },
    sourceLink: {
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
    description:
      "A small UI library for pages rendered on the server that become interactive in the browser. Teams use it to add interactive widgets to content sites without shipping a heavy framework to the client.",
    icon: "/brands/ilha.svg",
    license: "MIT",
    command: "bun add ilha effect",
    primaryLink: { label: "Visit ilha.build", href: "https://ilha.build", external: true },
    sourceLink: {
      label: "GitHub",
      href: "https://github.com/ilhajs/ilha",
      external: true,
    },
  },
  {
    id: "coatx",
    name: "coatx",
    description:
      "A set of 51 ready-made interface components styled with StyleX and usable with any framework. Front-end developers use it to build consistent light and dark interfaces quickly, with or without the StyleX compiler.",
    icon: "/brands/coatx.svg",
    license: "MIT",
    command: "bun add coatx",
    primaryLink: { label: "coatx docs", href: "/coatx/" },
    sourceLink: {
      label: "GitHub",
      href: "https://github.com/ryuzcorp/vice/tree/main/packages/coatx",
      external: true,
    },
  },
  {
    id: "ui-sdk",
    name: "@ilha/ui-sdk",
    description:
      "Accessible keyboard, focus, and screen-reader behavior for Ilha apps, packaged as small importable helpers. Use it together with coatx to build menus, dialogs, and form controls without writing interaction code yourself.",
    icon: "/brands/ui-sdk.svg",
    license: "MIT",
    command: "bun add @ilha/ui-sdk @ui-sdk/core@0.1.0-beta.24 ilha effect",
    primaryLink: {
      label: "Package docs",
      href: "https://github.com/ilhajs/ilha/tree/main/packages/ui-sdk",
      external: true,
    },
    secondaryLink: {
      label: "npm",
      href: "https://www.npmjs.com/package/@ilha/ui-sdk",
      external: true,
    },
    sourceLink: {
      label: "GitHub",
      href: "https://github.com/ilhajs/ilha",
      external: true,
    },
  },
];
