// Weather Chart — a synoptic chart. Isobars are traced from a pressure field
// (two highs, one low, a little noise); the coastline is a thresholded
// turbulence filter, so it costs a few hundred bytes; fronts carry their
// symbols at fixed arc-length intervals; wind barbs follow the isobars.
import { writeFileSync } from 'node:fs'
import { rng, valueNoise, gauss, sample, contour, pathOf, along, cubic, r1 } from './lib/field.mjs'

const OUT = process.argv[2] ?? new URL('../assets/ephemera/weather-chart.svg', import.meta.url)

const SEA = '#dde8ee', ISO = '#4a5866', INK = '#1c2530', DIM = '#6b7884', COLD = '#2459c7', WARM = '#d33a2c', PANEL = '#fbfbf8'
const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`
const mono = `ui-monospace, Menlo, Consolas, monospace`

const rnd = rng(1013)
const fbm = valueNoise(rnd)
const P = (x, y) => 1013 + gauss(x, y, 230, 110, 300, 220, 24) + gauss(x, y, 640, 250, 190, 160, -27) + gauss(x, y, 1020, 360, 260, 200, 14) + 5 * (fbm(x / 160, y / 160) - 0.5)
const F = sample(P, 1200, 420, 8)

let iso = '', labels = ''
for (let level = 984; level <= 1040; level += 4) {
  const lines = contour(F, level).filter((l) => l.length > 6)
  iso += lines.map((l) => pathOf(l, 3)).join('')
  const longest = lines.sort((a, b) => b.length - a.length)[0]
  if (longest && longest.length > 40) {
    const i = Math.floor(longest.length * (level % 8 ? 0.3 : 0.62))
    const [x, y] = longest[i]
    if (x < 860) labels += `<text x="${r1(x)}" y="${r1(y + 3.5)}" text-anchor="middle">${level}</text>`
  }
}

// fronts
const Lx = 640, Ly = 250
const coldLine = cubic([Lx, Ly], [618, 318], [560, 372], [452, 430])
const warmLine = cubic([Lx, Ly], [690, 232], [790, 246], [852, 306])
const coldPath = pathOf(coldLine, 2), warmPath = pathOf(warmLine, 2)
// cold: triangles on the south-east (advancing) side; warm: semicircles to the north-east
let tri = ''
for (const p of along(coldLine, 30, 16)) {
  const nx = p.ty, ny = -p.tx // right-hand normal of a line running south-west is south-east… flip to face the advance
  const sx = -nx, sy = -ny
  const a = [p.x - p.tx * 7, p.y - p.ty * 7], b = [p.x + p.tx * 7, p.y + p.ty * 7], c = [p.x + sx * 11, p.y + sy * 11]
  tri += `M${r1(a[0])} ${r1(a[1])}L${r1(c[0])} ${r1(c[1])}L${r1(b[0])} ${r1(b[1])}Z`
}
let semi = ''
for (const p of along(warmLine, 30, 16)) {
  const nx = p.ty, ny = -p.tx
  const a = [p.x - p.tx * 7, p.y - p.ty * 7], b = [p.x + p.tx * 7, p.y + p.ty * 7]
  const sweep = 1
  semi += `M${r1(a[0])} ${r1(a[1])}A7 7 0 0 ${sweep} ${r1(b[0])} ${r1(b[1])}Z`
  void nx; void ny
}

// wind barbs + station circles on a loose grid, staff pointing upwind
let barbs = '', stations = ''
const gpts = []
for (let y = 50; y < 400; y += 78) for (let x = 60; x < 840; x += 96) gpts.push([x + (rnd() - 0.5) * 40, y + (rnd() - 0.5) * 30])
for (const [x, y] of gpts) {
  if (Math.hypot(x - Lx, y - Ly) < 40 || Math.hypot(x - 230, y - 110) < 60) continue
  const e = 2
  const gx = (P(x + e, y) - P(x - e, y)) / (2 * e), gy = (P(x, y + e) - P(x, y - e)) / (2 * e)
  const g = Math.hypot(gx, gy)
  // geostrophic wind runs along isobars, low pressure on its left (northern hemisphere)
  const wx = gy / g, wy = -gx / g
  const speed = Math.min(4, Math.round(g * 22))
  const sx = x - wx * 26, sy = y - wy * 26 // staff points to where the wind comes from
  barbs += `M${r1(x)} ${r1(y)}L${r1(sx)} ${r1(sy)}`
  for (let k = 0; k < speed; k++) {
    const bx = sx + wx * k * 5, by = sy + wy * k * 5
    const len = k === speed - 1 && speed % 2 ? 6 : 11
    barbs += `M${r1(bx)} ${r1(by)}l${r1((-wy * 0.9 - wx * 0.45) * len)} ${r1((wx * 0.9 - wy * 0.45) * len)}`
  }
  const cover = Math.floor(rnd() * 5)
  stations += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.2" fill="${PANEL}"/>`
  if (cover === 4) stations += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.2" fill="${INK}"/>`
  else if (cover > 0) stations += `<path d="M${r1(x)} ${r1(y)}V${r1(y - 4.2)}A4.2 4.2 0 ${cover > 2 ? 1 : 0} 1 ${r1(x + 4.2 * Math.sin(cover * Math.PI / 2))} ${r1(y - 4.2 * Math.cos(cover * Math.PI / 2))}Z" fill="${INK}"/>`
  stations += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.2" fill="none" stroke="${INK}" stroke-width="1"/>`
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Weather Chart — a synoptic chart whose highs and lows are named after the reader's work">
<title>Weather Chart</title>
<desc>A synoptic weather chart: pale land on a blue-grey sea, isobars labelled in hectopascals, a cold front with blue triangles and a warm front with red semicircles running out of a low, wind barbs and station circles. The high and the low are named; a panel on the right gives the chart's author and a three-line outlook.</desc>
<style>
.fronts{animation:wc-drift 18s ease-in-out infinite alternate}
@keyframes wc-drift{to{transform:translate(9px,5px)}}
@media (prefers-reduced-motion: reduce){.fronts{animation:none}}
</style>
<defs>
<filter id="wc-land" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.0042" numOctaves="5" seed="23" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.965  0 0 0 0 0.953  0 0 0 0 0.92  34 0 0 0 -17.6" result="land"/>
<feMorphology in="land" operator="dilate" radius="1.1" result="grown"/>
<feComposite in="grown" in2="land" operator="out" result="edge"/>
<feFlood flood-color="#7d8790" result="ink"/>
<feComposite in="ink" in2="edge" operator="in" result="coast"/>
<feMerge><feMergeNode in="land"/><feMergeNode in="coast"/></feMerge>
</filter>
</defs>

<rect width="1200" height="420" fill="${SEA}"/>
<rect width="1200" height="420" filter="url(#wc-land)"/>

<!-- isobars -->
<path d="${iso}" fill="none" stroke="${ISO}" stroke-width="1.1" opacity="0.75"/>
<g font-family="${sans}" font-size="9.5" fill="${ISO}" stroke="${SEA}" stroke-width="3" paint-order="stroke">${labels}</g>

<!-- stations and barbs -->
<path d="${barbs}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
${stations}

<!-- fronts -->
<g class="fronts">
<path d="${coldPath}" fill="none" stroke="${COLD}" stroke-width="2.6"/>
<path d="${tri}" fill="${COLD}"/>
<path d="${warmPath}" fill="none" stroke="${WARM}" stroke-width="2.6"/>
<path d="${semi}" fill="${WARM}"/>
</g>

<!-- pressure centres -->
<g font-family="${sans}" font-weight="700" text-anchor="middle">
<text x="230" y="124" font-size="44" fill="${COLD}">H</text>
<text x="230" y="146" font-size="12" fill="${COLD}">1037</text>
<text x="612" y="236" font-size="44" fill="${WARM}">L</text>
<text x="612" y="258" font-size="12" fill="${WARM}">986</text>
</g>
<g font-family="${sans}" font-size="12.5" font-style="italic" text-anchor="middle" fill="${INK}" stroke="${SEA}" stroke-width="4" paint-order="stroke">
<text x="230" y="166" data-slot="high_name" data-max="22">shipping season</text>
<text x="612" y="278" data-slot="low_name" data-max="18">meeting weather</text>
</g>

<!-- panel -->
<rect x="884" y="22" width="294" height="376" fill="${PANEL}" stroke="${INK}" stroke-width="1"/>
<text x="904" y="50" font-family="${mono}" font-size="9.5" letter-spacing="2" fill="${DIM}">SURFACE ANALYSIS · 12 UTC</text>
<text x="904" y="88" font-family="${sans}" font-size="28" font-weight="700" fill="${INK}" data-slot="name" data-max="14">Jane Doe</text>
<text x="904" y="110" font-family="${sans}" font-size="12" fill="${DIM}" data-slot="tagline" data-max="34">forecasting since 2016</text>
<line x1="904" y1="128" x2="1158" y2="128" stroke="${INK}" stroke-width="0.8"/>
<text x="904" y="152" font-family="${mono}" font-size="9.5" letter-spacing="2" fill="${DIM}">OUTLOOK</text>
<g font-family="${sans}" font-size="12.5" fill="${INK}">
<text x="904" y="176" data-slot="outlook_one" data-max="40">Clear skies over the backend.</text>
<text x="904" y="196" data-slot="outlook_two" data-max="40">Scattered refactors by afternoon.</text>
<text x="904" y="216" data-slot="outlook_three" data-max="40">A front of conference talks in March.</text>
</g>
<line x1="904" y1="240" x2="1158" y2="240" stroke="${INK}" stroke-width="0.4"/>
<g font-family="${sans}" font-size="11" fill="${INK}">
<path d="M904 268h34" stroke="${COLD}" stroke-width="2.4"/><path d="M909 268l5-8 5 8ZM923 268l5-8 5 8Z" fill="${COLD}"/><text x="950" y="272">cold front</text>
<path d="M904 296h34" stroke="${WARM}" stroke-width="2.4"/><path d="M909 296a5 5 0 0 1 10 0ZM923 296a5 5 0 0 1 10 0Z" fill="${WARM}"/><text x="950" y="300">warm front</text>
<path d="M904 324c10-6 24-6 34 0" fill="none" stroke="${ISO}" stroke-width="1.1"/><text x="950" y="328">isobar, 4 hPa</text>
</g>
<text x="904" y="378" font-family="${mono}" font-size="9.5" letter-spacing="1.5" fill="${DIM}" data-slot="chart_note" data-max="36">VALID UNTIL THE NEXT RELEASE</text>
</svg>
`
writeFileSync(OUT, svg)
console.log(String(OUT), svg.length)
