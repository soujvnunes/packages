# @soujvnunes/packages

[![CI](https://github.com/soujvnunes/packages/actions/workflows/ci.yml/badge.svg)](https://github.com/soujvnunes/packages/actions/workflows/ci.yml)

Monorepo for the shared `@soujvnunes/*` packages.

## Packages

| Package | What |
| --- | --- |
| [`@soujvnunes/eslint-config`](./eslint-config) | Flat ESLint config factories (`createBaseConfig`, `createNextConfig`) |
| [`@soujvnunes/prettier-config`](./prettier-config) | Prettier config factory (`createConfig`) |
| [`@soujvnunes/stylelint-config`](./stylelint-config) | Stylelint config factory (`createConfig`), standard rules plus Tailwind v4 at-rules |
| [`@soujvnunes/util`](./util) | Zero-dependency utilities (subpath exports): type guards, throw-free `fetch` (`createApi`), an NDJSON reader, query strings |
| [`@soujvnunes/lib`](./lib) | Stateful modules (subpath exports): a Mongoose client and Typegoose bases |
| [`@soujvnunes/react`](./react) | React utilities (subpath exports): hooked-context, error-boundary, motion |
| [`@soujvnunes/nextjs`](./nextjs) | Next.js utilities (subpath exports): server-seeded, cookie-persisted state (`createPersistedToggle`) |
| [`@soujvnunes/ui`](./ui) | React parts that compose with `asChild` (`Typography`, `Palette`, `Structure`, `Icon`) and three overlays, on one Tailwind theme, with a [Storybook](https://sandbox--6af4b1d8205ec2517800544d.chromatic.com) |

Separate packages when deps are bundled (the configs); subpaths in one package when deps are peer or zero (`util`, `lib`, `react`, `nextjs`). `ui` is one package too, with a module per component and an index that re-exports them all, since its components share one stylesheet and one variable grammar.

This repo lints itself with the base preset of `@soujvnunes/eslint-config` and formats itself with `@soujvnunes/prettier-config`, minus the Tailwind plugin and its options, since no published module here holds Tailwind classes (only a few stories in the ui Storybook do). The ESLint config is stricter than most shared configs on a few points: no blank lines between statements, no warning severity (a rule either fails or is absent), and type-aware rules enabled. See [its README](./eslint-config#style-rules-worth-knowing-before-you-adopt) before adopting it elsewhere.

## Convention: every package is a customizable factory

Each package exposes a factory that takes an overrides object, so a consumer customizes without forking:

```js
// prettier.config.mjs
import { createConfig } from '@soujvnunes/prettier-config'
export default createConfig({ tailwindStylesheet: './src/app/tailwind.config.css' })

// eslint.config.mjs
import { createNextConfig } from '@soujvnunes/eslint-config'
export default createNextConfig({ ignores: ['generated/**'], importGroups: [/* project paths */] })
```

## Develop

```bash
pnpm install
pnpm dev         # the ui Storybook, on port 6006
pnpm test
pnpm lint
pnpm format
pnpm changeset   # record a change for release
```

Tests run on Vitest, one project per package, and sit next to the module they cover (`util/ellipses.ts` and `util/ellipses.test.ts`). The `react`, `nextjs` and `ui` projects run in jsdom against React Testing Library; every other project runs in node. Nothing reaches a real database or network: `lib/mongoose` runs against a mocked driver, and `createApi` against a stubbed `fetch`.

## CI

CI runs on the release pull request from `sandbox` into `main`, when it is marked ready and again on each push to it while it is ready. There is no weekly run, a draft starts no job, the secret scan included, and a pull request into any other branch runs nothing.

- `Changed paths` reads the release's changed files through git and tells the jobs below which of them to run.
- `Verify` runs `build`, `typecheck`, `test` and `lint` when the release changes any file beyond Markdown, `.changeset/`, `.gitignore`, `.prettierignore` and the release workflow.
- `Secret scan` runs gitleaks over the release's commits, with the `.gitleaks.toml` of `main`.
- `format` runs `pnpm format` on every ready release.
- `chromatic` builds the ui Storybook on each push to `sandbox` and publishes it to Chromatic.
- `release` publishes to npm on a push to `main`.

The Chromatic workflow builds the ui Storybook on each push to `sandbox`, every merge into it included, and publishes it to Chromatic, snapshotting only the stories a change reaches. The address then serves the release under test while its pull request is still a draft. Each build is a build of `sandbox`, and no branch is accepted automatically, so every visual change is accepted by hand in Chromatic. The published Storybook is at [sandbox--6af4b1d8205ec2517800544d.chromatic.com](https://sandbox--6af4b1d8205ec2517800544d.chromatic.com) and serves the component docs to agents at `/mcp`. The `main--` address no longer updates.

## Release

Each change merges into `sandbox`, and a release is the pull request from `sandbox` into `main`, opened as a draft and marked ready to run CI. Before the release is marked ready, the version bump is merged into `sandbox`: `pnpm run version` bumps the versions, writes the changelogs and deletes the consumed changesets. So the push to `main` that merges the release finds no pending changeset, and the release workflow publishes to npm. The script is `pnpm run version`, never `pnpm version`, which is pnpm's built-in command and would skip `changeset version`.

A "Version Packages" pull request opens only when a changeset reaches `main` unconsumed, and it starts no check when it opens; the bump is still made on `sandbox`. The release workflow opens it with the `RELEASE_PAT` secret, because a pull request or a push made with the default `GITHUB_TOKEN` starts no workflows, and falls back to `GITHUB_TOKEN` when the secret is unset.
