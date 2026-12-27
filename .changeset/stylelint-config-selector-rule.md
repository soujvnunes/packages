---
'@soujvnunes/stylelint-config': minor
---

`createConfig` takes a second argument, `{ refuseLooks: true }`, which turns on `soujvnunes/no-stylesheet-look`: under a selector that holds an attribute or a class, inside an `@scope` whose prelude holds one, and inside `@utility`, only custom properties are allowed, and `@apply` is refused everywhere. A utility named in the `ignoreUtilities` option of the rule may set a look. The base config also lets a nested rule and an `@supports` block sit inside `@utility` (`nesting-selector-no-missing-scoping-root` and `no-invalid-position-declaration` ignore that at-rule).
