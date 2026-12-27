import { existsSync } from 'node:fs'
import stylelint from 'stylelint'
import { describe, expect, it } from 'vitest'
import { createConfig } from './index'
const LOOK_RULE = 'soujvnunes/no-stylesheet-look'
const lintTheme = async (code: string, refuseLooks = true) => {
  const { results } = await stylelint.lint({ code, config: createConfig({}, { refuseLooks }) })
  return results.flatMap((result) => result.warnings)
}
const refusedLooks = async (code: string) =>
  (await lintTheme(code)).filter((warning) => warning.rule === LOOK_RULE).map(({ text }) => text)
const atRuleIgnores = (config: ReturnType<typeof createConfig>) => {
  const rule = config.rules?.['at-rule-no-unknown'] as [boolean, { ignoreAtRules: string[] }]
  return rule[1].ignoreAtRules
}
describe('createConfig', () => {
  it('resolves the standard config to a path that exists, so a pnpm consumer can load it', () => {
    const [extended = ''] = createConfig().extends as string[]
    expect(extended).toMatch(/^\//)
    expect(existsSync(extended)).toBe(true)
  })
  it('allows the Tailwind v4 at-rules that stylelint does not know', () => {
    expect(atRuleIgnores(createConfig())).toEqual(
      expect.arrayContaining(['theme', 'utility', 'variant', 'custom-variant', 'apply', 'source']),
    )
  })
  it('carries its deviations from the standard rules', () => {
    expect(createConfig().rules).toMatchObject({
      'import-notation': 'string',
      'color-function-notation': 'modern',
      'alpha-value-notation': 'percentage',
      'no-descending-specificity': null,
      'selector-class-pattern': null,
      'keyframes-name-pattern': null,
      'custom-property-pattern': null,
    })
  })
  it('merges the rules passed in onto the base rules', () => {
    const config = createConfig({ rules: { 'unit-allowed-list': ['rem', 'px'] } })
    expect(config.rules).toMatchObject({
      'unit-allowed-list': ['rem', 'px'],
      'import-notation': 'string',
    })
  })
  it('lets a passed rule override a base rule of the same name', () => {
    expect(createConfig({ rules: { 'import-notation': 'url' } }).rules).toMatchObject({
      'import-notation': 'url',
    })
  })
  it('replaces a non-rules option rather than merging it', () => {
    const config = createConfig({ ignoreFiles: ['app/tailwind.config.css'] })
    expect(config.ignoreFiles).toEqual(['app/tailwind.config.css'])
  })
  it('returns a new rules object each call, so one consumer cannot mutate another', () => {
    createConfig({ rules: { 'import-notation': 'url' } })
    expect(createConfig().rules).toMatchObject({ 'import-notation': 'string' })
  })
})
describe('createConfig with refuseLooks', () => {
  it('lets a tone attribute set custom properties, since that is theme and not a look', async () => {
    await expect(
      lintTheme(`[data-tone='main'] {
  --color-main: var(--palette-main);
}
`),
    ).resolves.toEqual([])
  })
  it('refuses a look under an attribute selector and names the declaration', async () => {
    await expect(
      refusedLooks(`[data-tone='main'] {
  color: red;
}
`),
    ).resolves.toEqual([
      `Unexpected "color: red" under an attribute or class selector or inside @utility. Write a look as a utility class on the element. (${LOOK_RULE})`,
    ])
  })
  it('refuses a look under a class selector', async () => {
    await expect(refusedLooks('.card {\n  color: red;\n}\n')).resolves.toHaveLength(1)
  })
  it('refuses a look under a class that opens with a non-ASCII letter or an escape', async () => {
    await expect(
      refusedLooks('.été {\n  color: red;\n}\n\n.\\31 col {\n  color: red;\n}\n'),
    ).resolves.toHaveLength(2)
  })
  it('reads a keyframe offset with a decimal point as no class', async () => {
    await expect(
      refusedLooks('@keyframes fade {\n  12.5% {\n    opacity: 0;\n  }\n}\n'),
    ).resolves.toEqual([])
  })
  it('refuses a look on an element reached through an attribute selector', async () => {
    await expect(refusedLooks(`[data-slot='x'] > p {\n  color: red;\n}\n`)).resolves.toHaveLength(1)
  })
  it('refuses a look in a rule nested under an attribute selector', async () => {
    await expect(
      refusedLooks(`[data-tone='main'] {
  --color-main: red;

  p {
    color: red;
  }
}
`),
    ).resolves.toHaveLength(1)
  })
  it('refuses a look in an @scope whose prelude holds an attribute selector', async () => {
    await expect(
      refusedLooks(`@scope ([data-slot='card']) {
  p {
    color: red;
  }
}
`),
    ).resolves.toHaveLength(1)
  })
  it('lets an @utility declare custom properties, a nested & > * rule and an @supports block through the whole config', async () => {
    await expect(
      lintTheme(`@utility tone-main {
  --color-main: var(--palette-main);

  & > * {
    --color-main: var(--palette-main);
  }

  @supports (color: color-mix(in oklab, red, blue)) {
    --color-main-80: color-mix(in oklab, var(--palette-main) 80%, transparent);
  }
}
`),
    ).resolves.toEqual([])
  })
  it('refuses a look inside an @utility', async () => {
    await expect(refusedLooks('@utility control {\n  height: 2rem;\n}\n')).resolves.toHaveLength(1)
  })
  it('refuses a look in an @supports block inside an @utility', async () => {
    await expect(
      refusedLooks(`@utility control {
  @supports (height: 1lh) {
    height: 1lh;
  }
}
`),
    ).resolves.toHaveLength(1)
  })
  it('lets the utility a config names set a look, and still refuses the look of another utility and of a class nested in it', async () => {
    const config = createConfig(
      { rules: { [LOOK_RULE]: [true, { ignoreUtilities: ['parent-type'] }] } },
      { refuseLooks: true },
    )
    const refusedIn = async (code: string) => {
      const { results } = await stylelint.lint({ code, config })
      return results.flatMap(({ warnings }) => warnings).filter(({ rule }) => rule === LOOK_RULE)
    }
    await expect(
      refusedIn('@utility parent-type {\n  font-size: var(--parent-size);\n}\n'),
    ).resolves.toEqual([])
    await expect(refusedIn('@utility control {\n  height: 2rem;\n}\n')).resolves.toHaveLength(1)
    await expect(
      refusedIn('@utility parent-type {\n  .card {\n    color: red;\n  }\n}\n'),
    ).resolves.toHaveLength(1)
  })
  it('refuses @apply anywhere, an element selector included', async () => {
    await expect(refusedLooks('body {\n  @apply bg-main;\n}\n')).resolves.toEqual([
      `Unexpected "@apply bg-main". Write a look as a utility class on the element. (${LOOK_RULE})`,
    ])
  })
  it('lets :root, @theme and element selectors in the base layer pass', async () => {
    await expect(
      lintTheme(`@theme {
  --color-main: #d4af37;
}

:root {
  --button-base: 2.5rem;
}

@layer base {
  body {
    color: var(--color-main);
  }
}
`),
    ).resolves.toEqual([])
  })
  it('lets @custom-variant, @source, @property and a @media wrapper pass', async () => {
    await expect(
      lintTheme(`@source "./components";

@custom-variant pointer-fine (@media (pointer: fine));

@property --button-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

@media (prefers-color-scheme: light) {
  [data-tone='main'] {
    --color-main: var(--palette-main);
  }
}
`),
    ).resolves.toEqual([])
  })
  it('reports nothing with the option off', async () => {
    await expect(
      lintTheme(
        `.card {
  color: red;
}

[data-tone='main'] {
  @apply bg-main;
}
`,
        false,
      ),
    ).resolves.toEqual([])
  })
})
