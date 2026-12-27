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
| **Styling**    | [coatx](https://ryuzcorp.com/coatx)                                      | `ryuzcorp` | All 51 shadcn/ui components ported to StyleX with scoped OKLCH tokens. MIT.              |
| **Primitives** | [@ilha/ui-sdk](https://github.com/ilhajs/ilha/tree/main/packages/ui-sdk) | `ilhajs`   | Headless accessible primitives over `@ui-sdk/core` bound to Ilha atoms. MIT.             |

## Local Development

The VICE docs under `docs/` are a standalone Blume site with their own lockfile, served at `/vice/` by the single Astro dev server. The coatx docs live in the [vice repo](https://github.com/ryuzcorp/vice/tree/main/packages/coatx/website) and are served at `/coatx/` the same way. So are those of [BLADE](https://github.com/ryuzcorp/blade/tree/main/website) at `/blade/` and [Bless](https://github.com/ryuzcorp/bless/tree/main/website) at `/bless/`, from `../blade` and `../bless` or `BLADE_WEBSITE_DIR` and `BLESS_WEBSITE_DIR`.

A push here deploys all of them. After a change in one of the other repositories, run `gh workflow run pages.yml`, or wait for the build of every night.

```sh
bun install
(cd docs && bun install)
bun run dev         # Astro dev server on :4321, serving prebuilt docs
bun run dev --host  # expose the dev server on the local network
bun run build       # assembles the docs into dist/
bun run check       # checks both projects and builds
```

`build:coatx-docs` builds the vice checkout at `../vice` by default; point `COATX_WEBSITE_DIR` elsewhere to override. The coatx site needs its library built and its own dependencies installed first:

```sh
(cd ../vice/packages/coatx && bun install && bun run build)
rm -rf ../vice/packages/coatx/website/node_modules/coatx
(cd ../vice/packages/coatx/website && bun install --frozen-lockfile)
```

Restart the dev server to refresh the prebuilt docs.
