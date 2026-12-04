// Banknote — a profile engraved as currency. Guilloche rosettes are polar
// curves r(θ) = base + a·sin(kθ) + b·sin(mθ); each ring is ONE path reused
// through <use> at small rotations, so the moiré costs a few hundred bytes.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/found-objects/banknote.svg', import.meta.url)
const f = (n) => Math.round(n * 10) / 10

const INK = '#1e4a37'      // intaglio green
const DEEP = '#10291f'
const PAPER = '#ebe7d6'
const RED = '#b0362c'      // serial + seal

function polar(cx, cy, { base, a, k, b = 0, m = 1, n = 360, sx = 1, sy = 1 }) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2
    const r = base + a * Math.sin(k * t) + b * Math.sin(m * t)
    pts.push(`${f(cx + r * Math.cos(t) * sx)} ${f(cy + r * Math.sin(t) * sy)}`)
  }
  return `M${pts.join('L')}Z`
}

function ring(id, cx, cy, spec, copies, step, stroke, width, cls) {
  const def = `<path id="${id}" d="${polar(cx, cy, spec)}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`
  const uses = Array.from({ length: copies }, (_, i) => `<use href="#${id}" transform="rotate(${f(i * step)} ${cx} ${cy})"/>`).join('')
  return { def, body: `<g class="${cls}">${uses}</g>` }
}

// ---- left rosette, three counter-rotating rings
const RX = 205, RY = 212
const rA = ring('bn-ra', RX, RY, { base: 112, a: 13, k: 18, b: 4, m: 54, n: 540 }, 10, 2, INK, 0.55, 'cw')
const rB = ring('bn-rb', RX, RY, { base: 82, a: 17, k: 12, b: 3, m: 36, n: 420 }, 9, 3.33, DEEP, 0.6, 'ccw')
const rC = ring('bn-rc', RX, RY, { base: 56, a: 9, k: 9, n: 300 }, 8, 5, INK, 0.6, 'cw2')

// ---- right oval vignette: concentric engraved ovals
const VX = 1012, VY = 210
const oval = ring('bn-ov', VX, VY, { base: 100, a: 4, k: 40, n: 480, sx: 1.0, sy: 1.42 }, 6, 1.5, INK, 0.5, 'still')
const ovalRings = Array.from({ length: 7 }, (_, i) => {
  const s = 0.9 - i * 0.03
  return `<ellipse cx="${VX}" cy="${VY}" rx="${f(100 * s)}" ry="${f(142 * s)}" fill="none" stroke="${INK}" stroke-width="0.45" opacity="${f(0.7 - i * 0.07)}"/>`
}).join('')

// ---- fond: the faint wavy under-print every note carries
const fond = Array.from({ length: 26 }, (_, i) => {
  const y0 = 46 + i * 13.2
  const pts = []
  for (let x = 34; x <= 1166; x += 12) pts.push(`${x} ${f(y0 + 3.2 * Math.sin(x / 23 + i * 0.7) + 1.4 * Math.sin(x / 7.3))}`)
  return `M${pts.join('L')}`
}).join('')

// ---- seal: a toothed disc
const SX = 792, SY = 316
const teeth = []
for (let i = 0; i < 96; i++) {
  const t = (i / 96) * Math.PI * 2
  const r = i % 2 ? 31 : 35
  teeth.push(`${f(SX + r * Math.cos(t))} ${f(SY + r * Math.sin(t))}`)
}

// ---- ribbon
const ribbon = Array.from({ length: 14 }, (_, i) => {
  const pts = []
  const ph = (i / 14) * Math.PI * 2
  for (let x = 430; x <= 790; x += 3) {
    const env = Math.sin(((x - 430) / 360) * Math.PI)
    pts.push(`${x} ${f(268 + env * 9 * Math.sin(x / 11 + ph))}`)
  }
  return `M${pts.join('L')}`
}).join('')

const serif = `Georgia, 'Times New Roman', serif`
const mono = `ui-monospace, Menlo, Consolas, monospace`
const script = `'Snell Roundhand', 'Segoe Script', 'Brush Script MT', 'Apple Chancery', cursive`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Banknote — a profile engraved as currency, with guilloche rosettes and a serial number">
<title>Banknote</title>
<desc>A note in intaglio green. A guilloche rosette on the left carries the denomination, the name is engraved across the middle, a signature sits above the role, and an oval vignette on the right holds the monogram.</desc>
<style>
.cw{transform-origin:${RX}px ${RY}px;animation:bn-spin 240s linear infinite}
.cw2{transform-origin:${RX}px ${RY}px;animation:bn-spin 150s linear infinite}
.ccw{transform-origin:${RX}px ${RY}px;animation:bn-spin 190s linear infinite reverse}
@keyframes bn-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){.cw,.cw2,.ccw,.foil{animation:none}}
</style>
<defs>
${rA.def}${rB.def}${rC.def}${oval.def}
<linearGradient id="bn-iris" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#dfe6d3"/><stop offset="0.45" stop-color="${PAPER}"/><stop offset="0.8" stop-color="#efe3cc"/><stop offset="1" stop-color="#dde5dc"/>
</linearGradient>
<pattern id="bn-hatch" width="4" height="2.6" patternUnits="userSpaceOnUse">
<rect width="4" height="1.5" fill="${DEEP}"/>
</pattern>
<pattern id="bn-hatch-soft" width="4" height="3" patternUnits="userSpaceOnUse">
<rect width="4" height="1.1" fill="${INK}"/>
</pattern>
<pattern id="bn-border" width="22" height="16" patternUnits="userSpaceOnUse">
<path d="M0 8 Q5.5 0 11 8 T22 8 M0 8 Q5.5 16 11 8 T22 8" fill="none" stroke="${INK}" stroke-width="0.7"/>
<path d="M0 4 Q5.5 12 11 4 T22 4 M0 12 Q5.5 4 11 12 T22 12" fill="none" stroke="${INK}" stroke-width="0.4" opacity="0.7"/>
</pattern>
<linearGradient id="bn-holo" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
<stop offset="0" stop-color="#cfd9c3"/><stop offset="0.2" stop-color="#ead8ad"/><stop offset="0.4" stop-color="#c3d5da"/><stop offset="0.6" stop-color="#e3c8cc"/><stop offset="0.8" stop-color="#d4dcc0"/><stop offset="1" stop-color="#cfd9c3"/>
<animateTransform attributeName="gradientTransform" type="translate" values="0 0;0 0.5;0 0" dur="7s" repeatCount="indefinite"/>
</linearGradient>
<filter id="bn-paper" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.22 0"/>
</filter>
<clipPath id="bn-inner"><rect x="34" y="34" width="1132" height="352" rx="4"/></clipPath>
</defs>

<rect width="1200" height="420" rx="14" fill="url(#bn-iris)"/>
<rect width="1200" height="420" rx="14" filter="url(#bn-paper)"/>

<!-- border: a guilloche band between two hairlines -->
<path d="M14 28a14 14 0 0 1 14-14h1144a14 14 0 0 1 14 14v364a14 14 0 0 1-14 14H28a14 14 0 0 1-14-14ZM34 38v344a4 4 0 0 0 4 4h1124a4 4 0 0 0 4-4V38a4 4 0 0 0-4-4H38a4 4 0 0 0-4 4Z" fill="url(#bn-border)" fill-rule="evenodd" opacity="0.85"/>
<rect x="14.5" y="14.5" width="1171" height="391" rx="13.5" fill="none" stroke="${INK}" stroke-width="1"/>
<rect x="33.5" y="33.5" width="1133" height="353" rx="4" fill="none" stroke="${INK}" stroke-width="1"/>

<g clip-path="url(#bn-inner)">
<path d="${fond}" fill="none" stroke="${INK}" stroke-width="0.4" opacity="0.18"/>
</g>

<!-- rosette -->
<g fill="none">${rA.body}${rB.body}${rC.body}</g>
<circle cx="${RX}" cy="${RY}" r="40" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>
<circle cx="${RX}" cy="${RY}" r="35" fill="none" stroke="${INK}" stroke-width="0.5"/>
<text x="${RX}" y="${RY + 15}" text-anchor="middle" font-family="${serif}" font-size="44" font-weight="700" fill="url(#bn-hatch)" stroke="${DEEP}" stroke-width="0.7" data-slot="denomination" data-max="3">10</text>
<text x="${RX}" y="370" text-anchor="middle" font-family="${serif}" font-size="12" letter-spacing="3.5" fill="${DEEP}" data-slot="denomination_unit" data-max="30" data-case="upper">YEARS OF SHIPPING</text>

<!-- corner numerals and serials -->
<text x="1148" y="70" text-anchor="end" font-family="${serif}" font-size="30" font-weight="700" fill="${DEEP}" data-slot="denomination" data-max="3">10</text>
<text x="54" y="64" font-family="${mono}" font-size="15" font-weight="700" letter-spacing="2" fill="${RED}" data-slot="serial" data-max="12" data-case="upper">JD 0417 2026</text>
<text x="842" y="372" text-anchor="end" font-family="${mono}" font-size="15" font-weight="700" letter-spacing="2" fill="${RED}" data-slot="serial" data-max="12" data-case="upper">JD 0417 2026</text>

<!-- the middle: header, engraved name, tagline -->
<text x="610" y="84" text-anchor="middle" font-family="${serif}" font-size="12" letter-spacing="4.2" fill="${DEEP}">PAYABLE TO THE BEARER IN SHIPPED SOFTWARE</text>
<line x1="420" y1="100" x2="800" y2="100" stroke="${INK}" stroke-width="0.6"/>
<text x="610" y="196" text-anchor="middle" font-family="${serif}" font-size="58" font-weight="700" letter-spacing="2" fill="url(#bn-hatch)" stroke="${DEEP}" stroke-width="0.9" data-slot="name" data-max="11" data-case="upper">JANE DOE</text>
<text x="610" y="236" text-anchor="middle" font-family="${serif}" font-size="13" letter-spacing="3.6" fill="${DEEP}" data-slot="tagline" data-max="40" data-case="upper">BACKED BY 312 MERGED PULL REQUESTS</text>

<!-- ribbon: two interlaced sine bands under the tagline -->
<path d="${ribbon}" fill="none" stroke="${INK}" stroke-width="0.5" opacity="0.75"/>

<!-- signature -->
<text x="420" y="320" font-family="${script}" font-size="30" fill="${DEEP}" data-slot="signature" data-max="16">Jane Doe</text>
<line x1="420" y1="334" x2="660" y2="334" stroke="${DEEP}" stroke-width="0.8"/>
<text x="420" y="352" font-family="${serif}" font-size="12" font-style="italic" fill="${DEEP}" data-slot="role" data-max="40">Principal Engineer</text>

<!-- seal -->
<path d="M${teeth.join('L')}Z" fill="${RED}" opacity="0.9"/>
<circle cx="${SX}" cy="${SY}" r="26" fill="none" stroke="${PAPER}" stroke-width="0.8"/>
<text x="${SX}" y="${SY - 5}" text-anchor="middle" font-family="${serif}" font-size="8" letter-spacing="2" fill="${PAPER}">EST.</text>
<text x="${SX}" y="${SY + 11}" text-anchor="middle" font-family="${serif}" font-size="15" font-weight="700" fill="${PAPER}" data-slot="since" data-max="4">2016</text>
<text x="${VX}" y="376" text-anchor="middle" font-family="${serif}" font-size="10" letter-spacing="2.6" fill="${DEEP}">ISSUED AT <tspan data-slot="city" data-max="14" data-case="upper">ISTANBUL</tspan></text>

<!-- foil strip -->
<rect class="foil" x="866" y="34" width="24" height="352" fill="url(#bn-holo)"/>
<line x1="866.5" y1="34" x2="866.5" y2="386" stroke="${INK}" stroke-width="0.5" opacity="0.5"/>
<line x1="889.5" y1="34" x2="889.5" y2="386" stroke="${INK}" stroke-width="0.5" opacity="0.5"/>
<text transform="translate(882 386) rotate(-90)" font-family="${mono}" font-size="8" letter-spacing="3" fill="${INK}" opacity="0.55">SHIPPED SHIPPED SHIPPED SHIPPED SHIPPED SHIPPED SHIPPED SHIPPED</text>

<!-- oval vignette with the monogram -->
<g fill="none">${oval.body}</g>
<ellipse cx="${VX}" cy="${VY}" rx="94" ry="134" fill="${PAPER}" opacity="0.92"/>
${ovalRings}
<text x="${VX}" y="${VY + 27}" text-anchor="middle" font-family="${serif}" font-size="78" font-style="italic" font-weight="700" fill="url(#bn-hatch-soft)" stroke="${DEEP}" stroke-width="0.8" data-slot="monogram" data-max="2" data-case="upper">JD</text>
</svg>
`
writeFileSync(OUT, svg)
console.log(OUT, svg.length)
