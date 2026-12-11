# Nusa Design System

A multi-brand, cross-platform enterprise design system, documented in Storybook.

- **Multi-brand** — several products share one codebase. A brand restyles accent colour, corner
  radius and typeface; behaviour and accessibility are shared.
- **Cross-platform** — design tokens are authored once (W3C Design Tokens JSON) and compiled to
  CSS, TypeScript, React Native, Swift, Jetpack Compose and Android XML.
- **Cross-device** — components are mobile-first and responsive without runtime JavaScript, and
  handle touch targets, input zoom, safe areas and hover for you.
- **Accessible** — WCAG 2.2 AA is the target. Colour contrast is unit-tested for every brand and
  theme on every build.

> "Nusa" and the sample brands (`lagoon`, `ember`, `orchid`) are placeholders. Rename them to your
> own products — see [Renaming](#renaming).

## Quick start

Requires Node 22.12+ and pnpm 10.

```bash
pnpm install
pnpm dev          # builds tokens, then starts Storybook on http://localhost:6006
```

| Command                                    | What it does                                                                      |
| ------------------------------------------ | --------------------------------------------------------------------------------- |
| `pnpm dev`                                 | Token build + Storybook dev server                                                |
| `pnpm build`                               | Tokens → React library → static Storybook (`apps/storybook/storybook-static`)     |
| `pnpm build:tokens`                        | Compile tokens for every platform into `packages/tokens/dist`                     |
| `pnpm test`                                | Token contrast tests + component unit tests                                       |
| `pnpm lint`                                | ESLint (TypeScript, React hooks, accessibility) and Stylelint                     |
| `pnpm typecheck`                           | Type-check every package                                                          |
| `pnpm --filter @nusa/tokens check:android` | Compile the Compose tokens and Android resources (JDK 17+, Android SDK for aapt2) |
| `pnpm --filter @nusa/tokens check:ios`     | Type-check the SwiftUI tokens (Xcode on macOS; any Swift 6 toolchain elsewhere)   |
| `pnpm changeset`                           | Describe a change for the next release                                            |

## Repository layout

```
packages/
  tokens/                 @nusa/tokens
    tokens/base/            primitives: palette, spacing, radius, typography, motion
    tokens/brand/           one file per product brand
    tokens/theme/           light.json, dark.json — semantic colours and elevation
    tokens/density/         compact.json
    scripts/build.mjs       Style Dictionary + one small emitter per platform
    scripts/generate-palette.mjs   OKLCH palette generator
    tokens.test.mjs         WCAG contrast tests (every brand × theme)
  react/                  @nusa/react
    src/components/<Name>/  component, styles and stories side by side
    src/components/components.test.tsx
apps/
  storybook/              documentation site
    .storybook/             config, brand/theme/density toolbar
    src/docs/               Welcome, Getting started, Foundations (MDX)
    src/blocks/             doc blocks driven by token metadata
    src/patterns/           full-screen examples (Sign in, Dashboard)
```

## How it fits together

```
tokens/*.json ──build──▶ dist/css/tokens.css ──▶ @nusa/react components ──▶ products (web)
                    ├──▶ dist/js (typed names, breakpoints)
                    ├──▶ dist/react-native ─────────────────────────────▶ products (RN)
                    ├──▶ dist/ios/*.swift ──────────────────────────────▶ products (iOS)
                    ├──▶ dist/android/** ───────────────────────────────▶ products (Android)
                    └──▶ dist/docs/tokens.json ──▶ Storybook foundation pages
```

Tokens have three tiers, and components only use the last one:

1. **Primitives** — `color.indigo.600`, `space.4`, `radius.lg`
2. **Brand** — `color.brand.*` points at one primitive hue (plus optional radius / font overrides)
3. **Semantic** — `color.fill.brand.strong`, `color.text.secondary`, `color.border.focus`, each
   with a light and a dark value

On the web, three data attributes switch everything at runtime:

```html
<html data-brand="nusa" data-theme="auto" data-density="default"></html>
```

## Common tasks

### Add a brand for a new product

1. Copy `packages/tokens/tokens/brand/lagoon.json` to `<your-brand>.json` and point
   `color.brand.*` at the hue you want. Optionally override `radius.control`,
   `radius.container` and `font.family.heading`.
2. `pnpm build:tokens`

The brand now exists in the CSS, the `Brand` TypeScript type, all native outputs, the contrast
tests and the Storybook toolbar. If the hue is not in the palette yet, add it to
`scripts/generate-palette.mjs` and run `pnpm --filter @nusa/tokens palette`.

### Add a component

1. Create `packages/react/src/components/<Name>/` with `<Name>.tsx`, `<Name>.css` and
   `<Name>.stories.tsx`.
2. Style it with semantic tokens only; prefix classes with `nusa-`.
3. Export it from `packages/react/src/index.ts`.
4. Add a test for its behaviour and accessibility contract.

### Add a platform

Each platform is one formatter function in `packages/tokens/scripts/build.mjs`. They all receive
the same resolved token list.

### Renaming

Search and replace `nusa` / `Nusa` / `@nusa` across the repository (package names, the CSS
prefix `--nusa-` / `.nusa-`, `PREFIX` in `scripts/build.mjs`), rename
`tokens/brand/nusa.json` and update `DEFAULT_BRAND`.

## Releasing

Versioning uses [Changesets](https://github.com/changesets/changesets); `@nusa/tokens` and
`@nusa/react` are versioned together.

CI (`.github/workflows/ci.yml`) runs four jobs:

| Job                  | What it checks                                                               |
| -------------------- | ---------------------------------------------------------------------------- |
| Lint, test and build | ESLint, Stylelint, type-check, tests, library build, static Storybook        |
| Android tokens       | Compose objects compile against Compose UI; XML resources compile with aapt2 |
| iOS tokens           | SwiftUI token files type-check against the iOS SDK on a macOS runner         |
| Deploy Storybook     | Publishes Storybook to GitHub Pages from `main` (off until you opt in)       |

To turn on the Storybook deploy: in the repository's Settings → Pages, set Source to
**GitHub Actions**, then add a repository variable `STORYBOOK_PAGES` with the value `true`
(Settings → Secrets and variables → Actions → Variables). GitHub Pages on a private repository
needs a paid GitHub plan, and on GitHub Team or Pro the published site is public.

## Status and next steps

This is the foundation release (v0.1): tokens, 25 components, documentation and tooling.
Known gaps, in rough priority order:

- **Overlay positioning** — `Tooltip` is positioned with CSS and does not flip at viewport edges.
  Menus, popovers and comboboxes should come with a positioning engine (CSS anchor positioning
  or Floating UI).
- **More components** — Menu, Combobox, DatePicker, Table, Toast, Pagination, Breadcrumbs, Drawer.
- **Native component libraries** — iOS, Android and React Native currently share tokens, not
  components.
- **Figma** — sync `tokens/*.json` with Figma variables (Tokens Studio or the Variables API) so
  design and code share one source.
- **Visual regression** — add Chromatic or Playwright screenshot tests, and a Stylelint rule
  that forbids primitive tokens and hard-coded colours in component CSS.
