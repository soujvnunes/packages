---
'@soujvnunes/eslint-config': minor
---

`createBaseConfig` now takes `tailwindEntryPoint`, `design`, `allowArbitraryClasses`, `classMergeName`, `tailwindCwd` and `ignoreClasses`, so a package with no Next.js app runs the class rules too, and the Next preset keeps the rule set it had. Four refusals are new on both presets: `forwardRef` (an import or a call), `useContext` (an import or a call), a JSX element named by a member that ends in `.Provider` on an object whose name ends in `Context`, and a class that sets a property in brackets such as `[mask-type:alpha]` unless `allowArbitraryClasses` names the property. A repository meets the four at its upgrade and moves to `ref` as a prop, `use` and the context as its own provider in the same change.
