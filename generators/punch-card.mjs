// Punch Card — an 80-column card punched in Hollerith code with a FORTRAN
// statement of the reader's choosing. The holes are computed from the text,
// so the card is real: a reader (or a person with the code chart) gets back
// exactly what the top edge prints. Pure module; see meta.json `generator`.
//
//   node generators/punch-card.mjs [out.svg]

import { plainUpper } from './lib/field.mjs'

const r1 = (n) => Math.round(n * 10) / 10
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// IBM 029 Hollerith. Rows are named 12, 11, 0–9; a character is a set of rows.
const H = { ' ': [], '&': [12], '-': [11], '/': [0, 1], '.': [12, 3, 8], '<': [12, 4, 8], '(': [12, 5, 8], '+': [12, 6, 8], '|': [12, 7, 8],
  '!': [11, 2, 8], '$': [11, 3, 8], '*': [11, 4, 8], ')': [11, 5, 8], ';': [11, 6, 8], ',': [0, 3, 8], '%': [0, 4, 8], '_': [0, 5, 8], '>': [0, 6, 8], '?': [0, 7, 8],
  ':': [2, 8], '#': [3, 8], '@': [4, 8], "'": [5, 8], '=': [6, 8], '"': [7, 8] }
for (let d = 0; d <= 9; d++) H[String(d)] = [d]
'ABCDEFGHI'.split('').forEach((c, i) => { H[c] = [12, i + 1] })
'JKLMNOPQR'.split('').forEach((c, i) => { H[c] = [11, i + 1] })
'STUVWXYZ'.split('').forEach((c, i) => { H[c] = [0, i + 2] })
const ROWS = [12, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

const CARD = '#efe2bf', PRINT = '#2e5e4e', TYPE = '#1b1b19', DESK = '#1d2124'
const mono = `'Courier New', 'Liberation Mono', 'Nimbus Mono PS', Courier, monospace`

// card geometry at 120px per inch: 7⅜ × 3¼ in
const CX = 22, CY = 15, CW = 885, CH = 390
const colX = (c) => CX + 30.1 + (c - 1) * 10.44 // column c, 1-based
const rowY = (k) => CY + 30 + k * 30 // row index 0..11 (12, 11, 0 … 9)

export function render(values = {}, { locale = 'en-US' } = {}) {
  const statement = values.statement ?? "PRINT *, 'HELLO, I AM JANE DOE'"
  const sequence = values.sequence ?? 'JD000010'

  // the 80 columns: 1–5 label, 6 continuation, 7–72 statement, 73–80 sequence
  const cols = Array(80).fill(' ')
  ;[...plainUpper(statement, locale)].slice(0, 66).forEach((ch, i) => { cols[6 + i] = ch })
  ;[...plainUpper(sequence, locale)].slice(0, 8).forEach((ch, i) => { cols[72 + i] = ch })

  let holes = ''
  cols.forEach((ch, i) => {
    for (const row of H[ch] ?? H['?']) {
      const k = ROWS.indexOf(row)
      holes += `M${r1(colX(i + 1) - 3.3)} ${r1(rowY(k) - 7.5)}h6.6v15h-6.6Z`
    }
  })

  // printed digit rows: 80 copies of each digit, 0.6em advance on the 10.44px pitch
  let digits = ''
  for (let d = 0; d <= 9; d++) {
    digits += `<text x="${r1(colX(1) - 2.4)}" y="${r1(rowY(d + 2) + 3)}">${String(d).repeat(80)}</text>`
  }
  // column numbers, printed under row 0 and row 9 as on a real card
  let numbers = ''
  for (let c = 1; c <= 80; c++) for (const k of [2, 11]) numbers += `<text x="${r1(colX(c))}" y="${r1(rowY(k) + 11.5)}">${c}</text>`
  const fields = [[1, 5, 'STATEMENT'], [6, 6, 'C'], [7, 72, 'FORTRAN STATEMENT'], [73, 80, 'IDENTIFICATION']]
  const rules = fields.slice(1).map(([a]) => `M${r1(colX(a) - 5.2)} ${CY + 20}V${CY + CH - 14}`).join('')
  const labels = fields.map(([a, b, l]) => `<text x="${r1((colX(a) + colX(b)) / 2)}" y="${CY + CH - 6}" text-anchor="middle">${l}</text>`).join('')
  const cardShape = `M${CX + 30} ${CY}H${CX + CW - 8}a8 8 0 0 1 8 8V${CY + CH - 8}a8 8 0 0 1-8 8H${CX + 8}a8 8 0 0 1-8-8V${CY + 30}Z`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Punch Card — an 80-column card punched in Hollerith code with a FORTRAN statement">
<title>Punch Card</title>
<desc>A manila 80-column card on a dark desk. The top edge prints a FORTRAN statement and the holes below it punch the same characters in Hollerith code; a light passing behind the card shines through the holes column by column. A typed job ticket beside it names the programmer.</desc>
<style>
.lamp{animation:pc-read 7s linear infinite}
@keyframes pc-read{from{transform:translateX(0)}to{transform:translateX(${CW + 40}px)}}
@media (prefers-reduced-motion: reduce){.lamp{animation:none;opacity:0}}
</style>
<defs>
<linearGradient id="pc-beam" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#ffe6a6" stop-opacity="0"/><stop offset="0.5" stop-color="#ffe6a6" stop-opacity="1"/><stop offset="1" stop-color="#ffe6a6" stop-opacity="0"/>
</linearGradient>
<mask id="pc-holes" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="420">
<path d="${cardShape}" fill="#fff"/>
<path d="${holes}" fill="#000"/>
</mask>
<filter id="pc-stock" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.36  0 0 0 0 0.2  0 0 0 0.12 0"/>
</filter>
<filter id="pc-lift" x="-3%" y="-3%" width="106%" height="108%">
<feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#000" flood-opacity="0.55"/>
</filter>
</defs>

<rect width="1200" height="420" fill="${DESK}"/>
<!-- the reader's lamp, seen only through the holes -->
<g class="lamp"><rect x="${CX - 40}" y="${CY}" width="44" height="${CH}" fill="url(#pc-beam)"/></g>

<g filter="url(#pc-lift)">
<g mask="url(#pc-holes)">
<path d="${cardShape}" fill="${CARD}"/>
<path d="${cardShape}" filter="url(#pc-stock)"/>
<g font-family="${mono}" font-size="8" letter-spacing="5.64" fill="${PRINT}" opacity="0.85">${digits}</g>
<g font-family="${mono}" font-size="4.4" text-anchor="middle" fill="${PRINT}" opacity="0.7">${numbers}</g>
<path d="${rules}" stroke="${PRINT}" stroke-width="0.8" opacity="0.6"/>
<g font-family="${mono}" font-size="6.5" letter-spacing="1.2" fill="${PRINT}" opacity="0.85">${labels}</g>
<g font-family="${mono}" font-size="11" letter-spacing="3.84" fill="${TYPE}">
<text x="${r1(colX(7) - 3.3)}" y="${CY + 15}" data-slot="statement" data-max="66" data-case="upper">${esc(statement.toLocaleUpperCase(locale))}</text>
<text x="${r1(colX(73) - 3.3)}" y="${CY + 15}" data-slot="sequence" data-max="8" data-case="upper">${esc(sequence.toLocaleUpperCase(locale))}</text>
</g>
</g>
</g>

<!-- job ticket -->
<g transform="rotate(3 1052 214)" filter="url(#pc-lift)">
<path d="M932 70h232v300h-232Z" fill="#f4f1e6"/>
<circle cx="1048" cy="92" r="7" fill="${DESK}"/>
<path d="M1048 92C1040 60 1060 40 1050 10" fill="none" stroke="#b9a98a" stroke-width="1.4"/>
<g font-family="${mono}" fill="${TYPE}">
<text x="948" y="132" font-size="11" letter-spacing="2" fill="#6d6759">JOB TICKET</text>
<line x1="948" y1="142" x2="1148" y2="142" stroke="#bdb6a3"/>
<text x="948" y="166" font-size="10" fill="#6d6759">PROGRAMMER</text>
<text x="948" y="186" font-size="15" font-weight="700" data-slot="name" data-max="17" data-case="upper">JANE DOE</text>
<text x="948" y="214" font-size="10" fill="#6d6759">DEPT.</text>
<text x="948" y="232" font-size="12" data-slot="role" data-max="22" data-case="upper">BACKEND SYSTEMS</text>
<text x="948" y="260" font-size="10" fill="#6d6759">REMARKS</text>
<text x="948" y="278" font-size="11" data-slot="remark_one" data-max="24">runs first time, mostly</text>
<text x="948" y="296" font-size="11" data-slot="remark_two" data-max="24">do not fold or spindle</text>
<text x="948" y="344" font-size="10" fill="#6d6759">CARDS: 1   PRIORITY: <tspan fill="#b0362c" font-weight="700">RUSH</tspan></text>
</g>
</g>
</svg>
`
}

if (globalThis.process?.argv?.[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const { writeFileSync } = await import('node:fs')
  const out = process.argv[2] ?? new URL('../assets/encoded/punch-card.svg', import.meta.url)
  const svg = render()
  writeFileSync(out, svg)
  console.log(String(out), svg.length)
}
