import { Colors, ThemeConfiguration, TokenColor } from '../interface'
import data from './themeData'
async function createEditorTokens(config: ThemeConfiguration) {
  return config.editorTheme in data.editorThemes
    ? (await data.editorThemes[config.editorTheme]()).default
    : (await data.editorThemes['One Dark Pro']()).default
}
const uniqBy = (arr, fn, set = new Set()) =>
  arr.filter((el) =>
    ((v) => !set.has(v) && set.add(v))(
      typeof fn === 'function' ? fn(el) : el[fn],
    ),
  )
function mergeTheme(baseArray, overrides) {
  const mergeArr = [...baseArray, ...overrides]
  const newArr = uniqBy(mergeArr, 'scope')
  overrides.forEach((item) => {
    newArr.forEach((cell) => {
      if (cell.scope === item.scope) {
        cell.settings = {
          ...cell.settings,
          ...item.settings,
        }
      }
    })
  })
  return JSON.parse(JSON.stringify(newArr))
}
function configFactory(configuration: ThemeConfiguration) {
  let result: TokenColor[] = JSON.parse(
    JSON.stringify(data.tokenColors.default),
  )

  if (configuration.bold) {
    result = mergeTheme(result, data.tokenColors.bold)
  }
  if (configuration.italic) {
    result = mergeTheme(result, data.tokenColors.italic)
  }

  // Clone palette before applying overrides so repeated Theme.init() calls do not mutate shared data
  const basePalette: Colors =
    configuration.textPalette && configuration.textPalette in data.textColors
      ? data.textColors[configuration.textPalette]
      : configuration.vivid
        ? data.textColors.vivid
        : data.textColors.classic
  const colorObj: Colors = { ...basePalette }

  for (const key in colorObj) {
    if (configuration[key]) {
      colorObj[key] = configuration[key]
    }
  }

  result.forEach((token) => {
    if (token.settings.foreground) {
      if (token.settings.foreground in colorObj) {
        token.settings.foreground = colorObj[token.settings.foreground]
      }
    }
  })

  const baseSemanticTokens = {
    'annotation:dart': {
      foreground: colorObj.whiskey,
    },
    enumMember: {
      foreground: colorObj.fountainBlue,
    },
    macro: {
      foreground: colorObj.whiskey,
    },
    memberOperatorOverload: {
      foreground: colorObj.purple,
    },
    'parameter.label:dart': {
      foreground: colorObj.lightWhite,
    },
    'property:dart': {
      foreground: colorObj.whiskey,
    },
    tomlArrayKey: {
      foreground: colorObj.chalky,
    },
    'variable:dart': {
      foreground: colorObj.whiskey,
    },
    'variable.constant': {
      foreground: colorObj.whiskey,
    },
    'variable.defaultLibrary': {
      foreground: colorObj.chalky,
    },
  }

  const isWada =
    typeof configuration.textPalette === 'string' &&
    configuration.textPalette.startsWith('wada')

  const semanticTokenColors = isWada
    ? {
        ...baseSemanticTokens,
        class: {
          foreground: colorObj.chalky,
        },
        comment: {
          foreground: colorObj.lightDark,
          fontStyle: configuration.italic ? 'italic' : '',
        },
        enum: {
          foreground: colorObj.chalky,
        },
        function: {
          foreground: colorObj.malibu,
        },
        'function.defaultLibrary': {
          foreground: colorObj.fountainBlue,
        },
        interface: {
          foreground: colorObj.chalky,
        },
        keyword: {
          foreground: colorObj.purple,
        },
        method: {
          foreground: colorObj.malibu,
        },
        namespace: {
          foreground: colorObj.chalky,
        },
        number: {
          foreground: colorObj.whiskey,
        },
        operator: {
          foreground: colorObj.fountainBlue,
        },
        parameter: {
          foreground: colorObj.lightWhite,
          fontStyle: configuration.italic ? 'italic' : '',
        },
        property: {
          foreground: colorObj.coral,
        },
        'property.readonly': {
          foreground: colorObj.whiskey,
        },
        regexp: {
          foreground: colorObj.fountainBlue,
        },
        string: {
          foreground: colorObj.green,
        },
        struct: {
          foreground: colorObj.chalky,
        },
        type: {
          foreground: colorObj.chalky,
        },
        typeParameter: {
          foreground: colorObj.chalky,
        },
        variable: {
          foreground: colorObj.coral,
        },
        'variable.readonly': {
          foreground: colorObj.whiskey,
        },
      }
    : baseSemanticTokens

  return {
    semanticTokenColors,
    tokenColors: result,
  }
}
export class Theme {
  name = 'One Dark Pro'
  type = 'dark'
  semanticHighlighting = true
  semanticTokenColors
  tokenColors
  colors

  constructor(configuration: ThemeConfiguration) {
    if (configuration.name) {
      this.name = configuration.name
    }
    const themeTokens = configFactory(configuration)
    this.semanticTokenColors = themeTokens.semanticTokenColors
    this.tokenColors = themeTokens.tokenColors
    // this.colors = createEditorTokens(configuration)
  }
  static async init(config: ThemeConfiguration) {
    const result = {
      ...new Theme(config),
      colors: await createEditorTokens(config),
    }
    return result
  }
}
