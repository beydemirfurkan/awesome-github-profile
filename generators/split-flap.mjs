// Split-Flap — a departures board. Every character sits on its own flap: the
// text is a monospace face whose advance (0.6em in Courier New and its
// metric clones) plus letter-spacing lands exactly on the 24px tile pitch,
// so a slot of N characters fills N tiles whatever the value is.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/ephemera/split-flap.svg', import.meta.url)

const HOUSING = '#101010', TILE = '#262624', TILE_HI = '#323230', TEXT = '#f1efe6', YELLOW = '#f6c21a', DIM = '#7d7b73', GREEN = '#3ccf6e'
const mono = `'Courier New', 'Liberation Mono', 'Nimbus Mono PS', Courier, monospace`
const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`

const PITCH = 24, FS = 30 // 0.6em × 30 = 18px advance, + 6px letter-spacing = 24
const COLS = [
  { key: 'time', x: 44, n: 4, head: 'TIME' },
  { key: 'dest', x: 164, n: 18, head: 'DESTINATION' },
  { key: 'plat', x: 620, n: 3, head: 'PLAT' },
  { key: 'remark', x: 716, n: 14, head: 'REMARKS' },
]
const ROWS = [
  ['2014', 'UNIVERSITY', 'A1', 'DEPARTED'],
  ['2017', 'FIRST STARTUP', 'B3', 'DEPARTED'],
  ['2019', 'ACME PAYMENTS', 'B7', 'DEPARTED'],
  ['2022', 'STAFF ENG, ACME', 'C2', 'NOW BOARDING'],
  ['2026', 'YOUR TEAM?', '--', 'GATE OPEN'],
]
const WORD = ['one', 'two', 'three', 'four', 'five']
const Y0 = 128, ROW_H = 50, TILE_H = 40

let tiles = '', texts = '', flaps = '', gaps = ''
ROWS.forEach((row, r) => {
  const ty = Y0 + r * ROW_H
  let cells = ''
  COLS.forEach((c, k) => {
    for (let i = 0; i < c.n; i++) {
      const x = c.x + i * PITCH - 3
      tiles += `<rect x="${x}" y="${ty}" width="22" height="${TILE_H}" rx="2.5"/>`
      cells += `<rect x="${x}" y="${ty}" width="22" height="${TILE_H / 2}" rx="2.5"/>`
      gaps += `<rect x="${x}" y="${ty + TILE_H / 2 - 0.7}" width="22" height="1.4"/>`
    }
    const fill = k === 3 && r === 3 ? YELLOW : k === 3 && r < 3 ? DIM : TEXT
    const blink = k === 3 && r === 3 ? ' class="blink"' : ''
    texts += `<text x="${c.x}" y="${ty + 30}"${blink} fill="${fill}" data-slot="row_${WORD[r]}_${c.key}" data-max="${c.n}" data-case="upper">${row[k]}</text>`
  })
  flaps += `<g class="flap f${r}" fill="url(#sf-flap)">${cells}</g>`
})


const lamps = ROWS.map((_, r) => {
  const cy = Y0 + r * ROW_H + TILE_H / 2
  const on = r >= 3
  return `<circle cx="1110" cy="${cy}" r="7" fill="${on ? GREEN : '#2a2a28'}"${r === 3 ? ' class="blink"' : ''}/>${on ? `<circle cx="1110" cy="${cy}" r="13" fill="${GREEN}" opacity="0.18"/>` : ''}`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Split-Flap — a departures board listing a career, one flap per character">
<title>Split-Flap</title>
<desc>A black departures board. The station name is in yellow at the top with a clock; five rows of white characters on individual flaps give a year, a destination, a platform and a remark. Four rows have departed; the current one is boarding and blinks, and every row flutters as its flaps turn over.</desc>
<style>
.flap{opacity:0;animation:sf-flip 14s infinite}
${ROWS.map((_, r) => `.f${r}{transform-origin:0 ${Y0 + r * ROW_H + TILE_H / 2}px;animation-delay:${(r * 0.18).toFixed(2)}s}`).join('\n')}
@keyframes sf-flip{0%{transform:scaleY(1);opacity:0}0.2%{opacity:1}1%{transform:scaleY(-0.2)}2%{transform:scaleY(1)}3%{transform:scaleY(-0.2)}4%{transform:scaleY(-1);opacity:1}4.5%,100%{opacity:0;transform:scaleY(-1)}}
.blink{animation:sf-blink 1.6s steps(1) infinite}
@keyframes sf-blink{50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.flap{animation:none;opacity:0}.blink{animation:none}}
</style>
<defs>
<linearGradient id="sf-tile" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${TILE_HI}"/><stop offset="0.5" stop-color="${TILE}"/><stop offset="0.5" stop-color="#1c1c1b"/><stop offset="1" stop-color="${TILE}"/>
</linearGradient>
<linearGradient id="sf-flap" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#2c2c2a"/><stop offset="1" stop-color="#1a1a19"/>
</linearGradient>
<filter id="sf-tileshadow" x="-2%" y="-10%" width="104%" height="130%">
<feDropShadow dx="0" dy="1.5" stdDeviation="1" flood-color="#000" flood-opacity="0.7"/>
</filter>
<filter id="sf-grain" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2"/>
<feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.04 0"/>
</filter>
</defs>

<rect width="1200" height="420" rx="10" fill="${HOUSING}"/>
<rect width="1200" height="420" rx="10" filter="url(#sf-grain)"/>

<!-- header -->
<rect x="24" y="22" width="1152" height="56" rx="4" fill="#181817"/>
<text x="44" y="61" font-family="${sans}" font-size="26" font-weight="700" letter-spacing="1.5" fill="${YELLOW}" data-slot="station" data-max="22" data-case="upper">JANE DOE CENTRAL</text>
<text x="760" y="48" font-family="${sans}" font-size="11" letter-spacing="2.4" fill="${DIM}">DEPARTURES · KALKIŞ · ABFAHRT</text>
<text x="760" y="66" font-family="${sans}" font-size="11" letter-spacing="1" fill="${DIM}" data-slot="tagline" data-max="40">all services calling at open source</text>
<rect x="1060" y="32" width="100" height="36" rx="3" fill="#0a0a0a"/>
<text x="1110" y="58" text-anchor="middle" font-family="${mono}" font-size="22" font-weight="700" fill="${YELLOW}">09:41</text>

<!-- column heads -->
<g font-family="${sans}" font-size="10" font-weight="700" letter-spacing="2.4" fill="${DIM}">
${COLS.map((c) => `<text x="${c.x - 3}" y="114">${c.head}</text>`).join('')}
</g>

<!-- tiles, split line, characters -->
<g fill="url(#sf-tile)" filter="url(#sf-tileshadow)">${tiles}</g>
<g font-family="${mono}" font-size="${FS}" font-weight="700" letter-spacing="6">${texts}</g>
<g fill="#0b0b0b">${gaps}</g>
${flaps}
${lamps}

<text x="44" y="400" font-family="${sans}" font-size="10" letter-spacing="2.4" fill="#4d4b46">PLEASE MIND THE GAP BETWEEN THE ROADMAP AND THE RELEASE</text>
</svg>
`
writeFileSync(OUT, svg)
console.log(String(OUT), svg.length)
