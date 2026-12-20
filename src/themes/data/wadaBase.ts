import { withModernUiTokens } from './modernUiTokens'

export interface WadaPaletteSpec {
  activityBarBg?: string
  // Terminal ANSI 16
  ansiBlack: string
  ansiBlue: string
  ansiBrightBlack: string
  ansiBrightBlue: string
  ansiBrightCyan: string
  ansiBrightGreen: string
  ansiBrightMagenta: string
  ansiBrightRed: string
  ansiBrightWhite: string
  ansiBrightYellow: string
  ansiCyan: string
  ansiGreen: string
  ansiMagenta: string
  ansiRed: string
  ansiWhite: string
  ansiYellow: string
  blockquoteBg: string
  blockquoteBorder: string
  border: string
  bracket1: string
  bracket2: string
  bracket3: string
  bracketMatchBg: string
  bubbleBg: string
  bubbleHoverBg: string
  buttonBg: string
  buttonSecondaryBg: string
  buttonSecondaryFg: string
  chromeBg: string
  cursorFg: string
  debuggingBg: string
  diffInsertedBg: string
  diffRemovedBg: string
  // Surfaces & borders
  editorBg: string
  // Semantic accents
  error: string
  // Foregrounds
  fg: string
  findMatchBg: string

  findMatchHighlightBg: string
  focusBorder: string
  focusListBg: string
  // Git & Diff
  gutterAdded: string
  gutterDeleted: string
  gutterModified: string
  hoverBg: string
  ignoredFg: string
  inactiveFg: string
  indentGuideActiveBg: string
  indentGuideBg: string
  info: string

  inlayFg: string
  inlineDiffRemovedBg: string
  inputBg: string
  lineHighlightBg: string
  lineNumberFg: string
  link: string
  linkedEditingBg: string
  mutedFg: string

  panelBorder: string
  peekEditorBg: string
  peekResultBg: string
  preformat: string
  remoteBg: string
  rulerFg: string

  scrollbarActiveBg: string
  scrollbarBg: string
  scrollbarHoverBg: string
  // Alphas & Highlights
  selectionBg: string
  selectionHighlightBg: string
  selectionHighlightBorder: string
  separatorBg: string
  sidebarBg?: string
  sidebarBorder?: string
  sidebarSectionBg?: string
  statusBarBg?: string
  statusBarBorder?: string
  statusBarNoFolderBg?: string

  statusFg: string
  strongFg: string
  tabActiveBg?: string
  tabActiveBorder: string
  tabBorder?: string
  tabInactiveBg?: string
  tabsBg?: string
  titleBarBg?: string
  toggledBg: string
  warning: string
  welcomeHoverBg: string
  whitespaceFg: string
  widgetBg: string
  wordHighlightBg: string
  wordHighlightBorder: string
  wordHighlightStrongBg: string
}

export function createWadaColors(spec: WadaPaletteSpec) {
  const activityBg = spec.activityBarBg ?? spec.editorBg
  const titleBg = spec.titleBarBg ?? spec.editorBg
  const tabsBg = spec.tabsBg ?? spec.chromeBg
  const tabActiveBg = spec.tabActiveBg ?? spec.editorBg
  const tabInactiveBg = spec.tabInactiveBg ?? spec.chromeBg
  const sidebarBg = spec.sidebarBg ?? spec.chromeBg
  const sidebarSectionBg = spec.sidebarSectionBg ?? spec.editorBg
  const statusBg = spec.statusBarBg ?? spec.chromeBg
  const statusNoFolderBg = spec.statusBarNoFolderBg ?? spec.chromeBg
  const tabBorder = spec.tabBorder ?? spec.border

  const colors: Record<string, string> = {
    'actionBar.toggledBackground': spec.toggledBg,
    'activityBar.background': activityBg,
    'activityBar.foreground': spec.strongFg,
    'activityBarBadge.background': spec.remoteBg,
    'activityBarBadge.foreground': '#f6f4ee',
    'badge.background': spec.editorBg,
    'breadcrumbPicker.background': spec.widgetBg,
    'button.background': spec.buttonBg,
    'button.secondaryBackground': spec.buttonSecondaryBg,
    'button.secondaryForeground': spec.buttonSecondaryFg,
    'chat.requestBubbleBackground': spec.bubbleBg,
    'chat.requestBubbleHoverBackground': spec.bubbleHoverBg,
    'checkbox.border': spec.buttonBg,
    'debugToolBar.background': spec.widgetBg,
    descriptionForeground: spec.fg,
    'diffEditor.insertedTextBackground': spec.diffInsertedBg,
    'diffEditor.removedTextBackground': spec.diffRemovedBg,
    'dropdown.background': spec.widgetBg,
    'dropdown.border': spec.border,
    'dropdown.listBackground': spec.widgetBg,
    'editor.background': spec.editorBg,
    'editor.findMatchBackground': spec.findMatchBg,
    'editor.findMatchBorder': spec.fg,
    'editor.findMatchHighlightBackground': spec.findMatchHighlightBg,
    'editor.foreground': spec.fg,
    'editor.lineHighlightBackground': spec.lineHighlightBg,
    'editor.linkedEditingBackground': spec.linkedEditingBg,
    'editor.selectionBackground': spec.selectionBg,
    'editor.selectionHighlightBackground': spec.selectionHighlightBg,
    'editor.selectionHighlightBorder': spec.selectionHighlightBorder,
    'editor.wordHighlightBackground': spec.wordHighlightBg,
    'editor.wordHighlightBorder': spec.wordHighlightBorder,
    'editor.wordHighlightStrongBackground': spec.wordHighlightStrongBg,
    'editor.wordHighlightStrongBorder': spec.wordHighlightBorder,
    'editorBracketHighlight.foreground1': spec.bracket1,
    'editorBracketHighlight.foreground2': spec.bracket2,
    'editorBracketHighlight.foreground3': spec.bracket3,
    'editorBracketMatch.background': spec.bracketMatchBg,
    'editorBracketMatch.border': spec.focusBorder,
    'editorCursor.background': spec.editorBg,
    'editorCursor.foreground': spec.cursorFg,
    'editorError.foreground': spec.error,
    'editorGroup.border': spec.border,
    'editorGroup.emptyBackground': spec.editorBg,
    'editorGroupHeader.tabsBackground': tabsBg,
    'editorGutter.addedBackground': spec.gutterAdded,
    'editorGutter.deletedBackground': spec.gutterDeleted,
    'editorGutter.modifiedBackground': spec.gutterModified,
    'editorHoverWidget.background': spec.widgetBg,
    'editorHoverWidget.border': spec.border,
    'editorHoverWidget.highlightForeground': spec.link,
    'editorIndentGuide.activeBackground1': spec.indentGuideActiveBg,
    'editorIndentGuide.background1': spec.indentGuideBg,
    'editorInfo.foreground': spec.info,
    'editorInlayHint.background': spec.lineHighlightBg,
    'editorInlayHint.foreground': spec.inlayFg,
    'editorLineNumber.activeForeground': spec.fg,
    'editorLineNumber.foreground': spec.lineNumberFg,
    'editorMarkerNavigation.background': spec.widgetBg,
    'editorOverviewRuler.addedForeground': spec.gutterAdded,
    'editorOverviewRuler.deletedForeground': spec.gutterDeleted,
    'editorOverviewRuler.modifiedForeground': spec.gutterModified,
    'editorRuler.foreground': spec.rulerFg,
    'editorSuggestWidget.background': spec.widgetBg,
    'editorSuggestWidget.border': spec.border,
    'editorSuggestWidget.selectedBackground': spec.hoverBg,
    'editorWarning.foreground': spec.warning,
    'editorWhitespace.foreground': spec.whitespaceFg,
    'editorWidget.background': spec.widgetBg,
    focusBorder: spec.focusBorder,
    'gitDecoration.addedResourceForeground': spec.ansiGreen,
    'gitDecoration.deletedResourceForeground': spec.ansiRed,
    'gitDecoration.ignoredResourceForeground': spec.ignoredFg,
    'gitDecoration.modifiedResourceForeground': spec.warning,
    'inlineChatDiff.removed': spec.inlineDiffRemovedBg,
    'input.background': spec.inputBg,
    'input.foreground': spec.fg,
    'list.activeSelectionBackground': spec.hoverBg,
    'list.activeSelectionForeground': spec.strongFg,
    'list.focusBackground': spec.focusListBg,
    'list.focusForeground': spec.strongFg,
    'list.highlightForeground': spec.strongFg,
    'list.hoverBackground': spec.hoverBg,
    'list.hoverForeground': spec.fg,
    'list.inactiveSelectionBackground': spec.focusListBg,
    'list.inactiveSelectionForeground': spec.strongFg,
    'list.warningForeground': spec.warning,
    'menu.foreground': spec.fg,
    'menu.separatorBackground': spec.separatorBg,
    'minimapGutter.addedBackground': spec.gutterAdded,
    'minimapGutter.deletedBackground': spec.gutterDeleted,
    'minimapGutter.modifiedBackground': spec.gutterModified,
    'multiDiffEditor.headerBackground': spec.chromeBg,
    'panel.background': spec.editorBg,
    'panel.border': spec.panelBorder,
    'panelSectionHeader.background': spec.chromeBg,
    'peekViewEditor.background': spec.peekEditorBg,
    'peekViewEditor.matchHighlightBackground': spec.findMatchBg,
    'peekViewResult.background': spec.peekResultBg,
    'scrollbar.shadow': spec.border,
    'scrollbarSlider.activeBackground': spec.scrollbarActiveBg,
    'scrollbarSlider.background': spec.scrollbarBg,
    'scrollbarSlider.hoverBackground': spec.scrollbarHoverBg,
    'settings.focusedRowBackground': spec.lineHighlightBg,
    'settings.headerForeground': spec.strongFg,
    'sideBar.background': sidebarBg,
    'sideBar.foreground': spec.fg,
    'sideBarSectionHeader.background': sidebarSectionBg,
    'sideBarSectionHeader.foreground': spec.fg,
    'sideBarTitle.foreground': spec.fg,
    'statusBar.background': statusBg,
    'statusBar.debuggingBackground': spec.debuggingBg,
    'statusBar.debuggingBorder': '#00000000',
    'statusBar.debuggingForeground': '#f6f4ee',
    'statusBar.foreground': spec.statusFg,
    'statusBar.noFolderBackground': statusNoFolderBg,
    'statusBarItem.remoteBackground': spec.remoteBg,
    'statusBarItem.remoteForeground': '#f6f4ee',
    'tab.activeBackground': tabActiveBg,
    'tab.activeBorder': spec.tabActiveBorder,
    'tab.activeForeground': spec.strongFg,
    'tab.border': tabBorder,
    'tab.hoverBackground': spec.focusListBg,
    'tab.inactiveBackground': tabInactiveBg,
    'tab.unfocusedHoverBackground': spec.focusListBg,
    'terminal.ansiBlack': spec.ansiBlack,
    'terminal.ansiBlue': spec.ansiBlue,
    'terminal.ansiBrightBlack': spec.ansiBrightBlack,
    'terminal.ansiBrightBlue': spec.ansiBrightBlue,
    'terminal.ansiBrightCyan': spec.ansiBrightCyan,
    'terminal.ansiBrightGreen': spec.ansiBrightGreen,
    'terminal.ansiBrightMagenta': spec.ansiBrightMagenta,
    'terminal.ansiBrightRed': spec.ansiBrightRed,
    'terminal.ansiBrightWhite': spec.ansiBrightWhite,
    'terminal.ansiBrightYellow': spec.ansiBrightYellow,
    'terminal.ansiCyan': spec.ansiCyan,
    'terminal.ansiGreen': spec.ansiGreen,
    'terminal.ansiMagenta': spec.ansiMagenta,
    'terminal.ansiRed': spec.ansiRed,
    'terminal.ansiWhite': spec.ansiWhite,
    'terminal.ansiYellow': spec.ansiYellow,
    'terminal.background': spec.editorBg,
    'terminal.border': spec.panelBorder,
    'terminal.foreground': spec.fg,
    'terminal.selectionBackground': spec.selectionBg,
    'textBlockQuote.background': spec.blockquoteBg,
    'textBlockQuote.border': spec.blockquoteBorder,
    'textLink.foreground': spec.link,
    'textPreformat.foreground': spec.preformat,
    'titleBar.activeBackground': titleBg,
    'titleBar.activeForeground': spec.statusFg,
    'titleBar.inactiveBackground': titleBg,
    'titleBar.inactiveForeground': spec.inactiveFg,
    'tree.indentGuidesStroke': spec.indentGuideBg,
    'walkThrough.embeddedEditorBackground': spec.blockquoteBg,
    'welcomePage.tileHoverBackground': spec.welcomeHoverBg,
  }

  if (spec.sidebarBorder) {
    colors['sideBar.border'] = spec.sidebarBorder
  }
  if (spec.statusBarBorder) {
    colors['statusBar.border'] = spec.statusBarBorder
  }

  return withModernUiTokens(colors)
}

export const WADA_BALANCED_SPEC: WadaPaletteSpec = {
  editorBg: '#23272f',
  chromeBg: '#1d2027',
  inputBg: '#191c22',
  widgetBg: '#1d2027',
  peekEditorBg: '#1a1d24',
  peekResultBg: '#1e222a',
  lineHighlightBg: '#2b303a',
  hoverBg: '#2c313b',
  focusListBg: '#323844',
  border: '#171a20',
  panelBorder: '#3a414d',
  focusBorder: '#5c7696',
  indentGuideBg: '#373d47',
  indentGuideActiveBg: '#82889180',
  scrollbarBg: '#4d556358',
  scrollbarHoverBg: '#5e68797a',
  scrollbarActiveBg: '#7a84968c',
  blockquoteBg: '#292e38',
  blockquoteBorder: '#4c5463',
  buttonBg: '#3e4654',
  buttonSecondaryBg: '#2e333d',
  buttonSecondaryFg: '#d0cfc5',
  separatorBg: '#333944',
  bracketMatchBg: '#465061',
  toggledBg: '#4f5663',
  welcomeHoverBg: '#3b424f',

  fg: '#d0cfc5',
  strongFg: '#e6e3da',
  mutedFg: '#828891',
  statusFg: '#a5aab2',
  inactiveFg: '#6f7782',
  ignoredFg: '#6f7782',
  lineNumberFg: '#555d6b',
  inlayFg: '#9ca3ad',
  tabActiveBorder: '#d69a68',
  cursorFg: '#d69a68',
  remoteBg: '#4e6d94',
  debuggingBg: '#a85c38',

  error: '#e66c61',
  warning: '#d69a68',
  info: '#6fb3ab',
  link: '#7ca5d1',
  preformat: '#d69a68',
  bracket1: '#ddc282',
  bracket2: '#b896c7',
  bracket3: '#6fb3ab',

  gutterAdded: '#5c9e78',
  gutterModified: '#c49c54',
  gutterDeleted: '#c25b55',
  diffInsertedBg: '#5c9e782e',
  diffRemovedBg: '#c25b5530',
  inlineDiffRemovedBg: '#c25b5530',

  selectionBg: '#4c5c7566',
  selectionHighlightBg: '#ddc2822e',
  selectionHighlightBorder: '#9ca3ad',
  findMatchBg: '#d69a6840',
  findMatchHighlightBg: '#d0cfc522',
  wordHighlightBg: '#7ca5d124',
  wordHighlightStrongBg: '#d0cfc520',
  wordHighlightBorder: '#828891',
  linkedEditingBg: '#7ca5d11f',
  rulerFg: '#d0cfc51f',
  whitespaceFg: '#d0cfc51c',
  bubbleBg: '#4c5c7524',
  bubbleHoverBg: '#4c5c753d',

  ansiBlack: '#3a3f4a',
  ansiBrightBlack: '#78808c',
  ansiRed: '#d97a72',
  ansiBrightRed: '#e88f87',
  ansiGreen: '#98b882',
  ansiBrightGreen: '#acc997',
  ansiYellow: '#d69a68',
  ansiBrightYellow: '#e3b886',
  ansiBlue: '#7ca5d1',
  ansiBrightBlue: '#95b9e0',
  ansiMagenta: '#b896c7',
  ansiBrightMagenta: '#ccadd9',
  ansiCyan: '#6fb3ab',
  ansiBrightCyan: '#88c7bf',
  ansiWhite: '#d0cfc5',
  ansiBrightWhite: '#e6e3da',
}

export const WADA_DEEP_SPEC: WadaPaletteSpec = {
  editorBg: '#151821',
  chromeBg: '#10131a',
  inputBg: '#0d1016',
  widgetBg: '#10131a',
  peekEditorBg: '#11141c',
  peekResultBg: '#131721',
  lineHighlightBg: '#1e2330',
  hoverBg: '#202635',
  focusListBg: '#272e40',
  border: '#0c0f15',
  panelBorder: '#2d3546',
  focusBorder: '#5a769c',
  indentGuideBg: '#282f3f',
  indentGuideActiveBg: '#79809180',
  scrollbarBg: '#40485c58',
  scrollbarHoverBg: '#525c757a',
  scrollbarActiveBg: '#6c77948c',
  blockquoteBg: '#1b202c',
  blockquoteBorder: '#3b4459',
  buttonBg: '#2f384a',
  buttonSecondaryBg: '#222836',
  buttonSecondaryFg: '#d3d1c9',
  separatorBg: '#252c3b',
  bracketMatchBg: '#374257',
  toggledBg: '#3f4b61',
  welcomeHoverBg: '#2b3344',

  fg: '#d3d1c9',
  strongFg: '#eae6de',
  mutedFg: '#798091',
  statusFg: '#9ba2b2',
  inactiveFg: '#676f80',
  ignoredFg: '#676f80',
  lineNumberFg: '#4e5668',
  inlayFg: '#969eb0',
  tabActiveBorder: '#7da9d9',
  cursorFg: '#7da9d9',
  remoteBg: '#466691',
  debuggingBg: '#a85838',

  error: '#e86a5f',
  warning: '#d99e6b',
  info: '#6cb6b0',
  link: '#7da9d9',
  preformat: '#d99e6b',
  bracket1: '#e0c585',
  bracket2: '#bb99cc',
  bracket3: '#6cb6b0',

  gutterAdded: '#59a37b',
  gutterModified: '#cca256',
  gutterDeleted: '#c95d57',
  diffInsertedBg: '#59a37b2c',
  diffRemovedBg: '#c95d5730',
  inlineDiffRemovedBg: '#c95d5730',

  selectionBg: '#4556786b',
  selectionHighlightBg: '#e0c5852c',
  selectionHighlightBorder: '#969eb0',
  findMatchBg: '#d99e6b40',
  findMatchHighlightBg: '#d3d1c922',
  wordHighlightBg: '#7da9d924',
  wordHighlightStrongBg: '#d3d1c920',
  wordHighlightBorder: '#798091',
  linkedEditingBg: '#7da9d91f',
  rulerFg: '#d3d1c91e',
  whitespaceFg: '#d3d1c91b',
  bubbleBg: '#45567824',
  bubbleHoverBg: '#4556783d',

  ansiBlack: '#2c3140',
  ansiBrightBlack: '#737b8f',
  ansiRed: '#dc7c75',
  ansiBrightRed: '#ec938c',
  ansiGreen: '#94bc83',
  ansiBrightGreen: '#a9ce98',
  ansiYellow: '#d99e6b',
  ansiBrightYellow: '#e7be89',
  ansiBlue: '#7da9d9',
  ansiBrightBlue: '#98bfe8',
  ansiMagenta: '#bb99cc',
  ansiBrightMagenta: '#cfb0de',
  ansiCyan: '#6cb6b0',
  ansiBrightCyan: '#87cbc5',
  ansiWhite: '#d3d1c9',
  ansiBrightWhite: '#eae6de',
}

export const WADA_DARKER_SPEC: WadaPaletteSpec = {
  ...WADA_BALANCED_SPEC,
  editorBg: '#1d2128',
  chromeBg: '#181b21',
  inputBg: '#14171c',
  widgetBg: '#181b21',
  peekEditorBg: '#15181e',
  peekResultBg: '#191d24',
  lineHighlightBg: '#262b35',
  hoverBg: '#272c36',
  focusListBg: '#2d333f',
  border: '#12151a',
  panelBorder: '#353c48',
  blockquoteBg: '#232832',
}

export const WADA_VIVID_SPEC: WadaPaletteSpec = {
  editorBg: '#1a1e26',
  chromeBg: '#14171e',
  inputBg: '#101319',
  widgetBg: '#14171e',
  peekEditorBg: '#141820',
  peekResultBg: '#171b24',
  lineHighlightBg: '#252b36',
  hoverBg: '#262d38',
  focusListBg: '#2d3543',
  border: '#0f1218',
  panelBorder: '#3b4454',
  focusBorder: '#6b93c2',
  indentGuideBg: '#303744',
  indentGuideActiveBg: '#8b93a188',
  scrollbarBg: '#4c56695e',
  scrollbarHoverBg: '#616d8480',
  scrollbarActiveBg: '#7e8ba694',
  blockquoteBg: '#212630',
  blockquoteBorder: '#475266',
  buttonBg: '#364052',
  buttonSecondaryBg: '#272e3a',
  buttonSecondaryFg: '#e0dfd6',
  separatorBg: '#2d3543',
  bracketMatchBg: '#414d63',
  toggledBg: '#4a5770',
  welcomeHoverBg: '#323b4a',

  fg: '#e0dfd6',
  strongFg: '#f2f0e9',
  mutedFg: '#8b93a1',
  statusFg: '#b2b8c2',
  inactiveFg: '#757e8c',
  ignoredFg: '#757e8c',
  lineNumberFg: '#5b6475',
  inlayFg: '#a7b0bd',
  tabActiveBorder: '#7fb6eb',
  cursorFg: '#edd085',
  remoteBg: '#4973a8',
  debuggingBg: '#bd5d35',

  error: '#f56b5e',
  warning: '#e6a76c',
  info: '#6cc7bc',
  link: '#7fb6eb',
  preformat: '#e6a76c',
  bracket1: '#edd085',
  bracket2: '#c99cde',
  bracket3: '#6cc7bc',

  gutterAdded: '#5ab382',
  gutterModified: '#d9ad54',
  gutterDeleted: '#d95e57',
  diffInsertedBg: '#5ab38233',
  diffRemovedBg: '#d95e5735',
  inlineDiffRemovedBg: '#d95e5735',

  selectionBg: '#52698c73',
  selectionHighlightBg: '#edd08533',
  selectionHighlightBorder: '#c2c8d1',
  findMatchBg: '#e6a76c47',
  findMatchHighlightBg: '#e0dfd626',
  wordHighlightBg: '#7fb6eb29',
  wordHighlightStrongBg: '#e0dfd624',
  wordHighlightBorder: '#8b93a1',
  linkedEditingBg: '#7fb6eb24',
  rulerFg: '#e0dfd622',
  whitespaceFg: '#e0dfd61e',
  bubbleBg: '#52698c28',
  bubbleHoverBg: '#52698c44',

  ansiBlack: '#323947',
  ansiBrightBlack: '#808999',
  ansiRed: '#eb7c70',
  ansiBrightRed: '#f59389',
  ansiGreen: '#a1cc82',
  ansiBrightGreen: '#b6dc99',
  ansiYellow: '#e6a76c',
  ansiBrightYellow: '#f2cb8d',
  ansiBlue: '#7fb6eb',
  ansiBrightBlue: '#9bc7f2',
  ansiMagenta: '#c99cde',
  ansiBrightMagenta: '#d9b5eb',
  ansiCyan: '#6cc7bc',
  ansiBrightCyan: '#88dad0',
  ansiWhite: '#e0dfd6',
  ansiBrightWhite: '#f2f0e9',
}
