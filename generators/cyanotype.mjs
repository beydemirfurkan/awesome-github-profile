// Cyanotype — a herbarium plate in the manner of the first photographically
// illustrated book: plants laid on iron-salt paper, exposed to the sun, left
// as white silhouettes on Prussian blue. Everything botanical is generated
// from a seeded RNG, so the plate is stable between builds.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/found-objects/cyanotype.svg', import.meta.url)
const f = (n) => Math.round(n * 10) / 10
let seed = 20260412
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const jitter = (a) => (rnd() - 0.5) * 2 * a

const BLUE = '#1b3a6b'
const DEEP = '#10274d'
const PAPER = '#efe9dc'
const WHITE = '#f4f1e8'

// ---------- fern: a quadratic rachis with alternating pinnae
const bez = (p0, p1, p2, t) => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]]
const tangent = (p0, p1, p2, t) => { const x = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]); const y = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]); const l = Math.hypot(x, y); return [x / l, y / l] }

function leaf(x, y, ang, len, wid) {
  // a pointed teardrop along `ang`
  const c = Math.cos(ang), s = Math.sin(ang)
  const P = (u, v) => `${f(x + u * c - v * s)} ${f(y + u * s + v * c)}`
  return `M${P(0, 0)}Q${P(len * 0.45, wid)} ${P(len, 0)}Q${P(len * 0.45, -wid)} ${P(0, 0)}Z`
}

function fern(p0, p1, p2, size) {
  let stems = `M${f(p0[0])} ${f(p0[1])}Q${f(p1[0])} ${f(p1[1])} ${f(p2[0])} ${f(p2[1])}`
  let leaves = ''
  const N = 30
  for (let i = 3; i < N; i++) {
    const t = i / N
    const [x, y] = bez(p0, p1, p2, t)
    const [tx, ty] = tangent(p0, p1, p2, t)
    const side = i % 2 ? 1 : -1
    const base = Math.atan2(ty, tx)
    const ang = base + side * (1.05 + jitter(0.12)) - side * t * 0.35
    const L = size * Math.sin(Math.PI * (0.15 + t * 0.85)) * (1 - t * 0.55) + 8
    const bend = side * 0.25
    // pinna midrib
    const ex = x + Math.cos(ang) * L, ey = y + Math.sin(ang) * L
    const mx = x + Math.cos(ang - bend) * L * 0.55, my = y + Math.sin(ang - bend) * L * 0.55
    stems += `M${f(x)} ${f(y)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`
    const n = Math.max(3, Math.round(L / 7))
    for (let j = 1; j <= n; j++) {
      const u = j / (n + 1)
      const [px, py] = bez([x, y], [mx, my], [ex, ey], u)
      const [qx, qy] = tangent([x, y], [mx, my], [ex, ey], u)
      const a = Math.atan2(qy, qx)
      const ll = (L / n) * 1.35 * (1 - u * 0.6) + 2
      leaves += leaf(px, py, a + 0.95, ll, ll * 0.32) + leaf(px, py, a - 0.95, ll, ll * 0.32)
    }
    leaves += leaf(ex, ey, ang - bend * 0.5, 7, 2.2)
  }
  return { stems, leaves }
}

// ---------- alga: dichotomous branching with tapering strokes and vesicles
function alga(x, y, ang, len, depth, out) {
  if (depth === 0 || len < 4) { out.dots.push([x, y, 1.6 + rnd() * 2.2]); return }
  const segs = 3
  let cx = x, cy = y, a = ang
  let d = `M${f(cx)} ${f(cy)}`
  for (let i = 0; i < segs; i++) {
    a += jitter(0.18)
    const nx = cx + Math.cos(a) * len / segs, ny = cy + Math.sin(a) * len / segs
    d += `L${f(nx)} ${f(ny)}`
    cx = nx; cy = ny
  }
  out.paths.push([d, Math.max(0.6, depth * 0.62)])
  if (rnd() < 0.35 && depth < 5) out.dots.push([cx + jitter(5), cy + jitter(5), 1.2 + rnd() * 1.5])
  const spread = 0.26 + rnd() * 0.18
  alga(cx, cy, a - spread, len * (0.74 + jitter(0.06)), depth - 1, out)
  alga(cx, cy, a + spread, len * (0.74 + jitter(0.06)), depth - 1, out)
}

const fernA = fern([212, 402], [196, 170], [470, 58], 92)
const fernB = fern([110, 402], [70, 300], [170, 214], 34)
const algaOut = { paths: [], dots: [] }
alga(668, 404, -Math.PI / 2 - 0.1, 80, 7, algaOut)

// grass seed-heads: thin arcs with paired grains
let grass = '', grassStems = ''
for (let g = 0; g < 3; g++) {
  const bx = 560 + g * 26, top = 150 + g * 40
  const tipx = bx - 60 + g * 10
  grassStems += `M${bx} 404Q${bx - 10} ${f((404 + top) / 2)} ${tipx} ${top}`
  for (let k = 0; k < 9; k++) {
    const t = 0.55 + k * 0.05
    const [x, y] = bez([bx, 404], [bx - 10, (404 + top) / 2], [tipx, top], t)
    grass += leaf(x, y, -2.6 + k * 0.04, 11, 2.6) + leaf(x, y, -0.6 - k * 0.04, 11, 2.6)
  }
}

const algaPaths = algaOut.paths.map(([d, w]) => `<path d="${d}" stroke-width="${f(w)}"/>`).join('')
const algaDots = algaOut.dots.map(([x, y, r]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`).join('')

const serif = `Georgia, 'Times New Roman', serif`
const mono = `'Courier New', Courier, ui-monospace, monospace`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Cyanotype — a herbarium plate of pressed plants in white on Prussian blue, with a pasted specimen label">
<title>Cyanotype</title>
<desc>A sun-print herbarium plate. A fern, a branching seaweed and three grass heads lie as white silhouettes on brushed Prussian blue; the name is lettered at the top right and a typed specimen label is pasted below it.</desc>
<style>
.sway{transform-origin:212px 402px;animation:cy-sway 11s ease-in-out infinite alternate}
.drift{transform-origin:668px 404px;animation:cy-sway 14s ease-in-out infinite alternate-reverse}
@keyframes cy-sway{from{transform:rotate(-0.8deg)}to{transform:rotate(0.9deg)}}
@media (prefers-reduced-motion: reduce){.sway,.drift{animation:none}}
</style>
<defs>
<filter id="cy-brush" x="-5%" y="-5%" width="110%" height="110%">
<feTurbulence type="fractalNoise" baseFrequency="0.003 0.05" numOctaves="4" seed="4" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="18" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="cy-mottle" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="4" seed="11"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.04  0 0 0 0 0.09  0 0 0 0 0.2  0 0 0 0.55 -0.12"/>
</filter>
<filter id="cy-print" x="-2%" y="-2%" width="104%" height="104%">
<feGaussianBlur stdDeviation="0.55"/>
</filter>
<filter id="cy-grain" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.26  0 0 0 0 0.2  0 0 0 0.16 0"/>
</filter>
<mask id="cy-coated" x="0" y="0" width="1200" height="420" maskUnits="userSpaceOnUse"><g filter="url(#cy-brush)"><rect x="36" y="30" width="1128" height="360" fill="#fff"/></g></mask>
</defs>

<rect width="1200" height="420" fill="${PAPER}"/>
<rect width="1200" height="420" filter="url(#cy-grain)"/>

<!-- the coating: brushed on by hand, so its edge is never straight -->
<g filter="url(#cy-brush)">
<rect x="36" y="30" width="1128" height="360" fill="${BLUE}"/>
</g>
<g mask="url(#cy-coated)">
<rect x="30" y="26" width="1140" height="368" filter="url(#cy-mottle)"/>
</g>

<!-- the plants, exposed -->
<g filter="url(#cy-print)" mask="url(#cy-coated)">
<g class="sway">
<path d="${fernA.stems}" fill="none" stroke="${WHITE}" stroke-width="1.6" stroke-linecap="round" opacity="0.92"/>
<path d="${fernA.leaves}" fill="${WHITE}" opacity="0.86"/>
</g>
<path d="${fernB.stems}" fill="none" stroke="${WHITE}" stroke-width="1.1" opacity="0.7"/>
<path d="${fernB.leaves}" fill="${WHITE}" opacity="0.6"/>
<path d="${grassStems}" fill="none" stroke="${WHITE}" stroke-width="1" opacity="0.6"/>
<path d="${grass}" fill="${WHITE}" opacity="0.55"/>
<g class="drift">
<g fill="none" stroke="${WHITE}" stroke-linecap="round" stroke-linejoin="round" opacity="0.8">${algaPaths}</g>
<g fill="${WHITE}" opacity="0.75">${algaDots}</g>
</g>
</g>

<!-- lettering, white like the plants -->
<text x="868" y="96" font-family="${serif}" font-size="44" font-style="italic" fill="${WHITE}" data-slot="name" data-max="13">Jane Doe</text>
<text x="870" y="124" font-family="${serif}" font-size="11.5" letter-spacing="2.6" fill="${WHITE}" opacity="0.82" data-slot="tagline" data-max="30" data-case="upper">THINGS I HAVE GROWN, PRESSED</text>
<line x1="870" y1="140" x2="1120" y2="140" stroke="${WHITE}" stroke-width="0.7" opacity="0.5"/>

<!-- the pasted label -->
<g transform="rotate(-1.4 1002 286)">
<rect x="860" y="196" width="284" height="172" fill="#000" opacity="0.28" transform="translate(3 4)"/>
<rect x="860" y="196" width="284" height="172" fill="#f2ecdc"/>
<rect x="860" y="196" width="284" height="172" filter="url(#cy-grain)"/>
<rect x="868" y="204" width="268" height="156" fill="none" stroke="${DEEP}" stroke-width="0.8"/>
<text x="880" y="224" font-family="${mono}" font-size="10" letter-spacing="2.4" fill="${DEEP}">HERBARIUM No. <tspan data-slot="accession" data-max="6">0417</tspan></text>
<line x1="880" y1="233" x2="1124" y2="233" stroke="${DEEP}" stroke-width="0.5"/>
<text x="880" y="262" font-family="${serif}" font-size="21" font-style="italic" fill="${DEEP}" data-slot="binomial" data-max="22">Codex nocturna</text>
<text x="880" y="281" font-family="${mono}" font-size="11" fill="${DEEP}">Fam. <tspan data-slot="family" data-max="26">Typescriptaceae</tspan></text>
<text x="880" y="303" font-family="${mono}" font-size="11" fill="${DEEP}">Coll. <tspan data-slot="collector" data-max="24">J. Doe</tspan></text>
<text x="880" y="321" font-family="${mono}" font-size="11" fill="${DEEP}">Loc. <tspan data-slot="city" data-max="24">Istanbul</tspan></text>
<text x="880" y="339" font-family="${mono}" font-size="11" fill="${DEEP}">Hab. <tspan data-slot="habitat" data-max="28">late nights, open source</tspan></text>
<text x="1124" y="224" text-anchor="end" font-family="${mono}" font-size="11" fill="${DEEP}" letter-spacing="2.4" data-slot="year" data-max="4">2026</text>
</g>
</svg>
`
writeFileSync(OUT, svg)
console.log(OUT, svg.length)
