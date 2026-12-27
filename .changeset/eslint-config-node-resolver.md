---
'@soujvnunes/eslint-config': patch
---

`createBaseConfig` now passes import-x's node resolver as an object through `import-x/resolver-next`. Before, a value import of a package whose types import other packages, such as `import stylelint from 'stylelint'`, made `import-x/no-cycle` load a legacy resolver by name and stop ESLint with `node with invalid interface loaded as resolver`.
