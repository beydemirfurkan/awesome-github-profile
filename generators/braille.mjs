// Braille — the reader's name and line embossed in uncontracted (grade 1)
// braille on heavy paper. The dots are lit, not drawn: a blurred alpha map of
// the dots is the height field for feDiffuseLighting, and the light's azimuth
// turns slowly so the shadows travel round each dot. Pure module; see
// meta.json `generator`.
//
//   node generators/braille.mjs [out.svg]

import { plainUpper } from './lib/field.mjs'

const r1 = (n) => Math.round(n * 10) / 10
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// data-max on the print lines is set from the braille, not measured: the name
// row holds 19 cells to x = 880 (a capital or a space is a cell too), the
// line row about 50. fit only sees the print, so it cannot find these limits.

// dots 1-2-3 run down the left column, 4-5-6 down the right
const LETTER = { a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134', n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356' }
const PUNCT = { ',': '2', ';': '23', ':': '25', '.': '256', '!': '235', '?': '236', "'": '3', '-': '36', '/': '34' }
const DIGIT = { 1: 'a', 2: 'b', 3: 'c', 4: 'd', 5: 'e', 6: 'f', 7: 'g', 8: 'h', 9: 'i', 0: 'j' }
const CAPITAL = '6', NUMBER = '3456'

/** Text → braille cells (each a string of dot numbers; '' is a blank cell). Accents are dropped. */
export function cellsOf(text, locale = 'en-US') {
  const cells = []
  let inNumber = false
  for (const raw of String(text)) {
    const upper = plainUpper(raw, locale)
    const lower = upper.toLowerCase()
    if (/\s/.test(raw)) { cells.push(''); inNumber = false; continue }
    if (DIGIT[upper] !== undefined) {
      if (!inNumber) cells.push(NUMBER)
      inNumber = true
      cells.push(LETTER[DIGIT[upper]])
      continue
    }
    inNumber = false
    if (LETTER[lower]) {
      if (raw !== raw.toLocaleLowerCase(locale)) cells.push(CAPITAL)
      cells.push(LETTER[lower])
    } else if (PUNCT[raw]) cells.push(PUNCT[raw])
  }
  return cells
}

const dotsOf = (cells, x0, y0, pitch, cellPitch, r, maxX) => {
  let out = ''
  cells.forEach((cell, i) => {
    const cx = x0 + i * cellPitch
    if (cx > maxX) return
    for (const d of cell) {
      const n = Number(d)
      const col = n > 3 ? 1 : 0, row = (n - 1) % 3
      out += `<circle cx="${r1(cx + col * pitch)}" cy="${r1(y0 + row * pitch)}" r="${r}"/>`
    }
  })
  return out
}

const PAPER = '#efeae0', INK = '#8b8476'
const serif = `Georgia, 'Times New Roman', serif`
const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`

export function render(values = {}, { locale = 'en-US' } = {}) {
  const name = values.name ?? 'Jane Doe'
  const tagline = values.tagline ?? 'builds quiet, sturdy software'
  const initial = [...plainUpper(name, locale)].find((c) => /[A-Z]/.test(c))?.toLowerCase() ?? 'a'

  const big = dotsOf(cellsOf(name, locale), 86, 96, 18, 44, 6.2, 880)
  const small = dotsOf(cellsOf(tagline, locale), 86, 268, 8.5, 21, 3, 1130)
  const mono = dotsOf([LETTER[initial]], 996, 92, 66, 0, 26, 9999)
  let ghosts = ''
  for (const [x, y] of [[996, 92], [996, 158], [996, 224], [1062, 92], [1062, 158], [1062, 224]]) ghosts += `<circle cx="${x}" cy="${y}" r="25"/>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Braille — a name and a line embossed in grade 1 braille">
<title>Braille</title>
<desc>Heavy off-white paper embossed with braille: the name in large cells with its print beneath, a line in smaller cells below that, and the first letter as one giant cell on the right. The light moves slowly, so the shadows travel round each raised dot.</desc>
<defs>
<filter id="br-emboss" x="0" y="0" width="1200" height="420" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="h"/>
<feDiffuseLighting in="h" surfaceScale="5" diffuseConstant="1.16" lighting-color="${PAPER}" result="lit">
<feDistantLight azimuth="225" elevation="58"><animate attributeName="azimuth" values="200;330;200" dur="14s" repeatCount="indefinite"/></feDistantLight>
</feDiffuseLighting>
<feSpecularLighting in="h" surfaceScale="5" specularConstant="0.5" specularExponent="22" lighting-color="#ffffff" result="sheen">
<feDistantLight azimuth="225" elevation="58"><animate attributeName="azimuth" values="200;330;200" dur="14s" repeatCount="indefinite"/></feDistantLight>
</feSpecularLighting>
<feComposite in="sheen" in2="h" operator="in" result="sheen2"/>
<feMerge><feMergeNode in="lit"/><feMergeNode in="sheen2"/></feMerge>
</filter>
<radialGradient id="br-dome"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset="0.55" stop-color="#000" stop-opacity="0.85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<filter id="br-fibre" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="14"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.4  0 0 0 0 0.36  0 0 0 0 0.3  0 0 0 0.09 0"/>
</filter>
</defs>

<!-- the paper is the lit surface: flat where nothing is raised -->
<g filter="url(#br-emboss)">
<rect width="1200" height="420" fill="#000" fill-opacity="0"/>
<g fill="#000">${big}${small}</g>
<g fill="url(#br-dome)">${mono}</g>
</g>
<rect width="1200" height="420" filter="url(#br-fibre)"/>
<g fill="none" stroke="${INK}" stroke-width="0.7" stroke-dasharray="2 3" opacity="0.35">${ghosts}</g>

<!-- ink print, quiet, under each braille line -->
<text x="86" y="196" font-family="${serif}" font-size="20" fill="${INK}" data-slot="name" data-max="15">${esc(name)}</text>
<text x="86" y="322" font-family="${serif}" font-size="14" font-style="italic" fill="${INK}" data-slot="tagline" data-max="40">${esc(tagline)}</text>
<line x1="84" y1="356" x2="860" y2="356" stroke="${INK}" stroke-width="0.6" opacity="0.5"/>
<text x="84" y="380" font-family="${sans}" font-size="9.5" letter-spacing="2" fill="${INK}" data-slot="footnote" data-max="60" data-case="upper">GRADE 1 BRAILLE · RUN A FINGER ACROSS THE SCREEN</text>
<text x="1029" y="300" text-anchor="middle" font-family="${serif}" font-size="15" font-style="italic" fill="${INK}">${esc(initial)}</text>
</svg>
`
}

if (globalThis.process?.argv?.[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const { writeFileSync } = await import('node:fs')
  const out = process.argv[2] ?? new URL('../assets/encoded/braille.svg', import.meta.url)
  const svg = render()
  writeFileSync(out, svg)
  console.log(String(out), svg.length)
}
