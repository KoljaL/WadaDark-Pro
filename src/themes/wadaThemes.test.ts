import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

interface ThemeJson {
  colors: Record<string, string>
  name: string
  semanticHighlighting?: boolean
  semanticTokenColors?: Record<
    string,
    { fontStyle?: string; foreground?: string }
  >
  tokenColors: Array<{
    name?: string
    scope?: string | string[]
    settings?: { fontStyle?: string; foreground?: string }
  }>
  type: string
}

interface PackageJson {
  contributes: {
    themes: Array<{ label: string; path: string; uiTheme: string }>
  }
  displayName: string
  name: string
  publisher: string
}

const ROOT = resolve(__dirname, '..', '..')
const pkg = JSON.parse(
  readFileSync(resolve(ROOT, 'package.json'), 'utf8'),
) as PackageJson

const HEX_RE = /^#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/

function hexToRgba(hex: string): [number, number, number, number] {
  const clean = hex.slice(1)
  if (clean.length === 8) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
      parseInt(clean.slice(6, 8), 16) / 255,
    ]
  }
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
    1,
  ]
}

function composite(fg: string, bg: string): string {
  const [fr, fgG, fb, a] = hexToRgba(fg)
  const [br, bgG, bb] = hexToRgba(bg)
  const r = Math.round(fr * a + br * (1 - a))
  const g = Math.round(fgG * a + bgG * (1 - a))
  const b = Math.round(fb * a + bb * (1 - a))
  return `#${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}`
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgba(hex)
    .slice(0, 3)
    .map((v) => {
      const s = v / 255
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
    })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(fg: string, bg: string): number {
  const l1 = luminance(fg)
  const l2 = luminance(bg)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

function findScopeColor(
  theme: ThemeJson,
  targetScope: string,
): string | undefined {
  for (const token of theme.tokenColors) {
    const scopes = Array.isArray(token.scope)
      ? token.scope
      : (token.scope ?? '').split(',').map((s) => s.trim())
    if (scopes.includes(targetScope) && token.settings?.foreground) {
      return token.settings.foreground
    }
  }
  return undefined
}

const EXPECTED_EXISTING = [
  'One Dark Pro',
  'One Dark Pro Flat',
  'One Dark Pro Darker',
  'One Dark Pro Mix',
  'One Dark Pro Night Flat',
]

const EXPECTED_WADA = [
  'Wada One Dark',
  'Wada One Dark Deep',
  'Wada One Dark Vivid',
  'Wada One Dark Darker',
  'Wada One Dark Night Flat',
  'Wada One Dark Botanical',
  'Wada One Dark Mineral',
  'Wada One Dark Autumn',
  'Wada One Dark Sumi & Gold',
  'Wada One Dark High Separation',
  'Wada One Dark Vivid HC',
  'Wada One Dark High Separation HC',
]

const REQUIRED_ANSI = [
  'terminal.ansiBlack',
  'terminal.ansiBrightBlack',
  'terminal.ansiRed',
  'terminal.ansiBrightRed',
  'terminal.ansiGreen',
  'terminal.ansiBrightGreen',
  'terminal.ansiYellow',
  'terminal.ansiBrightYellow',
  'terminal.ansiBlue',
  'terminal.ansiBrightBlue',
  'terminal.ansiMagenta',
  'terminal.ansiBrightMagenta',
  'terminal.ansiCyan',
  'terminal.ansiBrightCyan',
  'terminal.ansiWhite',
  'terminal.ansiBrightWhite',
]

const CHROMATIC_ANSI = REQUIRED_ANSI.filter(
  (k) => k !== 'terminal.ansiBlack' && k !== 'terminal.ansiBrightBlack',
)

test('package.json has conflict-free Wada One Dark identity', () => {
  assert.equal(pkg.name, 'wada-one-dark')
  assert.equal(pkg.displayName, 'Wada One Dark')
  assert.notEqual(pkg.publisher, 'zhuangtongfa')
  assert.ok(pkg.publisher.length > 0)
})

test('all 5 One Dark Pro and 12 Wada One Dark themes are uniquely registered and exist', () => {
  const labels = pkg.contributes.themes.map((t) => t.label)
  const paths = pkg.contributes.themes.map((t) => t.path)

  assert.equal(
    new Set(labels).size,
    labels.length,
    'theme labels must be unique',
  )
  assert.equal(new Set(paths).size, paths.length, 'theme paths must be unique')
  assert.equal(pkg.contributes.themes.length, 17)

  for (const label of [...EXPECTED_EXISTING, ...EXPECTED_WADA]) {
    assert.ok(labels.includes(label), `missing theme label: ${label}`)
  }

  for (const removed of [
    'Wada One Dark Soft',
    'Wada One Dark Flat',
    'Wada One Dark Mix',
  ]) {
    assert.ok(
      !labels.includes(removed),
      `removed theme still registered: ${removed}`,
    )
  }

  for (const entry of pkg.contributes.themes) {
    assert.equal(entry.uiTheme, 'vs-dark')
    const absPath = resolve(ROOT, entry.path)
    assert.ok(existsSync(absPath), `missing theme file: ${entry.path}`)
    const parsed = JSON.parse(readFileSync(absPath, 'utf8')) as ThemeJson
    assert.equal(parsed.type, 'dark')
    assert.ok(HEX_RE.test(parsed.colors['editor.background']))
  }
})

for (const label of EXPECTED_WADA) {
  test(`Wada variant "${label}" satisfies structure, semantics, and WCAG contrast`, () => {
    const entry = pkg.contributes.themes.find((t) => t.label === label)
    assert.ok(entry, `missing entry for ${label}`)

    const theme = JSON.parse(
      readFileSync(resolve(ROOT, entry.path), 'utf8'),
    ) as ThemeJson
    const bg = theme.colors['editor.background']
    const fg = theme.colors['editor.foreground']

    assert.equal(
      theme.name,
      label,
      'internal JSON name must match package.json label',
    )
    assert.equal(theme.semanticHighlighting, true)

    // Required semantic tokens for Web & Arduino/ESP (PlatformIO)
    for (const key of [
      'macro',
      'enumMember',
      'class',
      'struct',
      'type',
      'function',
      'method',
      'keyword',
      'comment',
      'parameter',
      'property',
      'variable',
      'variable.readonly',
      'variable.constant',
      'namespace',
    ]) {
      assert.ok(
        theme.semanticTokenColors?.[key]?.foreground,
        `${label}: missing semanticTokenColors.${key}`,
      )
    }

    // Valid hex values across colors
    for (const [k, v] of Object.entries(theme.colors)) {
      assert.ok(HEX_RE.test(v), `${label}: invalid color ${k}=${v}`)
    }

    // Core UI/Diff/Bracket/ANSI keys present
    for (const key of [
      'diffEditor.insertedTextBackground',
      'diffEditor.removedTextBackground',
      'editorBracketHighlight.foreground1',
      'editorBracketHighlight.foreground2',
      'editorBracketHighlight.foreground3',
      ...REQUIRED_ANSI,
    ]) {
      assert.ok(theme.colors[key], `${label}: missing color ${key}`)
    }

    // Contrast checks on syntax roles
    const syntaxScopes: Array<[string, number]> = [
      ['meta.embedded', 4.5],
      ['variable', 4.5],
      ['punctuation.section.embedded.begin.php', 4.5],
      ['invalid.illegal.non-null-typehinted.php', 4.5],
      ['constant.numeric', 4.5],
      ['entity.name.type', 4.5],
      ['string', 4.5],
      ['keyword.operator.logical', 4.5],
      ['entity.name.function', 4.5],
      ['keyword', 4.5],
      ['invalid.illegal', 4.5],
      ['comment', 4.0],
      ['markup.quote.markdown', 3.0],
    ]

    for (const [scope, minRatio] of syntaxScopes) {
      const color = findScopeColor(theme, scope)
      assert.ok(color, `${label}: missing scope ${scope}`)
      const ratio = contrast(color, bg)
      assert.ok(
        ratio >= minRatio,
        `${label}: scope "${scope}" (${color} on ${bg}) contrast ${ratio.toFixed(2)} < ${minRatio}`,
      )
    }

    // Effective text contrast over translucent highlights & diffs
    for (const overlayKey of [
      'editor.lineHighlightBackground',
      'editor.selectionBackground',
      'editor.findMatchBackground',
      'diffEditor.insertedTextBackground',
      'diffEditor.removedTextBackground',
    ]) {
      const effBg = composite(theme.colors[overlayKey], bg)
      const ratio = contrast(fg, effBg)
      assert.ok(
        ratio >= 6.0,
        `${label}: fg over ${overlayKey} (${effBg}) contrast ${ratio.toFixed(2)} < 6.0`,
      )
    }

    // Chromatic ANSI colors readability
    const termBg = theme.colors['terminal.background']
    for (const ansiKey of CHROMATIC_ANSI) {
      const ratio = contrast(theme.colors[ansiKey], termBg)
      assert.ok(
        ratio >= 4.5,
        `${label}: ${ansiKey} (${theme.colors[ansiKey]} on ${termBg}) contrast ${ratio.toFixed(2)} < 4.5`,
      )
    }

    // Extra contrast guarantee for HC variants
    if (label.endsWith(' HC')) {
      const fgRatio = contrast(fg, bg)
      assert.ok(
        fgRatio >= 14.0,
        `${label}: fg/bg contrast ${fgRatio.toFixed(2)} < 14.0`,
      )
      const commentColor = findScopeColor(theme, 'comment')
      assert.ok(commentColor, `${label}: missing scope comment`)
      const commentRatio = contrast(commentColor, bg)
      assert.ok(
        commentRatio >= 5.0,
        `${label}: comment contrast ${commentRatio.toFixed(2)} < 5.0`,
      )
    }
  })
}
