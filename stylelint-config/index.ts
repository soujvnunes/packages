import { createRequire } from 'node:module'
import stylelint, { type Config } from 'stylelint'
const require = createRequire(import.meta.url)
const UTILITY_AT_RULES = ['utility']
const base: Config = {
  extends: [require.resolve('stylelint-config-standard')],
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'tailwind',
          'apply',
          'layer',
          'config',
          'plugin',
          'import',
          'theme',
          'source',
          'utility',
          'variant',
          'custom-variant',
        ],
      },
    ],
    'import-notation': 'string',
    'no-descending-specificity': null,
    'declaration-block-no-redundant-longhand-properties': null,
    'shorthand-property-no-redundant-values': true,
    'color-function-notation': 'modern',
    'alpha-value-notation': 'percentage',
    'font-family-name-quotes': 'always-where-recommended',
    'selector-class-pattern': null,
    'keyframes-name-pattern': null,
    'custom-property-pattern': null,
    'nesting-selector-no-missing-scoping-root': [true, { ignoreAtRules: UTILITY_AT_RULES }],
    'no-invalid-position-declaration': [true, { ignoreAtRules: UTILITY_AT_RULES }],
  },
}
const LOOK_RULE_NAME = 'soujvnunes/no-stylesheet-look'
const lookMessages = stylelint.utils.ruleMessages(LOOK_RULE_NAME, {
  declaration: (declaration: string) =>
    `Unexpected "${declaration}" under an attribute or class selector or inside @utility. Write a look as a utility class on the element.`,
  apply: (params: string) =>
    `Unexpected "@apply ${params}". Write a look as a utility class on the element.`,
})
type CssRoot = Parameters<ReturnType<stylelint.RuleBase>>[0]
type CssResult = Parameters<ReturnType<stylelint.RuleBase>>[1]
type CssNode = Parameters<Parameters<CssRoot['each']>[0]>[0]
const ATTRIBUTE_OR_CLASS = /\[|\.(?:[-_a-z]|\P{ASCII}|\\)/iu
type LookOptions = { ignoreUtilities?: string[] }
type LookCheck = { result: CssResult; ignoredUtilities: string[] }
const checkLooks = (node: CssNode, held: boolean, check: LookCheck) => {
  const { result, ignoredUtilities } = check
  const report = (message: string) => {
    stylelint.utils.report({ result, ruleName: LOOK_RULE_NAME, message, node })
  }
  if (node.type === 'decl') {
    if (held && !node.variable) report(lookMessages.declaration(`${node.prop}: ${node.value}`))
    return
  }
  if (node.type === 'atrule') {
    if (node.name === 'apply') {
      report(lookMessages.apply(node.params))
      return
    }
    const holds =
      held ||
      (UTILITY_AT_RULES.includes(node.name) && !ignoredUtilities.includes(node.params)) ||
      (node.name === 'scope' && ATTRIBUTE_OR_CLASS.test(node.params))
    node.each((child) => {
      checkLooks(child, holds, check)
    })
    return
  }
  if (node.type === 'rule') {
    const holds = held || ATTRIBUTE_OR_CLASS.test(node.selector)
    node.each((child) => {
      checkLooks(child, holds, check)
    })
  }
}
const isName = (value: unknown) => typeof value === 'string'
const lookRule: stylelint.RuleBase<unknown, LookOptions> = (primary, options) => (root, result) => {
  const valid = stylelint.utils.validateOptions(
    result,
    LOOK_RULE_NAME,
    { actual: primary, possible: [true] },
    { actual: options, possible: { ignoreUtilities: [isName] }, optional: true },
  )
  if (!valid) return
  const check = { result, ignoredUtilities: options?.ignoreUtilities ?? [] }
  root.each((node) => {
    checkLooks(node, false, check)
  })
}
const lookPlugin = stylelint.createPlugin(
  LOOK_RULE_NAME,
  Object.assign(lookRule, { ruleName: LOOK_RULE_NAME, messages: lookMessages }),
)
export const createConfig = (
  overrides: Config = {},
  { refuseLooks = false }: { refuseLooks?: boolean } = {},
): Config => {
  const config: Config = { ...base, ...overrides, rules: { ...base.rules, ...overrides.rules } }
  if (!refuseLooks) return config
  return {
    ...config,
    plugins: [lookPlugin, ...[config.plugins ?? []].flat()],
    rules: { [LOOK_RULE_NAME]: true, ...config.rules },
  }
}
