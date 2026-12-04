// Contour Map — a survey sheet. A height field (gaussian massifs + fbm value
// noise) is contoured with marching squares; segments are stitched into
// polylines so the file stays small. A red trail climbs to the summit, a
// walker follows it, and the legend panel carries the sheet's furniture.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/found-objects/contour-map.svg', import.meta.url)
const f = (n) => Math.round(n * 10) / 10
let seed = 4810
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

const PAPER = '#fbfaf6', BROWN = '#b06d33', BROWN_I = '#8a4e1f', WATER = '#bcd9ec', WATER_L = '#4f8fc4', RED = '#d7322b', INK = '#24211d', DIM = '#7d756a'
const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`
const mono = `ui-monospace, Menlo, Consolas, monospace`

// ---- height field
const G = 64
const lattice = Array.from({ length: G * G }, rnd)
const smooth = (t) => t * t * (3 - 2 * t)
const vnoise = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi)
  const L = (i, j) => lattice[((j % G + G) % G) * G + ((i % G + G) % G)]
  const a = L(xi, yi), b = L(xi + 1, yi), c = L(xi, yi + 1), d = L(xi + 1, yi + 1)
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
}
const fbm = (x, y) => { let s = 0, a = 0.5, fr = 1; for (let o = 0; o < 4; o++) { s += a * vnoise(x * fr, y * fr); a *= 0.5; fr *= 2.03 } return s }
const gauss = (x, y, cx, cy, sx, sy, A) => A * Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2))
const H = (x, y) =>
  gauss(x, y, 560, 150, 190, 150, 1.0) + gauss(x, y, 300, 70, 130, 90, 0.55) + gauss(x, y, 760, 330, 120, 90, 0.4) +
  gauss(x, y, 170, 320, 110, 70, -0.55) + 0.32 * (fbm(x / 95, y / 95) - 0.5)

const STEP = 7, MAP_W = 856
const nx = Math.ceil(MAP_W / STEP) + 1, ny = Math.ceil(420 / STEP) + 1
const field = []
let lo = Infinity, hi = -Infinity
for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = H(i * STEP, j * STEP); field.push(v); lo = Math.min(lo, v); hi = Math.max(hi, v) }
const V = (i, j) => field[j * nx + i]

function contour(level) {
  const segs = []
  const lerp = (x1, y1, v1, x2, y2, v2) => { const t = (level - v1) / (v2 - v1); return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t] }
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = V(i, j), b = V(i + 1, j), c = V(i + 1, j + 1), d = V(i, j + 1)
    const idx = (a > level) * 8 + (b > level) * 4 + (c > level) * 2 + (d > level)
    if (idx === 0 || idx === 15) continue
    const x = i * STEP, y = j * STEP
    const T = () => lerp(x, y, a, x + STEP, y, b), R = () => lerp(x + STEP, y, b, x + STEP, y + STEP, c)
    const B = () => lerp(x, y + STEP, d, x + STEP, y + STEP, c), Lf = () => lerp(x, y, a, x, y + STEP, d)
    const table = { 1: [[Lf, B]], 2: [[B, R]], 3: [[Lf, R]], 4: [[T, R]], 5: [[Lf, T], [B, R]], 6: [[T, B]], 7: [[Lf, T]], 8: [[Lf, T]], 9: [[T, B]], 10: [[T, R], [Lf, B]], 11: [[T, R]], 12: [[Lf, R]], 13: [[B, R]], 14: [[Lf, B]] }
    for (const [p, q] of table[idx]) segs.push([p(), q()])
  }
  // stitch
  const key = (p) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`
  const ends = new Map()
  const used = new Array(segs.length).fill(false)
  segs.forEach((s, k) => { for (const p of s) { const kk = key(p); if (!ends.has(kk)) ends.set(kk, []); ends.get(kk).push(k) } })
  const lines = []
  for (let k = 0; k < segs.length; k++) {
    if (used[k]) continue
    used[k] = true
    const line = [segs[k][0], segs[k][1]]
    for (const dir of [1, 0]) {
      for (;;) {
        const tip = dir ? line[line.length - 1] : line[0]
        const next = (ends.get(key(tip)) || []).find((n) => !used[n])
        if (next === undefined) break
        used[next] = true
        const [p, q] = segs[next]
        const other = key(p) === key(tip) ? q : p
        dir ? line.push(other) : line.unshift(other)
      }
    }
    lines.push(line)
  }
  return lines
}

// simplify: drop points closer than 2.2px to the last kept point
const simplify = (line) => line.filter((p, i, arr) => i === 0 || i === arr.length - 1 || Math.hypot(p[0] - arr[i - 1][0], p[1] - arr[i - 1][1]) > 2.2)
const toPath = (line) => 'M' + simplify(line).map((p) => `${f(p[0])} ${f(p[1])}`).join('L')

const LEVELS = 22
let thin = '', thick = '', lake = ''
const labelsAt = []
for (let n = 2; n < LEVELS; n++) {
  const level = lo + ((hi - lo) * n) / LEVELS
  const lines = contour(level).filter((l) => l.length > 4)
  const d = lines.map(toPath).join('')
  if (n === 2) {
    for (const l of lines) {
      const first = l[0], last = l[l.length - 1]
      if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 1 && l.length > 30) lake += toPath(l) + 'Z'
    }
  }
  if (n % 5 === 0) {
    thick += d
    const longest = lines.sort((a, b) => b.length - a.length)[0]
    if (longest) labelsAt.push({ p: longest[Math.floor(longest.length * 0.35)], q: longest[Math.floor(longest.length * 0.35) + 3], m: 1200 + n * 60 })
  } else thin += d
}

// summit = the field's maximum
let best = 0
for (let k = 1; k < field.length; k++) if (field[k] > field[best]) best = k
const SX = (best % nx) * STEP, SY = Math.floor(best / nx) * STEP

// trail: a hand-set switchback from the valley to the summit
const TRAIL = `M70 404C130 380 150 352 214 344S300 300 282 262S330 222 380 236S452 252 448 208S488 170 ${SX - 40} ${SY + 30}S${SX - 8} ${SY + 8} ${SX} ${SY}`
const WP = [[214, 344], [380, 236], [470, 186]]

const labels = labelsAt.map(({ p, q, m }) => {
  const a = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI
  const ang = a > 90 ? a - 180 : a < -90 ? a + 180 : a
  return `<text transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(ang)})" text-anchor="middle" dy="3" font-family="${sans}" font-size="8.5" fill="${BROWN_I}" stroke="${PAPER}" stroke-width="3" paint-order="stroke">${m}</text>`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Contour Map — a survey sheet with a red trail climbing to a summit">
<title>Contour Map</title>
<desc>A topographic survey sheet: brown contour lines with heavier index contours and their elevations, a small lake, and a red dashed trail with three waypoints climbing to a summit marker. A walker moves along the trail. The legend panel on the right names the summit and the surveyor.</desc>
<style>
@media (prefers-reduced-motion: reduce){.walker{display:none}}
</style>
<defs>
<path id="cm-trail" d="${TRAIL}"/>
<clipPath id="cm-map"><rect width="${MAP_W}" height="420"/></clipPath>
<pattern id="cm-wood" width="11" height="10" patternUnits="userSpaceOnUse"><rect width="11" height="10" fill="#e6eed9"/><circle cx="3" cy="3" r="1.6" fill="none" stroke="#7fa267" stroke-width="0.7"/><circle cx="8.5" cy="8" r="1.6" fill="none" stroke="#7fa267" stroke-width="0.7"/></pattern>
<pattern id="cm-reed" width="8" height="6" patternUnits="userSpaceOnUse"><path d="M1 5h4M3 5V2" stroke="${WATER_L}" stroke-width="0.7"/></pattern>
</defs>

<rect width="1200" height="420" fill="${PAPER}"/>
<g clip-path="url(#cm-map)">
<path d="M640 420C628 380 660 352 700 348S760 300 800 296S856 300 860 300V420Z" fill="url(#cm-wood)"/>
<path d="M18 40C40 12 110 8 150 22S190 70 150 92S60 96 30 80Z" fill="url(#cm-wood)"/>
<path d="${lake}" fill="${WATER}" stroke="${WATER_L}" stroke-width="1"/>
<path d="${thin}" fill="none" stroke="${BROWN}" stroke-width="0.7" opacity="0.8"/>
<path d="${thick}" fill="none" stroke="${BROWN_I}" stroke-width="1.5"/>
${labels}
<use href="#cm-trail" fill="none" stroke="${PAPER}" stroke-width="6"/>
<use href="#cm-trail" fill="none" stroke="${RED}" stroke-width="2.4" stroke-dasharray="7 4"/>
${WP.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${PAPER}" stroke="${RED}" stroke-width="2"/><text x="${x + 11}" y="${y + 4}" font-family="${sans}" font-size="12" font-weight="700" fill="${INK}" stroke="${PAPER}" stroke-width="4" paint-order="stroke" data-slot="waypoint_${['one', 'two', 'three'][i]}" data-max="18">${['2016 · first job', '2019 · first team', '2022 · first talk'][i]}</text>`).join('')}
<path d="M${SX} ${SY - 13}l10 18h-20Z" fill="${RED}" stroke="${PAPER}" stroke-width="2"/>
<text x="${SX + 16}" y="${SY - 4}" font-family="${sans}" font-size="15" font-weight="700" fill="${INK}" stroke="${PAPER}" stroke-width="4" paint-order="stroke" data-slot="summit" data-max="16">Mount Refactor</text>
<text x="${SX + 16}" y="${SY + 12}" font-family="${mono}" font-size="10.5" fill="${BROWN_I}" stroke="${PAPER}" stroke-width="3" paint-order="stroke" data-slot="summit_elevation" data-max="20">4,218 commits</text>
<circle class="walker" r="5" fill="${RED}" stroke="${PAPER}" stroke-width="2"><animateMotion dur="14s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear"><mpath href="#cm-trail"/></animateMotion></circle>
</g>

<!-- legend panel -->
<line x1="${MAP_W + 0.5}" y1="0" x2="${MAP_W + 0.5}" y2="420" stroke="${INK}" stroke-width="1"/>
<text x="886" y="58" font-family="${mono}" font-size="9.5" letter-spacing="2" fill="${DIM}">SHEET <tspan data-slot="sheet" data-max="8" data-case="upper">41-07</tspan></text>
<text x="886" y="102" font-family="${sans}" font-size="32" font-weight="700" fill="${INK}" data-slot="name" data-max="14">Jane Doe</text>
<text x="886" y="126" font-family="${sans}" font-size="13" fill="${DIM}" data-slot="tagline" data-max="32">surveyed on foot, 2016 to now</text>
<g font-family="${sans}" font-size="11" fill="${INK}">
<line x1="886" y1="168" x2="916" y2="168" stroke="${RED}" stroke-width="2.4" stroke-dasharray="7 4"/><text x="928" y="172">route taken</text>
<line x1="886" y1="192" x2="916" y2="192" stroke="${BROWN_I}" stroke-width="1.5"/><text x="928" y="196">index contour</text>
<rect x="886" y="208" width="30" height="12" fill="${WATER}" stroke="${WATER_L}"/><text x="928" y="218">standing water</text>
<rect x="886" y="232" width="30" height="12" fill="url(#cm-wood)" stroke="#7fa267" stroke-width="0.7"/><text x="928" y="242">woodland</text>
<path d="M901 254l9 15h-18Z" fill="${RED}"/><text x="928" y="267">summit, current</text>
</g>
<!-- scale bar and north -->
<g font-family="${mono}" font-size="9" fill="${DIM}">
<rect x="886" y="322" width="40" height="6" fill="${INK}"/><rect x="926" y="322" width="40" height="6" fill="${PAPER}" stroke="${INK}"/><rect x="966" y="322" width="40" height="6" fill="${INK}"/><rect x="1006" y="322" width="40" height="6" fill="${PAPER}" stroke="${INK}"/>
<text x="886" y="344">0</text><text x="966" y="344" text-anchor="middle">1</text><text x="1046" y="344" text-anchor="middle">2 years</text>
<text x="886" y="372" letter-spacing="1.5" data-slot="contour_note" data-max="34">CONTOUR INTERVAL 1 SPRINT</text>
</g>
<path d="M1150 300l-12 34 12-8 12 8Z" fill="${INK}"/>
<text x="1150" y="292" text-anchor="middle" font-family="${sans}" font-size="12" font-weight="700" fill="${INK}">N</text>
</svg>
`
writeFileSync(OUT, svg)
console.log(OUT, svg.length, 'summit', SX, SY, 'lake', lake.length)
