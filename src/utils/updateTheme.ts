import { join } from 'path'
import { Uri, workspace } from 'vscode'
import { TextEncoder } from 'util'
import { ThemeConfiguration } from '../interface'
import { generateTheme } from '../themes'
import { promptToReload } from './'

export async function updateTheme() {
  const writeTheme = async (
    fileName: string,
    themeName?: string,
    overrides?: ThemeConfiguration,
  ) => {
    const THEME_PATH = Uri.file(join(__dirname, '../../', 'themes', fileName))
    const theme = await generateTheme.fromSettings(themeName, overrides)
    return workspace.fs.writeFile(
      THEME_PATH,
      new TextEncoder().encode(JSON.stringify(theme, null, 2)),
    )
  }

  const promiseArr = [
    writeTheme('OneDark-Pro.json'),
    writeTheme('OneDark-Pro-flat.json', 'One Dark Pro Flat'),
    writeTheme('OneDark-Pro-darker.json', 'One Dark Pro Darker'),
    writeTheme('OneDark-Pro-mix.json', 'One Dark Pro Mix'),
    writeTheme('OneDark-Pro-night-flat.json', 'One Dark Pro Night Flat'),
    writeTheme('WadaOneDark.json', 'Wada One Dark', {
      name: 'Wada One Dark',
      textPalette: 'wadaBalanced',
    }),
    writeTheme('WadaOneDark-Deep.json', 'Wada One Dark Deep', {
      name: 'Wada One Dark Deep',
      textPalette: 'wadaDeep',
    }),
    writeTheme('WadaOneDark-Vivid.json', 'Wada One Dark Vivid', {
      name: 'Wada One Dark Vivid',
      textPalette: 'wadaVivid',
    }),
    writeTheme('WadaOneDark-Darker.json', 'Wada One Dark Darker', {
      name: 'Wada One Dark Darker',
      textPalette: 'wadaBalanced',
    }),
    writeTheme('WadaOneDark-Night-Flat.json', 'Wada One Dark Night Flat', {
      name: 'Wada One Dark Night Flat',
      textPalette: 'wadaDeep',
    }),
    writeTheme('WadaOneDark-Botanical.json', 'Wada One Dark Botanical', {
      name: 'Wada One Dark Botanical',
      textPalette: 'wadaBotanical',
    }),
    writeTheme('WadaOneDark-Mineral.json', 'Wada One Dark Mineral', {
      name: 'Wada One Dark Mineral',
      textPalette: 'wadaMineral',
    }),
    writeTheme('WadaOneDark-Autumn.json', 'Wada One Dark Autumn', {
      name: 'Wada One Dark Autumn',
      textPalette: 'wadaAutumn',
    }),
    writeTheme('WadaOneDark-Sumi-Gold.json', 'Wada One Dark Sumi & Gold', {
      name: 'Wada One Dark Sumi & Gold',
      textPalette: 'wadaSumiGold',
    }),
    writeTheme(
      'WadaOneDark-High-Separation.json',
      'Wada One Dark High Separation',
      {
        name: 'Wada One Dark High Separation',
        textPalette: 'wadaHighSep',
      },
    ),
    writeTheme('WadaOneDark-Vivid-HC.json', 'Wada One Dark Vivid HC', {
      name: 'Wada One Dark Vivid HC',
      textPalette: 'wadaVividHC',
    }),
    writeTheme(
      'WadaOneDark-High-Separation-HC.json',
      'Wada One Dark High Separation HC',
      {
        name: 'Wada One Dark High Separation HC',
        textPalette: 'wadaHighSepHC',
      },
    ),
  ]
  await Promise.all(promiseArr)
  promptToReload()
}
