// Kilim — a flat-woven Anatolian rug whose design is seeded by the reader's
// name: the palette of natural dyes, the medallion motifs and the border all
// come from a hash of it, and the name itself is woven into the lower band,
// Turkish letters included. Every name weaves a different rug. Pure module;
// see meta.json `generator`.
//
//   node generators/kilim.mjs [out.svg]

import { hashString, rng } from './lib/field.mjs'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// natural dyes
const D = { red: '#9e2b25', madder: '#73201b', indigo: '#22375a', sky: '#5d7d9b', walnut: '#4a3426', weld: '#d3a033', ivory: '#ece2c9', black: '#231c18', green: '#46633f', apricot: '#c46a38' }
const SCHEMES = [
  { field: 'red', border: 'indigo', ring: ['ivory', 'indigo', 'weld', 'black'], small: 'ivory', mark: 'ivory', band: 'black', letters: 'weld' },
  { field: 'indigo', border: 'red', ring: ['ivory', 'red', 'weld', 'madder'], small: 'weld', mark: 'ivory', band: 'madder', letters: 'ivory' },
  { field: 'ivory', border: 'red', ring: ['red', 'indigo', 'green', 'weld'], small: 'indigo', mark: 'indigo', band: 'indigo', letters: 'weld' },
  { field: 'walnut', border: 'weld', ring: ['apricot', 'ivory', 'red', 'indigo'], small: 'weld', mark: 'madder', band: 'red', letters: 'ivory' },
  { field: 'madder', border: 'sky', ring: ['weld', 'ivory', 'indigo', 'green'], small: 'ivory', mark: 'ivory', band: 'indigo', letters: 'weld' },
]

// centre motifs, 9×9: göz (eye), yıldız (star), elibelinde (hands on hips), koçboynuzu (ram's horn)
const MOTIFS = {
  goz: ['....x....', '...xxx...', '..xx.xx..', '.xx...xx.', 'xx..o..xx', '.xx...xx.', '..xx.xx..', '...xxx...', '....x....'],
  yildiz: ['x...x...x', '.x..x..x.', '..x.x.x..', '...xxx...', 'xxxxoxxxx', '...xxx...', '..x.x.x..', '.x..x..x.', 'x...x...x'],
  elibelinde: ['...xxx...', '...xox...', 'x..xxx..x', 'xx.....xx', '.xxxxxxx.', 'xx.....xx', 'x..xxx..x', '...xox...', '...xxx...'],
  kocboynuzu: ['xx.....xx', 'x.x...x.x', '..x...x..', '...xxx...', '...xox...', '...xxx...', '..x...x..', 'x.x...x.x', 'xx.....xx'],
}
const MOTIF_NAMES = { goz: 'göz', yildiz: 'yıldız', elibelinde: 'elibelinde', kocboynuzu: 'koçboynuzu' }

// 5×7 capitals for the woven inscription; Turkish marks are added above/below
const FONT = {
  A: ['.xxx.', 'x...x', 'x...x', 'xxxxx', 'x...x', 'x...x', 'x...x'], B: ['xxxx.', 'x...x', 'x...x', 'xxxx.', 'x...x', 'x...x', 'xxxx.'],
  C: ['.xxx.', 'x...x', 'x....', 'x....', 'x....', 'x...x', '.xxx.'], D: ['xxxx.', 'x...x', 'x...x', 'x...x', 'x...x', 'x...x', 'xxxx.'],
  E: ['xxxxx', 'x....', 'x....', 'xxxx.', 'x....', 'x....', 'xxxxx'], F: ['xxxxx', 'x....', 'x....', 'xxxx.', 'x....', 'x....', 'x....'],
  G: ['.xxx.', 'x...x', 'x....', 'x.xxx', 'x...x', 'x...x', '.xxx.'], H: ['x...x', 'x...x', 'x...x', 'xxxxx', 'x...x', 'x...x', 'x...x'],
  I: ['xxxxx', '..x..', '..x..', '..x..', '..x..', '..x..', 'xxxxx'], J: ['..xxx', '...x.', '...x.', '...x.', '...x.', 'x..x.', '.xx..'],
  K: ['x...x', 'x..x.', 'x.x..', 'xx...', 'x.x..', 'x..x.', 'x...x'], L: ['x....', 'x....', 'x....', 'x....', 'x....', 'x....', 'xxxxx'],
  M: ['x...x', 'xx.xx', 'x.x.x', 'x.x.x', 'x...x', 'x...x', 'x...x'], N: ['x...x', 'xx..x', 'x.x.x', 'x..xx', 'x...x', 'x...x', 'x...x'],
  O: ['.xxx.', 'x...x', 'x...x', 'x...x', 'x...x', 'x...x', '.xxx.'], P: ['xxxx.', 'x...x', 'x...x', 'xxxx.', 'x....', 'x....', 'x....'],
  Q: ['.xxx.', 'x...x', 'x...x', 'x...x', 'x.x.x', 'x..x.', '.xx.x'], R: ['xxxx.', 'x...x', 'x...x', 'xxxx.', 'x.x..', 'x..x.', 'x...x'],
  S: ['.xxxx', 'x....', 'x....', '.xxx.', '....x', '....x', 'xxxx.'], T: ['xxxxx', '..x..', '..x..', '..x..', '..x..', '..x..', '..x..'],
  U: ['x...x', 'x...x', 'x...x', 'x...x', 'x...x', 'x...x', '.xxx.'], V: ['x...x', 'x...x', 'x...x', 'x...x', 'x...x', '.x.x.', '..x..'],
  W: ['x...x', 'x...x', 'x...x', 'x.x.x', 'x.x.x', 'xx.xx', 'x...x'], X: ['x...x', 'x...x', '.x.x.', '..x..', '.x.x.', 'x...x', 'x...x'],
  Y: ['x...x', 'x...x', '.x.x.', '..x..', '..x..', '..x..', '..x..'], Z: ['xxxxx', '....x', '...x.', '..x..', '.x...', 'x....', 'xxxxx'],
  0: ['.xxx.', 'x...x', 'x..xx', 'x.x.x', 'xx..x', 'x...x', '.xxx.'], 1: ['..x..', '.xx..', '..x..', '..x..', '..x..', '..x..', '.xxx.'],
  2: ['.xxx.', 'x...x', '....x', '...x.', '..x..', '.x...', 'xxxxx'], 3: ['xxxx.', '....x', '....x', '.xxx.', '....x', '....x', 'xxxx.'],
  4: ['...x.', '..xx.', '.x.x.', 'x..x.', 'xxxxx', '...x.', '...x.'], 5: ['xxxxx', 'x....', 'xxxx.', '....x', '....x', 'x...x', '.xxx.'],
  6: ['.xxx.', 'x....', 'x....', 'xxxx.', 'x...x', 'x...x', '.xxx.'], 7: ['xxxxx', '....x', '...x.', '..x..', '.x...', '.x...', '.x...'],
  8: ['.xxx.', 'x...x', 'x...x', '.xxx.', 'x...x', 'x...x', '.xxx.'], 9: ['.xxx.', 'x...x', 'x...x', '.xxxx', '....x', '....x', '.xxx.'],
  '-': ['.....', '.....', '.....', 'xxxxx', '.....', '.....', '.....'], '.': ['.....', '.....', '.....', '.....', '.....', '..x..', '..x..'],
}
// Turkish letters: base glyph + a mark row above (-1) or below (7)
const MARKS = { Ç: ['C', 7, [2]], Ş: ['S', 7, [2]], Ğ: ['G', -1, [1, 3]], Ö: ['O', -1, [1, 3]], Ü: ['U', -1, [1, 3]], İ: ['I', -1, [2]] }

const CELL = 6, COLS = 160, ROWS = 63, X0 = 30, Y0 = 21

export function render(values = {}, { locale = 'en-US' } = {}) {
  const name = values.name ?? 'Jane Doe'
  const seed = hashString(name.trim().toLocaleLowerCase(locale))
  const rnd = rng(seed)
  const scheme = SCHEMES[seed % SCHEMES.length]
  const motifKeys = Object.keys(MOTIFS)
  const centre = [0, 1, 2].map((i) => motifKeys[(seed >>> (3 + i * 4)) % motifKeys.length])
  const borderKind = (seed >>> 17) % 3 // 0 su yolu, 1 kurt izi, 2 hooks

  const G = Array.from({ length: ROWS }, () => Array(COLS).fill(scheme.field))
  const set = (r, c, color) => { if (r >= 0 && r < ROWS && c >= 0 && c < COLS) G[r][c] = color }

  // borders: top band rows 0–6, side bands cols 0–6 and 153–159
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (r < 7 || c < 7 || c >= COLS - 7) G[r][c] = scheme.border
  }
  const borderMark = (r, c, i) => {
    const m = i % 8
    if (borderKind === 0) return Math.abs(m - 4) === (r % 7) - 1 // running water zigzag
    if (borderKind === 1) return (r % 7 === 3 && m !== 0) || (m === 4 && r % 7 > 0 && r % 7 < 6) // wolf track
    return (r % 7 === 2 && m < 5) || (r % 7 === 4 && m > 2) || (m === 2 && r % 7 === 3) // hooks
  }
  for (let c = 0; c < COLS; c++) for (let r = 0; r < 7; r++) if (borderMark(r, c, c)) set(r, c, scheme.mark)
  for (let r = 7; r < ROWS - 11; r++) for (let k = 0; k < 7; k++) {
    if (borderMark(k, r, r)) { set(r, k, scheme.mark); set(r, COLS - 1 - k, scheme.mark) }
  }
  // guard lines
  for (let c = 7; c < COLS - 7; c++) { set(7, c, scheme.ring[3]); set(ROWS - 12, c, scheme.ring[3]) }
  for (let r = 7; r < ROWS - 11; r++) { set(r, 7, scheme.ring[3]); set(r, COLS - 8, scheme.ring[3]) }

  // field: three medallions of concentric stepped diamonds, hooked on the outside
  const FR0 = 8, FR1 = ROWS - 13
  const midR = Math.round((FR0 + FR1) / 2)
  const centres = [36, 80, 124]
  centres.forEach((cc, i) => {
    const A = 21, B = 19
    for (let r = FR0; r <= FR1; r++) for (let c = cc - A - 3; c <= cc + A + 3; c++) {
      const d = Math.abs(c - cc) / A + Math.abs(r - midR) / B
      if (d <= 1) {
        const ring = d > 0.82 ? 0 : d > 0.66 ? 1 : d > 0.5 ? 2 : d > 0.36 ? 0 : 3
        set(r, c, scheme.ring[ring])
      }
    }
    // hooks (koçboynuzu tips) on the outer edge, every few steps
    for (let t = -B + 3; t <= B - 3; t += 5) {
      const w = Math.round(A * (1 - Math.abs(t) / B))
      for (const side of [-1, 1]) {
        const c0 = cc + side * (w + 1)
        set(midR + t, c0, scheme.ring[0]); set(midR + t, c0 + side, scheme.ring[0]); set(midR + t - 1, c0 + side, scheme.ring[0])
      }
    }
    const motif = MOTIFS[centre[i]]
    motif.forEach((row, j) => [...row].forEach((ch, k) => {
      if (ch === 'x') set(midR - 4 + j, cc - 4 + k, scheme.ring[0])
      if (ch === 'o') set(midR - 4 + j, cc - 4 + k, scheme.ring[2])
    }))
  })
  // small eyes between the medallions and at the ends, seeded positions
  for (const cc of [14, 58, 102, 146]) {
    for (const rr of [FR0 + 6, midR, FR1 - 6]) {
      if (rnd() < 0.25 && rr !== midR) continue
      for (const [dr, dc] of [[-2, 0], [-1, -1], [-1, 1], [0, -2], [0, 2], [1, -1], [1, 1], [2, 0]]) set(rr + dr, cc + dc, scheme.small)
      set(rr, cc, scheme.ring[2])
    }
  }

  // inscription band: rows 52–62
  const BAND0 = ROWS - 11
  for (let r = BAND0; r < ROWS; r++) for (let c = 0; c < COLS; c++) G[r][c] = scheme.band
  const glyphs = [...name.toLocaleUpperCase(locale)].map((ch) => {
    if (MARKS[ch]) return { base: FONT[MARKS[ch][0]], mark: MARKS[ch] }
    const base = ch.normalize('NFD').replace(/[̀-ͯ]/g, '')
    return { base: FONT[base] ?? (ch === ' ' ? null : FONT['.']), mark: null, space: ch === ' ' }
  }).slice(0, 26)
  const width = glyphs.length * 6 - 1
  let gc = Math.round((COLS - width) / 2)
  const gr = BAND0 + 2
  for (const g of glyphs) {
    if (g.base) g.base.forEach((row, j) => [...row].forEach((ch, k) => { if (ch === 'x') set(gr + j, gc + k, scheme.letters) }))
    if (g.mark) for (const k of g.mark[2]) set(gr + g.mark[1], gc + k, scheme.letters)
    gc += 6
  }
  for (let c = 0; c < COLS; c++) { set(BAND0, c, scheme.ring[3]); if (c % 4 < 2) set(ROWS - 1, c, scheme.small) }

  // run-length paths, one per colour
  const paths = {}
  for (let r = 0; r < ROWS; r++) {
    let c = 0
    while (c < COLS) {
      const color = G[r][c]
      let e = c
      while (e < COLS && G[r][e] === color) e++
      paths[color] = (paths[color] ?? '') + `M${X0 + c * CELL} ${Y0 + r * CELL}h${(e - c) * CELL}v${CELL}h-${(e - c) * CELL}Z`
      c = e
    }
  }
  const body = Object.entries(paths).map(([color, d]) => `<path d="${d}" fill="${D[color]}"/>`).join('\n')

  // abrash: hand-dyed wool from different batches shifts tone in bands
  let abrash = ''
  for (let r = 0; r < ROWS; r += 1 + Math.floor(rnd() * 6)) {
    const h = 1 + Math.floor(rnd() * 4)
    abrash += `<rect x="${X0}" y="${Y0 + r * CELL}" width="${COLS * CELL}" height="${h * CELL}" fill="${rnd() < 0.5 ? '#000' : '#fff'}" opacity="${(0.03 + rnd() * 0.05).toFixed(3)}"/>`
  }

  // fringe: warp ends tied in bunches at both ends
  let fringe = ''
  for (let r = 0; r < ROWS; r += 3) {
    const y = Y0 + r * CELL + 9
    for (const [xa, xb, dir] of [[X0, X0 - 22, -1], [X0 + COLS * CELL, X0 + COLS * CELL + 22, 1]]) {
      fringe += `M${xa} ${y - 6}L${xa + dir * 8} ${y}M${xa} ${y}h${dir * 8}M${xa} ${y + 6}L${xa + dir * 8} ${y}M${xa + dir * 8} ${y}Q${xa + dir * 15} ${y + (r % 2 ? 2 : -2)} ${xb} ${y + (r % 2 ? 3 : -3)}`
    }
  }

  const serif = `Georgia, 'Times New Roman', serif`
  const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`
  const LX = 1032

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Kilim — a flat-woven rug whose design is seeded by the weaver's name">
<title>Kilim</title>
<desc>A slit-tapestry kilim in natural dyes: a patterned border, three hooked medallions of stepped diamonds with ${[...new Set(centre.map((k) => MOTIF_NAMES[k]))].join(', ')} at their centres, small eye motifs between them, and the name woven into the lower band. The fringe is tied at both ends, and a museum label beside the rug gives the weaver and the year.</desc>
<defs>
<pattern id="kl-weft" width="${CELL}" height="3" patternUnits="userSpaceOnUse"><rect width="${CELL}" height="1" fill="#000" opacity="0.16"/><rect y="1.5" width="${CELL}" height="0.6" fill="#fff" opacity="0.06"/></pattern>
<filter id="kl-wool" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="2" seed="${seed % 997}"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0.22 0"/>
</filter>
<filter id="kl-lie" x="-2%" y="-4%" width="104%" height="110%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity="0.45"/></filter>
</defs>
<rect width="1200" height="420" fill="#2a2420"/>
<path d="${fringe}" fill="none" stroke="#e6dabd" stroke-width="1.3" stroke-linecap="round"/>
<g filter="url(#kl-lie)">
${body}
</g>
${abrash}
<rect x="${X0}" y="${Y0}" width="${COLS * CELL}" height="${ROWS * CELL}" fill="url(#kl-weft)"/>
<rect x="${X0}" y="${Y0}" width="${COLS * CELL}" height="${ROWS * CELL}" filter="url(#kl-wool)"/>

<!-- museum label -->
<rect x="${LX}" y="96" width="150" height="236" fill="#f3eee3"/>
<g font-family="${serif}" fill="#2a2420">
<text x="${LX + 14}" y="126" font-size="16" font-style="italic">Kilim</text>
<text x="${LX + 14}" y="146" font-family="${sans}" font-size="8.5" letter-spacing="0.9" fill="#7a6f60">WOOL, SLIT TAPESTRY</text>
<line x1="${LX + 14}" y1="160" x2="${LX + 136}" y2="160" stroke="#cbbfa8"/>
<text x="${LX + 14}" y="180" font-family="${sans}" font-size="8.5" letter-spacing="1.4" fill="#7a6f60">WOVEN FOR</text>
<text x="${LX + 14}" y="200" font-size="15" data-slot="name" data-max="16">${esc(name)}</text>
<text x="${LX + 14}" y="226" font-family="${sans}" font-size="8.5" letter-spacing="1.4" fill="#7a6f60">PLACE, DATE</text>
<text x="${LX + 14}" y="244" font-size="12" data-slot="place" data-max="16">Istanbul, 2026</text>
${[...new Set(centre.map((k) => MOTIF_NAMES[k]))].map((m, i) => `<text x="${LX + 14}" y="${266 + i * 13}" font-size="10.5" font-style="italic" fill="#5a5044">${m}</text>`).join('')}
<text x="${LX + 14}" y="312" font-size="9.5" font-style="italic" fill="#7a6f60" data-slot="note" data-max="22">pattern seeded by name</text>
</g>
</svg>
`
}

if (globalThis.process?.argv?.[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const { writeFileSync } = await import('node:fs')
  const out = process.argv[2] ?? new URL('../assets/encoded/kilim.svg', import.meta.url)
  const svg = render()
  writeFileSync(out, svg)
  console.log(String(out), svg.length)
}
