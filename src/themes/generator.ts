import { workspace } from 'vscode'
import { ThemeConfiguration } from '../interface'
import { Theme } from './Theme'
import defaultSettings from '../defaultConfig.json'
import colorObjArr from '../utils/colorObjArr'
export const generateTheme = {
  async default() {
    return await Theme.init(defaultSettings)
  },
  async fromSettings(themeName?: string, overrides?: ThemeConfiguration) {
    const configuration = workspace.getConfiguration('oneDarkPro')
    const colorObj = {}
    colorObjArr.forEach((item) => {
      const value = configuration.get<object>('color')[item]
      if (value) {
        colorObj[item] = value
      }
    })
    const buildConfig: ThemeConfiguration = {
      bold: configuration.get<boolean>('bold', defaultSettings.bold),
      editorTheme:
        themeName ||
        configuration.get<string>('editorTheme', defaultSettings.editorTheme),
      italic: configuration.get<boolean>('italic', defaultSettings.italic),
      vivid: configuration.get<boolean>('vivid', defaultSettings.vivid),
      ...overrides,
      ...colorObj,
    }
    return await Theme.init(buildConfig)
  },
}
