// Signal Flags — the reader's name hoisted in the International Code of
// Signals: one flag per letter, read top to bottom, one hoist per word,
// hanging from a yard over the sea. Numerals use the numeral pennants.
// Pure module; see meta.json `generator`.
//
//   node generators/signal-flags.mjs [out.svg]

import { plainUpper } from './lib/field.mjs'

const r1 = (n) => Math.round(n * 10) / 10
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const RED = '#c8102e', BLUE = '#0b3d91', YEL = '#f2c200', WHITE = '#f7f5ef', BLACK = '#1a1a1a'
const W = 56, Hh = 40
const rect = (x, y, w, h, c) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${c}"/>`
const poly = (pts, c) => `<path d="M${pts.map((p) => p.map(r1).join(' ')).join('L')}Z" fill="${c}"/>`

const LETTERS = {
  A: ['ALFA', 'swallow', () => rect(0, 0, W / 2, Hh, WHITE) + rect(W / 2, 0, W / 2, Hh, BLUE)],
  B: ['BRAVO', 'swallow', () => rect(0, 0, W, Hh, RED)],
  C: ['CHARLIE', 'rect', () => [BLUE, WHITE, RED, WHITE, BLUE].map((c, i) => rect(0, i * 8, W, 8, c)).join('')],
  D: ['DELTA', 'rect', () => rect(0, 0, W, 10, YEL) + rect(0, 10, W, 20, BLUE) + rect(0, 30, W, 10, YEL)],
  E: ['ECHO', 'rect', () => rect(0, 0, W, 20, BLUE) + rect(0, 20, W, 20, RED)],
  F: ['FOXTROT', 'rect', () => rect(0, 0, W, Hh, WHITE) + poly([[W / 2, 0], [W, Hh / 2], [W / 2, Hh], [0, Hh / 2]], RED)],
  G: ['GOLF', 'rect', () => [0, 1, 2, 3, 4, 5].map((i) => rect((i * W) / 6, 0, W / 6, Hh, i % 2 ? BLUE : YEL)).join('')],
  H: ['HOTEL', 'rect', () => rect(0, 0, W / 2, Hh, WHITE) + rect(W / 2, 0, W / 2, Hh, RED)],
  I: ['INDIA', 'rect', () => rect(0, 0, W, Hh, YEL) + `<circle cx="${W / 2}" cy="${Hh / 2}" r="10" fill="${BLACK}"/>`],
  J: ['JULIETT', 'rect', () => rect(0, 0, W, Hh / 3, BLUE) + rect(0, Hh / 3, W, Hh / 3, WHITE) + rect(0, (2 * Hh) / 3, W, Hh / 3, BLUE)],
  K: ['KILO', 'rect', () => rect(0, 0, W / 2, Hh, YEL) + rect(W / 2, 0, W / 2, Hh, BLUE)],
  L: ['LIMA', 'rect', () => rect(0, 0, W / 2, Hh / 2, YEL) + rect(W / 2, 0, W / 2, Hh / 2, BLACK) + rect(0, Hh / 2, W / 2, Hh / 2, BLACK) + rect(W / 2, Hh / 2, W / 2, Hh / 2, YEL)],
  M: ['MIKE', 'rect', () => rect(0, 0, W, Hh, BLUE) + `<path d="M0 0L${W} ${Hh}M${W} 0L0 ${Hh}" stroke="${WHITE}" stroke-width="8"/>`],
  N: ['NOVEMBER', 'rect', () => { let s = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += rect((i * W) / 4, (j * Hh) / 4, W / 4, Hh / 4, (i + j) % 2 ? WHITE : BLUE); return s }],
  O: ['OSCAR', 'rect', () => poly([[0, 0], [0, Hh], [W, Hh]], YEL) + poly([[0, 0], [W, 0], [W, Hh]], RED)],
  P: ['PAPA', 'rect', () => rect(0, 0, W, Hh, BLUE) + rect(W / 3, Hh / 3, W / 3, Hh / 3, WHITE)],
  Q: ['QUEBEC', 'rect', () => rect(0, 0, W, Hh, YEL)],
  R: ['ROMEO', 'rect', () => rect(0, 0, W, Hh, RED) + rect(W / 2 - 4, 0, 8, Hh, YEL) + rect(0, Hh / 2 - 4, W, 8, YEL)],
  S: ['SIERRA', 'rect', () => rect(0, 0, W, Hh, WHITE) + rect(W / 3, Hh / 3, W / 3, Hh / 3, BLUE)],
  T: ['TANGO', 'rect', () => rect(0, 0, W / 3, Hh, RED) + rect(W / 3, 0, W / 3, Hh, WHITE) + rect((2 * W) / 3, 0, W / 3, Hh, BLUE)],
  U: ['UNIFORM', 'rect', () => rect(0, 0, W / 2, Hh / 2, RED) + rect(W / 2, 0, W / 2, Hh / 2, WHITE) + rect(0, Hh / 2, W / 2, Hh / 2, WHITE) + rect(W / 2, Hh / 2, W / 2, Hh / 2, RED)],
  V: ['VICTOR', 'rect', () => rect(0, 0, W, Hh, WHITE) + `<path d="M0 0L${W} ${Hh}M${W} 0L0 ${Hh}" stroke="${RED}" stroke-width="8"/>`],
  W: ['WHISKEY', 'rect', () => rect(0, 0, W, Hh, BLUE) + rect(8, 8, W - 16, Hh - 16, WHITE) + rect(16, 16, W - 32, Hh - 32, RED)],
  X: ['XRAY', 'rect', () => rect(0, 0, W, Hh, WHITE) + rect(W / 2 - 4, 0, 8, Hh, BLUE) + rect(0, Hh / 2 - 4, W, 8, BLUE)],
  Y: ['YANKEE', 'rect', () => rect(0, 0, W, Hh, YEL) + [-40, -26, -12, 2, 16, 30, 44].map((x) => poly([[x, Hh], [x + 7, Hh], [x + 7 + Hh, 0], [x + Hh, 0]], RED)).join('')],
  Z: ['ZULU', 'rect', () => poly([[0, 0], [W, 0], [W / 2, Hh / 2]], YEL) + poly([[W, 0], [W, Hh], [W / 2, Hh / 2]], BLUE) + poly([[0, Hh], [W, Hh], [W / 2, Hh / 2]], RED) + poly([[0, 0], [0, Hh], [W / 2, Hh / 2]], BLACK)],
}
const NUMERALS = {
  1: ['UNAONE', () => rect(0, 0, W, Hh, WHITE) + `<circle cx="16" cy="${Hh / 2}" r="7" fill="${RED}"/>`],
  2: ['BISSOTWO', () => rect(0, 0, W, Hh, BLUE) + `<circle cx="16" cy="${Hh / 2}" r="7" fill="${WHITE}"/>`],
  3: ['TERRATHREE', () => rect(0, 0, W / 3, Hh, RED) + rect(W / 3, 0, W / 3, Hh, WHITE) + rect((2 * W) / 3, 0, W / 3, Hh, BLUE)],
  4: ['KARTEFOUR', () => rect(0, 0, W, Hh, RED) + rect(12, 0, 7, Hh, WHITE) + rect(0, Hh / 2 - 3.5, W, 7, WHITE)],
  5: ['PANTAFIVE', () => rect(0, 0, W / 2, Hh, YEL) + rect(W / 2, 0, W / 2, Hh, BLUE)],
  6: ['SOXISIX', () => rect(0, 0, W, Hh / 2, BLACK) + rect(0, Hh / 2, W, Hh / 2, WHITE)],
  7: ['SETTESEVEN', () => rect(0, 0, W, Hh / 2, YEL) + rect(0, Hh / 2, W, Hh / 2, RED)],
  8: ['OKTOEIGHT', () => rect(0, 0, W, Hh, WHITE) + rect(12, 0, 7, Hh, RED) + rect(0, Hh / 2 - 3.5, W, 7, RED)],
  9: ['NOVENINE', () => rect(0, 0, W / 2, Hh / 2, WHITE) + rect(W / 2, 0, W / 2, Hh / 2, BLACK) + rect(0, Hh / 2, W / 2, Hh / 2, RED) + rect(W / 2, Hh / 2, W / 2, Hh / 2, YEL)],
  0: ['NADAZERO', () => rect(0, 0, W / 3, Hh, YEL) + rect(W / 3, 0, W / 3, Hh, RED) + rect((2 * W) / 3, 0, W / 3, Hh, YEL)],
}

const PER_HOIST = 5, HOISTS = 7, Y0 = 70, DY = 60
const serif = `Georgia, 'Times New Roman', serif`
const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`

/** Words → hoists of at most five signals; a long word carries on in the next hoist. */
export function hoistsOf(name, locale = 'en-US') {
  const hoists = []
  for (const word of plainUpper(name, locale).split(/\s+/)) {
    const signals = [...word].filter((c) => LETTERS[c] || NUMERALS[c])
    for (let i = 0; i < signals.length; i += PER_HOIST) hoists.push(signals.slice(i, i + PER_HOIST))
  }
  return hoists.filter((h) => h.length).slice(0, HOISTS)
}

export function render(values = {}, { locale = 'en-US' } = {}) {
  const name = values.name ?? 'Jane Doe'
  const hoists = hoistsOf(name, locale)

  // fewer, shorter hoists fly bigger flags, spread along the yard
  const tallest = Math.max(1, ...hoists.map((h) => h.length))
  const k = Math.max(1, hoists.length)
  const s = Math.min(1.35, 262 / (tallest * DY))
  const dx = Math.min(200, 690 / k)
  const xStart = 440 + (700 - (k - 1) * dx - W * s) / 2
  let ropes = '', flags = '', words = '', css = ''
  let n = 0
  hoists.forEach((h, j) => {
    const x = r1(xStart + j * dx)
    ropes += `M${x} 46V${r1(Y0 + ((h.length - 1) * DY + Hh + 12) * s)}`
    h.forEach((ch, i) => {
      const y = r1(Y0 + i * DY * s)
      const num = NUMERALS[ch]
      const [word, shape, draw] = num ? [num[0], 'pennant', num[1]] : LETTERS[ch]
      flags += `<g transform="translate(${x} ${y}) scale(${r1(s * 100) / 100})"><g class="fl f${n}"><g clip-path="url(#sf-${shape})">${draw()}</g><path d="${{ rect: `M0 0H${W}V${Hh}H0Z`, swallow: `M0 0H${W}L${W - 14} ${Hh / 2}L${W} ${Hh}H0Z`, pennant: `M0 0L${W} ${Hh / 2 - 3}V${Hh / 2 + 3}L0 ${Hh}Z` }[shape]}" fill="none" stroke="#00000033" stroke-width="0.8"/></g></g>`
      words += `<text x="${r1(x + (W * s) / 2)}" y="${r1(y + (Hh + 11) * s)}">${word}</text>`
      css += `.f${n}{animation-delay:-${r1((n * 0.37) % 2.6)}s}`
      n++
    })
  })
  const reading = plainUpper(name, locale).split(/\s+/).map((w) => [...w].filter((c) => LETTERS[c] || NUMERALS[c]).join(' · ')).filter(Boolean).join('   ')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Signal Flags — a name hoisted in the International Code of Signals">
<title>Signal Flags</title>
<desc>A ship's yard over a grey-blue sea with the name hoisted in maritime signal flags, one flag per letter read top to bottom and one hoist per word, each flag captioned with its phonetic name. A signal book page on the left gives the name, the decoded reading and the vessel.</desc>
<style>
.fl{transform-origin:0 ${Hh / 2}px;animation:sf-wave 2.6s ease-in-out infinite alternate}
@keyframes sf-wave{from{transform:skewY(-5deg) scaleX(0.94)}to{transform:skewY(4deg) scaleX(1)}}
${css}
@media (prefers-reduced-motion: reduce){.fl{animation:none}}
</style>
<defs>
<clipPath id="sf-rect"><rect width="${W}" height="${Hh}"/></clipPath>
<clipPath id="sf-swallow"><path d="M0 0H${W}L${W - 14} ${Hh / 2}L${W} ${Hh}H0Z"/></clipPath>
<clipPath id="sf-pennant"><path d="M0 0L${W} ${Hh / 2 - 3}V${Hh / 2 + 3}L0 ${Hh}Z"/></clipPath>
<linearGradient id="sf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9dbe6"/><stop offset="1" stop-color="#eef1ee"/></linearGradient>
<linearGradient id="sf-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d7f96"/><stop offset="1" stop-color="#2f4a5e"/></linearGradient>
<linearGradient id="sf-spar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a3c"/><stop offset="1" stop-color="#5b3a1f"/></linearGradient>
</defs>

<rect width="1200" height="420" fill="url(#sf-sky)"/>
<rect y="336" width="1200" height="84" fill="url(#sf-sea)"/>
<path d="M0 350q30-5 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0M0 372q40-6 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0" fill="none" stroke="#dfe9ef" stroke-width="1" opacity="0.35"/>

<!-- mast, yard and rigging -->
<path d="M1171 0L420 42M1171 0L760 42M1171 120L1180 420M1171 60L960 336M1171 60L1060 336" stroke="#5b4630" stroke-width="1" opacity="0.45"/>
<rect x="1164" y="0" width="14" height="420" fill="url(#sf-spar)"/>
<rect x="420" y="38" width="760" height="9" rx="4.5" fill="url(#sf-spar)"/>
<path d="${ropes}" stroke="#4a3a2a" stroke-width="1.2"/>
${flags}
<g font-family="${sans}" font-size="7.5" font-weight="700" letter-spacing="1.4" text-anchor="middle" fill="#3d4a55">${words}</g>

<!-- signal book page -->
<g transform="rotate(-1.5 210 210)">
<rect x="36" y="40" width="350" height="320" fill="#f6f1e3" stroke="#cfc4a6"/>
<text x="62" y="78" font-family="${sans}" font-size="9.5" font-weight="700" letter-spacing="2.6" fill="#8a7d5e">INTERNATIONAL CODE OF SIGNALS</text>
<line x1="62" y1="92" x2="360" y2="92" stroke="#cfc4a6"/>
<text x="62" y="140" font-family="${serif}" font-size="34" fill="#1d2a36" data-slot="name" data-max="16">${esc(name)}</text>
<text x="62" y="170" font-family="${sans}" font-size="11" letter-spacing="1.5" fill="${BLUE}">${esc(reading)}</text>
<text x="62" y="216" font-family="${serif}" font-size="14" font-style="italic" fill="#3d4a55" data-slot="tagline" data-max="34">signalling from the backend</text>
<text x="62" y="300" font-family="${sans}" font-size="9.5" letter-spacing="1.6" fill="#8a7d5e">VESSEL</text>
<text x="62" y="320" font-family="${serif}" font-size="15" fill="#1d2a36" data-slot="vessel" data-max="22">MV Pull Request</text>
<text x="62" y="342" font-family="${serif}" font-size="11" font-style="italic" fill="#8a7d5e">read each hoist top to bottom, hoists left to right</text>
</g>
</svg>
`
}

if (globalThis.process?.argv?.[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const { writeFileSync } = await import('node:fs')
  const out = process.argv[2] ?? new URL('../assets/encoded/signal-flags.svg', import.meta.url)
  const svg = render()
  writeFileSync(out, svg)
  console.log(String(out), svg.length)
}
