import { join } from 'path'
import { promises as fs } from 'fs'
import { Theme } from '../src/themes/Theme'
import { ThemeConfiguration } from '../src/interface'
import * as defaultSettings from '../src/defaultConfig.json'
import * as flatConfig from '../src/flatConfig.json'
import * as darkerConfig from '../src/darkerConfig.json'
import * as mixConfig from '../src/mixConfig.json'
import * as nightFlatConfig from '../src/nightFlatConfig.json'
import * as wadaDefaultConfig from '../src/wadaDefaultConfig.json'
import * as wadaDeepConfig from '../src/wadaDeepConfig.json'
import * as wadaVividConfig from '../src/wadaVividConfig.json'
import * as wadaDarkerConfig from '../src/wadaDarkerConfig.json'
import * as wadaNightFlatConfig from '../src/wadaNightFlatConfig.json'
import * as wadaBotanicalConfig from '../src/wadaBotanicalConfig.json'
import * as wadaMineralConfig from '../src/wadaMineralConfig.json'
import * as wadaAutumnConfig from '../src/wadaAutumnConfig.json'
import * as wadaSumiGoldConfig from '../src/wadaSumiGoldConfig.json'
import * as wadaHighSepConfig from '../src/wadaHighSepConfig.json'
import * as wadaVividHCConfig from '../src/wadaVividHCConfig.json'
import * as wadaHighSepHCConfig from '../src/wadaHighSepHCConfig.json'

export function writeFile(path: string, data: unknown): Promise<void> {
  return fs.writeFile(path, JSON.stringify(data, null, 2))
}

async function generateOne(fileName: string, config: ThemeConfiguration) {
  const theme = await Theme.init(config)
  await writeFile(join(__dirname, '..', 'themes', fileName), theme)
}

async function main() {
  const jobs: Array<[string, ThemeConfiguration]> = [
    ['OneDark-Pro.json', defaultSettings as ThemeConfiguration],
    ['OneDark-Pro-flat.json', flatConfig as ThemeConfiguration],
    ['OneDark-Pro-darker.json', darkerConfig as ThemeConfiguration],
    ['OneDark-Pro-mix.json', mixConfig as ThemeConfiguration],
    ['OneDark-Pro-night-flat.json', nightFlatConfig as ThemeConfiguration],
    ['WadaOneDark.json', wadaDefaultConfig as ThemeConfiguration],
    ['WadaOneDark-Deep.json', wadaDeepConfig as ThemeConfiguration],
    ['WadaOneDark-Vivid.json', wadaVividConfig as ThemeConfiguration],
    ['WadaOneDark-Darker.json', wadaDarkerConfig as ThemeConfiguration],
    ['WadaOneDark-Night-Flat.json', wadaNightFlatConfig as ThemeConfiguration],
    ['WadaOneDark-Botanical.json', wadaBotanicalConfig as ThemeConfiguration],
    ['WadaOneDark-Mineral.json', wadaMineralConfig as ThemeConfiguration],
    ['WadaOneDark-Autumn.json', wadaAutumnConfig as ThemeConfiguration],
    ['WadaOneDark-Sumi-Gold.json', wadaSumiGoldConfig as ThemeConfiguration],
    [
      'WadaOneDark-High-Separation.json',
      wadaHighSepConfig as ThemeConfiguration,
    ],
    ['WadaOneDark-Vivid-HC.json', wadaVividHCConfig as ThemeConfiguration],
    [
      'WadaOneDark-High-Separation-HC.json',
      wadaHighSepHCConfig as ThemeConfiguration,
    ],
  ]

  await Promise.all(jobs.map(([file, cfg]) => generateOne(file, cfg)))
}
main()
