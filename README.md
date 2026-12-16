<div align="center">

<img src="public/ryuzcorp-logo.png" alt="Ryuz Corp logo" width="96" />

# Ryuz Corp

**We build the whole open-source web stack — and the platforms that run it.**

[Website](https://ryuzcorp.com) · [GitHub (`ryuzcorp`)](https://github.com/ryuzcorp) · [GitHub (`ilhajs`)](https://github.com/ilhajs) · [X](https://x.com/ryuzcorp) · [Discord](https://discord.gg/WnVTMCTz74)

</div>

## Stack & Products

| Layer          | Product                                                                  | Org        | What it does                                                                             |
| -------------- | ------------------------------------------------------------------------ | ---------- | ---------------------------------------------------------------------------------------- |
| **Platforms**  | [Outer](https://outer.now)                                               | `ryuzcorp` | Managed MCP app hosting for AI agents (`https://outer.now/mcp`). Apache-2.0.             |
| **Platforms**  | [Noite](https://noite.now)                                               | `ryuzcorp` | Self-hostable single-image PaaS for Cello apps. Apache-2.0.                              |
| **Runtime**    | [Cello](https://cello.ryuzcorp.com)                                      | `ryuzcorp` | Self-hosted Cloudflare Durable Objects & Workers on Linux + S3/R2/GCS/Azure. Apache-2.0. |
| **Full-Stack** | [VICE Stack](https://ryuzcorp.com/vice)                                  | `ryuzcorp` | Void · Ilha · Cello · Effect + StyleX + coatx (`bun create vice`, `vice mcp`). MIT.      |
| **UI**         | [Ilha](https://ilha.build)                                               | `ilhajs`   | Tiny isomorphic islands UI library, plus `@ilha/void` and `@ilha/astro`. MIT.            |
| **Styling**    | [coatx](https://coatx.ilha.build)                                        | `ilhajs`   | All 51 shadcn/ui components ported to StyleX with scoped OKLCH tokens. MIT.              |
| **Primitives** | [@ilha/ui-sdk](https://github.com/ilhajs/ilha/tree/main/packages/ui-sdk) | `ilhajs`   | Headless accessible primitives over `@ui-sdk/core` bound to Ilha atoms. MIT.             |

## Local Development

The VICE docs under `docs/` are a standalone Blume site with their own lockfile, served at `/vice/` by the single Astro dev server.

```sh
bun install
(cd docs && bun install)
bun run dev         # Astro dev server on :4321, serving prebuilt docs at /vice/
bun run dev --host  # expose the dev server on the local network
bun run build       # assembles the docs into dist/vice
bun run check       # checks both projects and builds
```

Restart the dev server to refresh the prebuilt docs at `/vice/`.
