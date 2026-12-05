# @soujvnunes/eslint-config

## 0.13.0

### Minor Changes

- 3f8a7bf: `createBaseConfig` now takes `tailwindEntryPoint`, `design`, `allowArbitraryClasses`, `classMergeName`, `tailwindCwd` and `ignoreClasses`, so a package with no Next.js app runs the class rules too, and the Next preset keeps the rule set it had. Four refusals are new on both presets: `forwardRef` (an import or a call), `useContext` (an import or a call), a JSX element named by a member that ends in `.Provider` on an object whose name ends in `Context`, and a class that sets a property in brackets such as `[mask-type:alpha]` unless `allowArbitraryClasses` names the property. A repository meets the four at its upgrade and moves to `ref` as a prop, `use` and the context as its own provider in the same change.
- 9026740: The design class rules now hold every number to one of three unit sets. Spacing utilities take 0 and 4 to 96 in steps of 4, sizing utilities also take the layout units (84, 116, 136, 188, 220, 304, 356, 488, 576, 792, 932, 1280), `max-w-488` and `max-w-1280` pass while a named cap such as `max-w-xl` is still refused, and a width from a column count (`col-span-8`, `grid-cols-12`) or a fraction (`w-1/2`) is refused. A repository on the earlier scale (0, 4, 8, 12, 16, 24, 40, 64, 104 and 168, with every `max-w-*` refused) meets new refusals when it upgrades, and adopts the sets in the same change.

## 0.12.0

### Minor Changes

- e535e67: Add a `design` option, `boolean | { dark?: boolean }`, that appends seven design class entries to `better-tailwindcss/no-restricted-classes` on the Next preset when `tailwindEntryPoint` is set. They report a `sm:`, `md:`, `max-sm:` or `max-md:` variant, a `dark:` variant (unless `design: { dark: true }`), motion classes with no `motion-safe:` variant, a stock font size, a number outside 0, 4, 8, 12, 16, 24, 40, 64, 104 and 168 on a spacing or size utility, an opacity modifier on a colour utility and any `max-w-*` class. Left unset, nothing changes for a consumer.

## 0.11.0

### Minor Changes

- 7b2d1ef: Add `soujvnunes/one-component-per-client-file`, on at error in the Next preset's client-boundary block. In a file that opens with `'use client'` it keeps the first exported function component and reports every other module-level function declaration and every `const` holding a function, exported or not, unless that function's own body needs the browser (a hook or another client call, a handler or a function handed to a tag, a class component, a browser-only global) or the component hands it straight to client code (as an `on*` handler, a tag's `ref`, `action` or `formAction`, or a hook argument). A lowercase helper, a static sub-component and a second exported component that need no browser are reported; a `cva()` const and a closure inside the component are not. Expect it to report on a codebase whose client files carry helpers: move each one to its own module.

## 0.10.0

### Minor Changes

- 04c3c65: `soujvnunes/no-comments` now reports every JSDoc that no tool reads. The exception that kept a JSDoc on an exported symbol, on a member of an exported class, interface, type or enum, and on a key of an exported object is removed, and so is the `jsdoc` option: passing `{ jsdoc: 'never' }` is now a config error, so drop it. A JSDoc whose only content is a `@deprecated` tag stays, in JS and TS, beside the type annotations in a JS file and a lone `@internal`. The fix no longer deletes a comment that is all a block holds, since that left an empty block `no-empty` reports. Before adopting this version, remove the JSDoc comments a codebase still carries, or expect the lint to report each one.

## 0.9.0

### Minor Changes

- 812610e: New rule `soujvnunes/no-comments`, on at error in both `createBaseConfig` and `createNextConfig`, beside `soujvnunes/one-line-comments` on every JS and TS extension. It reports every comment in a code file: `//` and `/* */` comments, a `{/* */}` in JSX, a comment inside a JSX tag, and a JSDoc anywhere but directly above an exported symbol (`export * from` included, and a declaration a later `export { X }`, `export default X`, `export = X` or CommonJS `module.exports` or `exports.name` assignment names) or a declaration, member, property or signature inside an exported declaration and outside any function body (class, interface, type and enum members, signatures, keys of an exported object but not of one passed to a call, fields of a type literal in a parameter or a generic argument), or anything in a `declare global` block, a `declare module 'name'` block or a `declare namespace` in a file with no import or export.

  What stays: tool directives that do work, matched by name (`eslint-disable`, `@ts-expect-error`, `@ts-ignore`, `@ts-nocheck`, `@ts-check`, `prettier-ignore`, `biome-ignore`, coverage pragmas, minifier annotations such as `@__PURE__`, `webpack` and `turbopack` magic comments such as `webpackChunkName` and `turbopackIgnore`, `@vite-ignore`, `//# sourceMappingURL`, triple-slash references, `/* global */`, `@jsx` and its variants, `@vitest-environment`, `@jest-environment`, `@refresh reset`, `@license`, `@preserve`, `@format`, `@prettier`, `@internal` standing alone, `gitleaks:allow` anywhere in a one-line comment that trails code), the `/*!` banner, the `#!` line, and the JSDoc on an export. A comment that only opens with `@` or `#`, such as `// @todo`, is prose and reports. In a JS file, a JSDoc type annotation (`@type`, `@typedef`, `@satisfies` and the other tags `checkJs` reads, each carrying the type it takes) stays wherever it sits. That trailing `gitleaks:allow` and `@vitest-environment` are now directives for `one-line-comments` too. `{ jsdoc: 'never' }` reports the exported JSDoc as well, and a JSDoc holding an em dash is reported with no fix.

  `eslint --fix` deletes the comment, so adopting it is one fix pass plus a short hand list: a JSX container between text, a comment inside a tag, a multi-line comment with code on both of its edges, and a misplaced JSDoc holding an `@` tag. Move any reason worth keeping to the README before the pass.

- 09d3aa1: `no-restricted-syntax` selectors are now a keyed record composed per file convention instead of one array turned fully off on `page.tsx`, `layout.tsx` and root config files: those overrides now drop only the two export-default selectors and keep everything else, so a `lucide-react` import or an enum inside `page.tsx` is still caught.

  Three new selectors ride along in that same composition: a `lucide-react` import whose name does not end in `Icon` (`createLucideIcon`, `icons`, `dynamicIconImports` and any type-only import exempt), any import from `next/font/google`, and `cloneElement` both as a named `react` import and as `React.cloneElement`.

  `jsx-a11y`'s recommended rules now run at error on the Next preset, not just registered with zero rules, and `settings['jsx-a11y'].components` maps `Link`, `Image`, `Button` and `Input` to the native element each renders.

  Four more Next-preset additions: a `CallExpression[callee.name='cn'] > ConditionalExpression` ban (the callee name from the new `classMergeName` option, default `'cn'`), its own entry in the selector composition so the file-convention overrides cannot drop it independently; `better-tailwindcss/no-restricted-classes` bans an arbitrary-value utility class such as `text-[11px]` when `tailwindEntryPoint` is set, leaving a bracketed variant (`data-[state=open]:`, `[&_>_svg]:`) alone, with a new `allowArbitraryClasses` option for a shape with no theme token; `nextConfigModules` restricts a `next.config.ts`, `.mts` or `.cts` and the modules it names to relative imports (a `next.config.js` or `.mjs` stays in the default ignores); and two `Program`-selector overrides ban a barrel `**/index.{ts,tsx}` file and a loose file at a `**/features/*/*` root.

  Two additions on both presets: `**/utils/**` restricts `server-only`, `next/*`, `react`, `@/lib/*` and `@/app/*`, so a pure helper module never imports a server-only boundary; and `max-lines` caps a module at 300 lines (skipping blank lines and comments, exempting `**/*.test.*` and `**/copy/**`).

  New rule `soujvnunes/one-export-per-file` (one value export per module, a type export free of the count), always exported from the plugin but wired only through the new `strictExportGlobs` option, since a codebase with wide constants or phase-utility modules needs to adopt it folder by folder rather than repo-wide.

## 0.8.0

### Minor Changes

- 95a7ee6: Add two rules on the Next preset, both at error, for `.jsx` and `.tsx` files that open with `'use client'`. Next's `error` and `global-error` files are skipped, since Next requires them to be client components.

  - `soujvnunes/no-needless-use-client` reports the directive only when the file holds nothing a server module could not, judged by allow-list: server-safe module-level statements, component and type exports, tags a server component can render, and data handed to components, with no hook, handler, class component or browser global.
  - `soujvnunes/no-static-jsx-in-client` reports a subtree of three or more elements (the `minElements` option), or a run of static siblings under a dynamic parent, that reads only literals, imports and module constants whose value is itself static, which ships to the browser and hydrates for nothing. It reports only in a file that needs the client, or whose directive is kept by disabling the other rule on its line, so the two rules never give contradictory fixes; they share one analysis per file.

  Neither autofixes. The fix for the first is deleting the line; the fix for the second is rendering the markup in the server parent and passing it in as `children` or a named `ReactNode` prop.

  Probed on a Next app with 77 client files: 3 needless directives, all known, and 16 static subtrees in 8 files, all blocks a server parent could render. Before `error` files were exempt the first rule also reported the 9 in that app, which is why they are skipped.

  `oneLineCommentsPlugin` is now `soujvnunesPlugin`, one plugin object carrying all three rules. ESLint refuses two different plugin objects under one namespace, so a single object is what lets the rules share `soujvnunes/`. Its type now names only `meta`, the way typescript-eslint publishes its own plugin, since ESLint's plugin type rejects the context type of a typescript-eslint rule. The package now depends on `@typescript-eslint/utils`, already installed with `typescript-eslint`.

## 0.7.1

### Patch Changes

- 7bde219: `one-line-comments` treats a paragraph break inside a block comment the way it already treats a bare `//` between comment lines: two or more prose paragraphs make it a set of comments, reported without a fix, so a module header written as JSDoc is never welded into one line either. In a JSDoc the blank line before a tag block is that format's own layout rather than a second paragraph, so a description followed by `@param` still collapses. A `/*!` banner and a JSX comment are unaffected, since neither has a `//` form to move a paragraph into, and a break at either edge of the block is a stray that still collapses away. The verdict now lives in the one function that decides a block's legal one-line spelling, so it can no longer bypass the JSDoc, banner and JSX branches.

## 0.7.0

### Minor Changes

- aaba7eb: `one-line-comments` now reserves block comments for JSDoc, JSX and `/*!` banners. A single-line `/**` ends the run above it, so a `//` on the line before a JSDoc is legal; a JSDoc is out of place only when a prose comment sits directly under it, or when a prose doc is stacked on another doc, and that reports without a fix so its tags are never dropped. A directive line between a JSDoc and its code, and a tag-only doc stacked on another (`@typedef`, `@jsx` and `@jsxFrag`), stay legal. A plain `/* … */` outside JSX is an error, rewritten as `//` when nothing follows it on its line; a multi-line one collapses to `//` the same way, and a `/*!` banner collapses with its opener kept. A run of comment lines holding a bare `//` between two texts is a paragraph set: it reports without a fix and names the two remedies, one line per fact beside the code it describes, or moving the rationale out of the source. Machine-read annotations are exempt by shape rather than by list: a body opening with `@` or `#`, a block opening with a `tool:` prefix such as `node:coverage`, and every triple-slash directive.

## 0.6.0

### Minor Changes

- d1d877e: Add `soujvnunes/one-line-comments`, an own fixable rule, on at error. A comment occupies exactly one line however long it runs, so two failures are reported: any two adjacent own-line comments (a bare `//` between them does not make them two comments) and any block comment spanning lines, JSDoc included. A single-line `/** ... */` is fine. The fixer joins a run into one `//` and collapses a block to one line, so adoption is an `eslint --fix` pass rather than hand work.

  The package now also exports `oneLineComments` and `oneLineCommentsPlugin` for wiring the rule on its own. `createBaseConfig` and `createNextConfig` are unchanged.

  The rule works from comment tokens, never a line scan, so a line inside a template literal that starts with `//` is not a comment and is never reported.

  Four things it deliberately does NOT do, each because doing them corrupts code:

  - **A run containing a directive is exempt entirely.** Joining puts prose in front of the keyword and the tool stops seeing the directive, so a suppressed error silently returns; hoisting the directive instead yields an unknown-rule error that is neither fixable nor suppressible. A mixed `@ts-expect-error` plus `eslint-disable-next-line` run has no correct one-line form at all, since TypeScript skips intervening comment lines when matching its directive and ESLint does not. Covers the ESLint, TypeScript, Prettier, coverage, triple-slash reference and bundler pragma families.
  - **A run holding a block comment reports without a fix.** Rebuilding it as `//` from its value keeps the JSDoc star as content, so the symbol stops carrying documentation and `no-deprecated` goes quiet at every call site, and a `/*!` banner a minifier is meant to keep would be flattened.
  - **Adjacent JSX comment containers report without a fix.** Merging `{/* a */}` with `{/* b */}` means editing sibling nodes, and range surgery there can swallow a value-bearing expression.
  - **A block that holds the only line break between two tokens is reported without a fix.** A multi-line block comment counts as a line terminator for automatic semicolon insertion, so collapsing one can change what a function returns.
  - **A collapse that would emit a line terminator, lose the `/**` marker, or manufacture an early `*/` is refused.** The JSDoc star is content rather than a delimiter, so the interior is sliced off the raw text and every fix asserts on its finished string.

  It runs on its own config block covering `.js`, `.jsx`, `.mjs`, `.cjs`, `.ts`, `.tsx`, `.mts` and `.cts`, because the main block's glob reaches only the first four and a rule placed there would silently skip the rest.

## 0.5.1

### Patch Changes

- 97949e3: Exempt `proxy.{ts,tsx}` from `import-x/no-default-export` and `no-restricted-syntax` in the Next preset. Next 16 renamed the `middleware` file convention to `proxy`, and only `middleware` was listed, so a `proxy` file in the shape the framework requires could be flagged. `middleware` stays listed, since it is still valid on the edge runtime and a repo can be on either name.

## 0.5.0

### Minor Changes

- 8b722da: Stricter defaults, plus two rules removed.

  **No blank lines between statements.** `padding-line-between-statements` is now `{ blankLine: 'never', prev: '*', next: '*' }` with no exceptions, so padding is an error and `--fix` removes it. This covers the import block: `import-helpers/order-imports` moves to `newlinesBetween: 'never'` and `import-x/newline-after-import` is dropped, so groups stay ordered without being separated by whitespace.

  **No warning severity.** Every rule now either fails or is not present. Promoted to error: `no-explicit-any`, `no-non-null-assertion`, `no-nested-ternary`, `no-console`, `security/detect-non-literal-regexp`, `react/display-name`, `react/no-array-index-key`, `react/no-danger`, `react-hooks/exhaustive-deps`, `import-helpers/order-imports`. Adds `linterOptions.reportUnusedDisableDirectives: 'error'`, so a disable comment that suppresses nothing is an error too.

  **Type-aware rules enabled**: `no-floating-promises` (previously `off`), `no-misused-promises`, `await-thenable`, `no-deprecated` and `no-unnecessary-type-assertion`. Most are not autofixable and are the likeliest source of real findings when adopting this release.

  **Removed `security/detect-object-injection`.** It predates TypeScript narrowing and reports every `obj[key]`, including keys already narrowed to a literal union and plain array indexes. Use `noUncheckedIndexedAccess` and an own-key (`Object.hasOwn`) guard instead.

  **Removed `lines-around-comment`**, which never took effect: `eslint-config-prettier` is applied after the rule set and disables it.

  Upgrading is usually one `eslint --fix` pass plus a short list of genuine fixes from the type-aware rules.

## 0.4.1

### Patch Changes

- 89df975: Swept em dashes out of every source comment and package description, to keep the prose plain. No behaviour changes. The `lib` and `react` npm descriptions are the only reader-visible part.

## 0.4.0

### Minor Changes

- 4a644c0: `createNextConfig` gains an optional `tailwindEntryPoint`, the path to the Tailwind v4 CSS entry (the file with `@import "tailwindcss"` + `@theme`, e.g. `./app/tailwind.config.css`). When set, it wires the bundled `eslint-plugin-better-tailwindcss` correctness rules: `no-unknown-classes` (flags a class not registered in the theme, the dead token `tsc` and the build cannot see), `no-conflicting-classes`, and `no-concatenated-classes`. Only the correctness rules run, since class ordering stays with `prettier-plugin-tailwindcss`. Leave the option unset and the plugin stays off, so there is no behaviour change; without the entry the rule cannot resolve the theme and would flag every class. `tailwindcss` is an optional peer, and the plugin needs Node 20.19 or newer.

## 0.3.1

### Patch Changes

- 3c4914b: npm discoverability: add `keywords`, `homepage`, and `bugs` to every package; add the missing `@soujvnunes/stylelint-config` README, and correct the `@soujvnunes/prettier-config` install note (the Tailwind plugin is bundled, not a manual install).

## 0.3.0

### Minor Changes

- cdbad60: Bundle the TypeScript import resolver into `createNextConfig`. Next configs now wire `eslint-import-resolver-typescript` (added as a dependency) via `import-x/resolver-next`, passing the resolver object rather than a bare name so pnpm's non-hoisted layout resolves it. Consumers no longer install `eslint-import-resolver-typescript` or add a `settings['import-x/resolver']` block through `extend` — `@/…` alias and `.d.ts` type resolution work out of the box. The base config (`createBaseConfig`) is unchanged and stays on import-x's built-in node resolver.

## 0.2.0

### Minor Changes

- 9c63dde: Enforce the ambient-React convention. ESLint now bans importing the React default (`import React`), the React namespace (`import * as React`), and named React **type** imports — reference types via the ambient `React.*` namespace instead. Prettier collapses object literals onto a single line when they fit (`objectWrap: 'collapse'`), for smaller files.

## 0.1.0

### Minor Changes

- 57cc0bc: Initial release: shared ESLint config factories (`createBaseConfig`, `createNextConfig`) and the Prettier config factory (`createConfig`). Each takes an overrides object so consumers customize without forking.
