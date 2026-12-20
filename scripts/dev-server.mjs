import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = resolve(__dirname, '..')
const PORT = Number(process.env.PORT || 3000)

function loadThemes() {
  const pkgPath = join(ROOT_DIR, 'package.json')
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
  const entries = pkg?.contributes?.themes ?? []

  return {
    displayName: pkg.displayName || pkg.name || 'VS Code Theme',
    name: pkg.name || '',
    themes: entries.map((entry) => {
      const themePath = resolve(ROOT_DIR, entry.path)
      if (!themePath.startsWith(ROOT_DIR)) {
        return {
          error: 'Invalid theme path',
          label: entry.label,
          path: entry.path,
          uiTheme: entry.uiTheme,
        }
      }
      try {
        const data = JSON.parse(readFileSync(themePath, 'utf8'))
        return {
          data,
          label: entry.label,
          path: entry.path,
          uiTheme: entry.uiTheme,
        }
      } catch (err) {
        return {
          error: err instanceof Error ? err.message : String(err),
          label: entry.label,
          path: entry.path,
          uiTheme: entry.uiTheme,
        }
      }
    }),
    version: pkg.version || '',
  }
}

const HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VS Code Theme Preview</title>
  <style>
    :root {
      --bg: #282c34;
      --surface: #21252b;
      --border: #3e4452;
      --fg: #abb2bf;
      --fg-strong: #e6e6e6;
      --muted: #7f848e;
      --accent: #61afef;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--surface);
      color: var(--fg);
      min-height: 100vh;
    }
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 20px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
    }
    .brand {
      display: flex;
      align-items: baseline;
      gap: 10px;
    }
    .brand h1 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--fg-strong);
    }
    .brand span {
      font-size: 12px;
      color: var(--muted);
    }
    .controls {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    button.variant {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--fg);
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 13px;
      cursor: pointer;
    }
    button.variant.active {
      background: var(--bg);
      color: var(--fg-strong);
      border-color: var(--accent);
    }
    main {
      padding: 20px;
      display: grid;
      gap: 20px;
      max-width: 1360px;
      margin: 0 auto;
    }
    .workbench {
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow: hidden;
      display: grid;
      grid-template-rows: 32px 1fr 24px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
    }
    .titlebar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      font-size: 12px;
      border-bottom: 1px solid var(--border);
    }
    .wb-body {
      display: grid;
      grid-template-columns: 44px 200px 1fr;
      min-height: 360px;
    }
    .activitybar {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      padding: 12px 0;
      border-right: 1px solid var(--border);
      font-size: 11px;
    }
    .badge {
      padding: 2px 6px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 600;
    }
    .sidebar {
      padding: 10px 0;
      font-size: 12px;
      border-right: 1px solid var(--border);
    }
    .sidebar-header {
      padding: 4px 12px;
      font-size: 11px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      font-weight: 600;
    }
    .file {
      padding: 4px 12px 4px 20px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .editor-pane {
      display: grid;
      grid-template-rows: 34px 1fr 130px;
      min-width: 0;
    }
    .tabs {
      display: flex;
      border-bottom: 1px solid var(--border);
      font-size: 12px;
    }
    .tab {
      padding: 0 14px;
      display: flex;
      align-items: center;
      border-right: 1px solid var(--border);
    }
    .code {
      margin: 0;
      padding: 14px 18px;
      overflow: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 13px;
      line-height: 1.6;
    }
    .line {
      display: flex;
      gap: 14px;
      padding: 0 8px 0 4px;
      border-radius: 2px;
    }
    .gutter {
      width: 3px;
      flex: none;
    }
    .ln {
      width: 24px;
      text-align: right;
      user-select: none;
      flex: none;
    }
    .terminal {
      border-top: 1px solid var(--border);
      padding: 10px 14px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 12px;
      overflow: auto;
    }
    .ansi-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 6px;
    }
    .statusbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      font-size: 11px;
    }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 16px;
    }
    .panel h2 {
      margin: 0 0 12px;
      font-size: 14px;
      font-weight: 600;
      color: var(--fg-strong);
    }
    .swatches {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 10px;
    }
    .swatch {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--bg);
      font-size: 12px;
    }
    .chip {
      width: 26px;
      height: 26px;
      border-radius: 4px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      flex: none;
    }
    .meta {
      min-width: 0;
      flex: 1;
    }
    .meta .name {
      font-weight: 600;
      color: var(--fg-strong);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .meta .sub {
      color: var(--muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
    }
    .ratio {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.08);
    }
    @media (max-width: 800px) {
      .wb-body { grid-template-columns: 1fr; }
      .activitybar, .sidebar { display: none; }
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <h1 id="pkg-title">VS Code Theme Preview</h1>
      <span id="pkg-meta"></span>
    </div>
    <div class="controls" id="variant-buttons"></div>
  </header>
  <main>
    <section class="workbench" id="workbench">
      <div class="titlebar" id="titlebar">
        <span id="tb-title"></span>
        <span id="tb-path" style="opacity:0.75"></span>
      </div>
      <div class="wb-body">
        <div class="activitybar" id="activitybar">
          <span>EXP</span>
          <span>SRC</span>
          <span class="badge" id="ab-badge">3</span>
        </div>
        <aside class="sidebar" id="sidebar">
          <div class="sidebar-header" id="sb-header">Explorer</div>
          <div class="file" id="f-active">themeData.ts</div>
          <div class="file">Theme.ts</div>
          <div class="file">package.json</div>
          <div class="file" id="f-ignored">dist/</div>
        </aside>
        <div class="editor-pane">
          <div class="tabs" id="tabs">
            <div class="tab" id="tab-active">themeData.ts</div>
            <div class="tab" id="tab-inactive">package.json</div>
          </div>
          <pre class="code" id="code-area"></pre>
          <div class="terminal" id="terminal">
            <div id="term-prompt">$ npm run build:theme</div>
            <div class="ansi-row" id="ansi-normal"></div>
            <div class="ansi-row" id="ansi-bright"></div>
          </div>
        </div>
      </div>
      <div class="statusbar" id="statusbar">
        <span id="sb-left">main · 0 errors · 1 warning</span>
        <span id="sb-right">UTF-8 · TypeScript</span>
      </div>
    </section>

    <section class="panel">
      <h2>Syntax Palette &amp; Contrast vs. editor.background</h2>
      <div class="swatches" id="syntax-swatches"></div>
    </section>

    <section class="panel">
      <h2>UI &amp; Diff Tokens</h2>
      <div class="swatches" id="ui-swatches"></div>
    </section>
  </main>
  <script>
    function hexToRgb(hex) {
      if (!hex || typeof hex !== 'string') return null
      const clean = hex.replace('#', '')
      if (clean.length === 3) {
        return clean.split('').map((c) => parseInt(c + c, 16))
      }
      if (clean.length >= 6) {
        return [
          parseInt(clean.slice(0, 2), 16),
          parseInt(clean.slice(2, 4), 16),
          parseInt(clean.slice(4, 6), 16),
        ]
      }
      return null
    }
    function lum(rgb) {
      const [r, g, b] = rgb.map((v) => {
        const s = v / 255
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    function contrast(a, b) {
      const ra = hexToRgb(a)
      const rb = hexToRgb(b)
      if (!ra || !rb) return null
      const l1 = lum(ra)
      const l2 = lum(rb)
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
    }
    function findScopeColor(tokens, target) {
      for (const t of tokens || []) {
        const scopes = Array.isArray(t.scope) ? t.scope : [t.scope || '']
        if (scopes.some((s) => s.split(',').map((p) => p.trim()).includes(target))) {
          if (t.settings && t.settings.foreground) return t.settings.foreground
        }
      }
      return null
    }
    function escapeHtml(str) {
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
    }
    function renderSwatch(name, hex, bg) {
      const ratio = bg ? contrast(hex, bg) : null
      const ratioBadge = ratio
        ? '<span class="ratio">' + ratio.toFixed(2) + ':1</span>'
        : ''
      return (
        '<div class="swatch">' +
        '<div class="chip" style="background:' + (hex || 'transparent') + '"></div>' +
        '<div class="meta">' +
        '<div class="name">' + escapeHtml(name) + '</div>' +
        '<div class="sub">' + escapeHtml(hex || 'unset') + '</div>' +
        '</div>' +
        ratioBadge +
        '</div>'
      )
    }

    let state = { themes: [], active: 0 }

    function applyTheme(idx) {
      state.active = idx
      const item = state.themes[idx]
      document.querySelectorAll('button.variant').forEach((btn, i) => {
        btn.classList.toggle('active', i === idx)
      })
      if (!item || !item.data) return
      const data = item.data
      const c = data.colors || {}
      const tokens = data.tokenColors || []
      const bg = c['editor.background'] || '#282c34'
      const fg = c['editor.foreground'] || '#abb2bf'
      const border = c['panel.border'] || c['editorGroup.border'] || '#3e4452'

      document.documentElement.style.setProperty('--bg', bg)
      document.documentElement.style.setProperty('--surface', c['sideBar.background'] || bg)
      document.documentElement.style.setProperty('--border', border)
      document.documentElement.style.setProperty('--fg', fg)
      document.documentElement.style.setProperty('--fg-strong', c['tab.activeForeground'] || fg)
      document.documentElement.style.setProperty('--accent', c['textLink.foreground'] || '#61afef')

      const tb = document.getElementById('titlebar')
      tb.style.background = c['titleBar.activeBackground'] || bg
      tb.style.color = c['titleBar.activeForeground'] || fg
      document.getElementById('tb-title').textContent =
        item.label + ' (JSON name: ' + (data.name || 'none') + ')'
      document.getElementById('tb-path').textContent = item.path

      const ab = document.getElementById('activitybar')
      ab.style.background = c['activityBar.background'] || bg
      ab.style.color = c['activityBar.foreground'] || fg
      const badge = document.getElementById('ab-badge')
      badge.style.background = c['activityBarBadge.background'] || '#4d78cc'
      badge.style.color = c['activityBarBadge.foreground'] || '#fff'

      const sb = document.getElementById('sidebar')
      sb.style.background = c['sideBar.background'] || bg
      sb.style.color = c['sideBar.foreground'] || fg
      const sbh = document.getElementById('sb-header')
      sbh.style.background = c['sideBarSectionHeader.background'] || bg
      sbh.style.color = c['sideBarSectionHeader.foreground'] || fg
      const fActive = document.getElementById('f-active')
      fActive.style.background = c['list.activeSelectionBackground'] || 'transparent'
      fActive.style.color = c['list.activeSelectionForeground'] || fg
      document.getElementById('f-ignored').style.color =
        c['gitDecoration.ignoredResourceForeground'] || fg

      const tabs = document.getElementById('tabs')
      tabs.style.background = c['editorGroupHeader.tabsBackground'] || bg
      const tAct = document.getElementById('tab-active')
      tAct.style.background = c['tab.activeBackground'] || bg
      tAct.style.color = c['tab.activeForeground'] || fg
      tAct.style.borderBottom = '2px solid ' + (c['tab.activeBorder'] || fg)
      const tInact = document.getElementById('tab-inactive')
      tInact.style.background = c['tab.inactiveBackground'] || bg
      tInact.style.color = c['sideBar.foreground'] || fg

      const st = document.getElementById('statusbar')
      st.style.background = c['statusBar.background'] || bg
      st.style.color = c['statusBar.foreground'] || fg

      const p = {
        comment: findScopeColor(tokens, 'comment') || '#7f848e',
        constant: findScopeColor(tokens, 'constant.numeric') || '#d19a66',
        fn: findScopeColor(tokens, 'entity.name.function') || '#61afef',
        keyword: findScopeColor(tokens, 'keyword') || '#c678dd',
        operator: findScopeColor(tokens, 'keyword.operator.logical') || '#56b6c2',
        str: findScopeColor(tokens, 'string') || '#98c379',
        type: findScopeColor(tokens, 'entity.name.type') || '#e5c07b',
        variable: findScopeColor(tokens, 'variable') || '#e06c75',
      }
      const b1 = c['editorBracketHighlight.foreground1'] || p.constant
      const b2 = c['editorBracketHighlight.foreground2'] || p.keyword
      const b3 = c['editorBracketHighlight.foreground3'] || p.operator
      const lnFg = c['editorLineNumber.foreground'] || '#495162'
      const lnAct = c['editorLineNumber.activeForeground'] || fg
      const lineBg = c['editor.lineHighlightBackground'] || 'transparent'
      const selBg = c['editor.selectionBackground'] || 'transparent'
      const addGutter = c['editorGutter.addedBackground'] || '#109868'
      const modGutter = c['editorGutter.modifiedBackground'] || '#948B60'
      const delGutter = c['editorGutter.deletedBackground'] || '#9A353D'
      const diffInsBg = c['diffEditor.insertedTextBackground'] || 'transparent'

      const lines = [
        {
          html: '<span style="color:' + p.comment + ';font-style:italic">// Preview rendered live from ' + escapeHtml(item.path) + '</span>',
        },
        {
          bg: diffInsBg,
          gutter: addGutter,
          html:
            '<span style="color:' + p.keyword + '">export interface</span> ' +
            '<span style="color:' + p.type + '">Palette</span> ' +
            '<span style="color:' + b1 + '">{</span> ' +
            '<span style="color:' + p.variable + '">name</span>: ' +
            '<span style="color:' + p.type + '">string</span> ' +
            '<span style="color:' + b1 + '">}</span>',
        },
        {
          active: true,
          bg: lineBg,
          gutter: modGutter,
          html:
            '<span style="color:' + p.keyword + '">export function</span> ' +
            '<span style="color:' + p.fn + '">greet</span>' +
            '<span style="color:' + b2 + '">(</span>' +
            '<span style="color:' + p.variable + '">target</span>: ' +
            '<span style="color:' + p.type + '">string</span>' +
            '<span style="color:' + b2 + '">)</span> <span style="color:' + b2 + '">{</span>',
        },
        {
          html:
            '  <span style="color:' + p.keyword + '">const</span> ' +
            '<span style="background:' + selBg + ';border-radius:2px;color:' + p.variable + '">ratio</span> ' +
            '<span style="color:' + p.operator + '">=</span> ' +
            '<span style="color:' + p.constant + '">4.5</span>;',
        },
        {
          gutter: delGutter,
          html:
            '  <span style="color:' + p.keyword + '">return</span> ' +
            '<span style="color:' + p.str + '">&quot;Hello &quot;</span> ' +
            '<span style="color:' + p.operator + '">+</span> ' +
            '<span style="color:' + p.variable + '">target</span> ' +
            '<span style="color:' + b3 + '">/* () */</span>;',
        },
        {
          html: '<span style="color:' + b2 + '">}</span>',
        },
      ]

      const codeEl = document.getElementById('code-area')
      codeEl.style.background = bg
      codeEl.style.color = fg
      codeEl.innerHTML = lines
        .map(
          (l, i) =>
            '<div class="line" style="background:' + (l.bg || 'transparent') + '">' +
            '<span class="gutter" style="background:' + (l.gutter || 'transparent') + '"></span>' +
            '<span class="ln" style="color:' + (l.active ? lnAct : lnFg) + '">' + (i + 1) + '</span>' +
            '<span>' + l.html + '</span>' +
            '</div>',
        )
        .join('')

      const term = document.getElementById('terminal')
      term.style.background = c['terminal.background'] || bg
      term.style.color = c['terminal.foreground'] || fg
      term.style.borderTopColor = c['terminal.border'] || border
      const normalKeys = [
        ['Black', 'terminal.ansiBlack'],
        ['Red', 'terminal.ansiRed'],
        ['Green', 'terminal.ansiGreen'],
        ['Yellow', 'terminal.ansiYellow'],
        ['Blue', 'terminal.ansiBlue'],
        ['Magenta', 'terminal.ansiMagenta'],
        ['Cyan', 'terminal.ansiCyan'],
        ['White', 'terminal.ansiWhite'],
      ]
      const brightKeys = [
        ['BrBlack', 'terminal.ansiBrightBlack'],
        ['BrRed', 'terminal.ansiBrightRed'],
        ['BrGreen', 'terminal.ansiBrightGreen'],
        ['BrYellow', 'terminal.ansiBrightYellow'],
        ['BrBlue', 'terminal.ansiBrightBlue'],
        ['BrMagenta', 'terminal.ansiBrightMagenta'],
        ['BrCyan', 'terminal.ansiBrightCyan'],
        ['BrWhite', 'terminal.ansiBrightWhite'],
      ]
      document.getElementById('ansi-normal').innerHTML = normalKeys
        .map(([n, k]) => '<span style="color:' + (c[k] || fg) + '">● ' + n + '</span>')
        .join('')
      document.getElementById('ansi-bright').innerHTML = brightKeys
        .map(([n, k]) => '<span style="color:' + (c[k] || fg) + '">● ' + n + '</span>')
        .join('')

      document.getElementById('syntax-swatches').innerHTML = [
        ['editor.foreground', fg],
        ['comment', p.comment],
        ['keyword', p.keyword],
        ['entity.name.function', p.fn],
        ['entity.name.type', p.type],
        ['string', p.str],
        ['variable', p.variable],
        ['constant.numeric', p.constant],
        ['operator', p.operator],
        ['bracket1', b1],
        ['bracket2', b2],
        ['bracket3', b3],
      ]
        .map(([n, h]) => renderSwatch(n, h, bg))
        .join('')

      const uiKeys = [
        'editor.background',
        'sideBar.background',
        'statusBar.background',
        'editor.lineHighlightBackground',
        'editor.selectionBackground',
        'editorError.foreground',
        'editorWarning.foreground',
        'editorGutter.addedBackground',
        'editorGutter.modifiedBackground',
        'editorGutter.deletedBackground',
        'diffEditor.insertedTextBackground',
        'diffEditor.removedTextBackground',
      ]
      document.getElementById('ui-swatches').innerHTML = uiKeys
        .map((k) => renderSwatch(k, c[k], bg))
        .join('')
    }

    fetch('/api/themes')
      .then((r) => r.json())
      .then((payload) => {
        document.getElementById('pkg-title').textContent = payload.displayName
        document.getElementById('pkg-meta').textContent =
          payload.name + ' · v' + payload.version + ' · ' + payload.themes.length + ' themes'
        state.themes = payload.themes
        const btns = document.getElementById('variant-buttons')
        btns.innerHTML = payload.themes
          .map(
            (t, i) =>
              '<button class="variant" data-idx="' + i + '">' + escapeHtml(t.label) + '</button>',
          )
          .join('')
        btns.querySelectorAll('button.variant').forEach((btn) => {
          btn.addEventListener('click', () => applyTheme(Number(btn.dataset.idx)))
        })
        if (payload.themes.length > 0) applyTheme(0)
      })
      .catch((err) => {
        document.getElementById('code-area').textContent =
          'Failed to load /api/themes: ' + err.message
      })
  </script>
</body>
</html>
`

const server = createServer((req, res) => {
  const url = (req.url || '/').split('?')[0]

  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok' }))
    return
  }

  if (url === '/api/themes') {
    try {
      const payload = loadThemes()
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify(payload))
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' })
      res.end(
        JSON.stringify({
          error: err instanceof Error ? err.message : String(err),
        }),
      )
    }
    return
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(HTML)
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`VS Code Theme Preview running at http://localhost:${PORT}`)
})
