// Star Atlas — a plate from a celestial atlas, gilt on black. A conic grid
// (parallels are arcs about a pole above the plate, meridians radiate from
// it), a seeded starfield, and one constellation whose stars are the
// reader's projects, sized by magnitude, lettered in Bayer order.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/found-objects/star-atlas.svg', import.meta.url)
const f = (n) => Math.round(n * 10) / 10
let seed = 1603
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

const NIGHT = '#0e0d0b', GILT = '#d8b866', PALE = '#efe4c4', DIM = '#7c6c45'
const serif = `Georgia, 'Times New Roman', serif`
const mono = `ui-monospace, Menlo, Consolas, monospace`

// conic grid
const PX = 470, PY = -820
let grid = ''
const decs = []
for (let r = 880; r <= 1300; r += 70) {
  grid += `M${f(PX - r)} ${PY}A${r} ${r} 0 0 0 ${f(PX + r)} ${PY}`
  decs.push(r)
}
const meridians = []
for (let a = -32; a <= 32; a += 8) {
  const t = (a * Math.PI) / 180
  const x2 = PX + Math.sin(t) * 1400, y2 = PY + Math.cos(t) * 1400
  grid += `M${f(PX + Math.sin(t) * 860)} ${f(PY + Math.cos(t) * 860)}L${f(x2)} ${f(y2)}`
  meridians.push(a)
}
// edge graduation: hour angles along the foot, declinations up the left side
const HOURS = ['XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'O', 'I', 'II']
let grad = ''
meridians.forEach((a, i) => {
  const t = (a * Math.PI) / 180
  const x = PX + Math.tan(t) * (410 - PY)
  if (x > 30 && x < 820) grad += `<text x="${f(x)}" y="412" text-anchor="middle">${HOURS[i]}<tspan font-size="7" dy="-4">h</tspan></text>`
})
decs.forEach((r, i) => {
  const dx = 16 - PX
  if (r * r > dx * dx) {
    const y = PY + Math.sqrt(r * r - dx * dx)
    if (y > 20 && y < 400) { const v = 50 - i * 10; grad += `<text x="16" y="${f(y - 4)}">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}°</text>` }
  }
})
// ecliptic: a long shallow arc
const ecl = `M0 360Q420 150 1200 120`

// starfield
let field = ''
for (let i = 0; i < 420; i++) {
  const x = rnd() * 1200, y = rnd() * 420
  const m = rnd() ** 3
  field += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.35 + m * 1.5)}" opacity="${f(0.25 + m * 0.6)}"/>`
}
let twinkles = ''
for (let i = 0; i < 14; i++) {
  const x = rnd() * 800, y = rnd() * 420, d = f(2.5 + rnd() * 4), b = f(rnd() * 4)
  twinkles += `<circle cx="${f(x)}" cy="${f(y)}" r="1.3"><animate attributeName="opacity" values="0.2;1;0.2" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`
}

// an engraved star: a disc plus rays, sized by magnitude
const star = (x, y, r) => {
  let rays = ''
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4, L = k % 2 ? r * 1.7 : r * 2.6
    rays += `M${f(x + Math.cos(a) * r * 0.6)} ${f(y + Math.sin(a) * r * 0.6)}L${f(x + Math.cos(a) * L)} ${f(y + Math.sin(a) * L)}`
  }
  return `<path d="${rays}" stroke="${PALE}" stroke-width="${f(Math.max(0.7, r / 5))}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${PALE}"/><circle cx="${x}" cy="${y}" r="${f(r + 3)}" fill="none" stroke="${GILT}" stroke-width="0.6"/>`
}

const S = [
  { k: 'α', x: 288, y: 132, r: 7, slot: 'one', name: 'ui-kit', mag: '2.1k', lx: 14, ly: -10, a: 'start' },
  { k: 'β', x: 420, y: 226, r: 5.5, slot: 'two', name: 'tidy-sql', mag: '860', lx: 16, ly: 18, a: 'start' },
  { k: 'γ', x: 586, y: 156, r: 5, slot: 'three', name: 'vapor', mag: '540', lx: 14, ly: -12, a: 'start' },
  { k: 'δ', x: 690, y: 298, r: 4, slot: 'four', name: 'night-shift', mag: '210', lx: 14, ly: 4, a: 'start' },
  { k: 'ε', x: 452, y: 342, r: 3.5, slot: 'five', name: 'dotfiles', mag: '96', lx: -14, ly: 4, a: 'end' },
]
const lines = [[0, 1], [1, 2], [2, 3], [1, 4]]
const shorten = (a, b, d) => { const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); return [a.x + dx / L * d, a.y + dy / L * d, b.x - dx / L * d, b.y - dy / L * d] }
const figure = lines.map(([i, j]) => { const [x1, y1, x2, y2] = shorten(S[i], S[j], 14); return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}` }).join('')

const labels = S.map((s) => `
<text x="${s.x + s.lx}" y="${s.y + s.ly}" text-anchor="${s.a}" font-family="${serif}" font-size="15" font-style="italic" fill="${PALE}"><tspan fill="${GILT}">${s.k} </tspan><tspan data-slot="star_${s.slot}_name" data-max="16">${s.name}</tspan></text>
<text x="${s.x + s.lx}" y="${s.y + s.ly + 15}" text-anchor="${s.a}" font-family="${mono}" font-size="9.5" letter-spacing="1" fill="${DIM}">mag <tspan data-slot="star_${s.slot}_mag" data-max="6">${s.mag}</tspan></text>`).join('')

// cartouche: a frame with clipped corners and a second rule inside
const CX0 = 842, CY0 = 46, CX1 = 1158, CY1 = 374, c = 16
const frame = (o) => `M${CX0 + c + o} ${CY0 + o}H${CX1 - c - o}L${CX1 - o} ${CY0 + c + o}V${CY1 - c - o}L${CX1 - c - o} ${CY1 - o}H${CX0 + c + o}L${CX0 + o} ${CY1 - c - o}V${CY0 + c + o}Z`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Star Atlas — a celestial chart whose constellation is made of the reader's projects">
<title>Star Atlas</title>
<desc>A gilt-on-black atlas plate: a conic coordinate grid, the ecliptic, a field of faint stars, and a five-star constellation whose stars are projects, each lettered alpha to epsilon with a magnitude. A cartouche on the right names the constellation and its observer.</desc>
<defs>
<radialGradient id="sa-sky" cx="0.38" cy="0.55" r="0.8">
<stop offset="0" stop-color="#1a1710"/><stop offset="1" stop-color="${NIGHT}"/>
</radialGradient>
<filter id="sa-milky" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.004 0.012" numOctaves="4" seed="9" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.85  0 0 0 0 0.72  0 0 0 0 0.45  0 0 0 0.9 -0.42"/>
</filter>
<linearGradient id="sa-band" x1="0" y1="1" x2="1" y2="0">
<stop offset="0.15" stop-color="#fff" stop-opacity="0"/><stop offset="0.45" stop-color="#fff" stop-opacity="1"/><stop offset="0.75" stop-color="#fff" stop-opacity="0"/>
</linearGradient>
<mask id="sa-bandmask"><rect width="1200" height="420" fill="url(#sa-band)"/></mask>
</defs>

<rect width="1200" height="420" fill="url(#sa-sky)"/>
<g mask="url(#sa-bandmask)" opacity="0.35"><rect width="1200" height="420" filter="url(#sa-milky)"/></g>

<!-- grid and ecliptic -->
<path d="${grid}" fill="none" stroke="${GILT}" stroke-width="0.6" opacity="0.32"/>
<path d="${ecl}" fill="none" stroke="${GILT}" stroke-width="0.9" stroke-dasharray="1 5" stroke-linecap="round" opacity="0.7"/>
<text font-family="${serif}" font-size="10" font-style="italic" letter-spacing="2" fill="${DIM}"><textPath href="#sa-ecl" startOffset="12%">ecliptica</textPath></text>
<path id="sa-ecl" d="${ecl}" fill="none"/>

<g font-family="${serif}" font-size="9.5" font-style="italic" fill="${DIM}">${grad}</g>
<g fill="${PALE}">${field}</g>
<g fill="${PALE}">${twinkles}</g>

<!-- the constellation -->
<path d="${figure}" stroke="${GILT}" stroke-width="1" opacity="0.85"/>
${S.map((s) => star(s.x, s.y, s.r)).join('\n')}
${labels}

<!-- cartouche -->
<path d="${frame(0)}" fill="${NIGHT}" fill-opacity="0.86" stroke="${GILT}" stroke-width="1.2"/>
<path d="${frame(7)}" fill="none" stroke="${GILT}" stroke-width="0.5"/>
<text x="1000" y="92" text-anchor="middle" font-family="${serif}" font-size="10" letter-spacing="4" fill="${GILT}">TABULA <tspan data-slot="plate" data-max="5" data-case="upper">XII</tspan></text>
<path d="M940 104H1060M990 104l10-5 10 5-10 5Z" fill="${GILT}" stroke="${GILT}" stroke-width="0.6"/>
<text x="1000" y="160" text-anchor="middle" font-family="${serif}" font-size="34" font-style="italic" fill="${PALE}" data-slot="constellation" data-max="14">Machina</text>
<text x="1000" y="190" text-anchor="middle" font-family="${serif}" font-size="12" letter-spacing="3.4" fill="${GILT}" data-slot="constellation_gloss" data-max="18" data-case="upper">THE ENGINE</text>
<line x1="900" y1="214" x2="1100" y2="214" stroke="${GILT}" stroke-width="0.5"/>
<text x="1000" y="246" text-anchor="middle" font-family="${serif}" font-size="11" font-style="italic" fill="${DIM}">observed and charted by</text>
<text x="1000" y="276" text-anchor="middle" font-family="${serif}" font-size="17.5" letter-spacing="1.2" fill="${PALE}" data-slot="name" data-max="14" data-case="upper">JANE DOE</text>
<text x="1000" y="304" text-anchor="middle" font-family="${serif}" font-size="12" font-style="italic" fill="${GILT}" data-slot="tagline" data-max="34">from a desk in Istanbul</text>
<text x="1000" y="346" text-anchor="middle" font-family="${mono}" font-size="9.5" letter-spacing="2" fill="${DIM}">EPOCH <tspan data-slot="epoch" data-max="6">2026.0</tspan></text>
</svg>
`
writeFileSync(OUT, svg)
console.log(OUT, svg.length)
