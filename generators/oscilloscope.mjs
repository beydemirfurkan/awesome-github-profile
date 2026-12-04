// Oscilloscope — a bench instrument with an amber phosphor screen. The trace
// morphs between four waveforms (every one has the same 241 points, so SMIL
// can interpolate `d` directly) while a bright beam sweeps it via a
// normalised dash (pathLength="1"), which keeps working as the shape changes.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/found-objects/oscilloscope.svg', import.meta.url)
const f = (n) => Math.round(n * 10) / 10

const PANEL = '#2b2c2a', BEZEL = '#1a1b1a', SILK = '#ddd7c8', DIMSILK = '#8f8a7d'
const AMBER = '#ffb340', SCREEN = '#0d0b07'

const X0 = 52, X1 = 612, Y0 = 44, Y1 = 380, CY = (Y0 + Y1) / 2
const N = 240
const wave = (fn) => {
  const pts = []
  for (let i = 0; i <= N; i++) {
    const u = i / N
    pts.push(`${f(X0 + u * (X1 - X0))} ${f(CY - fn(u))}`)
  }
  return `M${pts.join('L')}`
}
const TAU = Math.PI * 2
const sine = wave((u) => 92 * Math.sin(u * TAU * 2))
const square = wave((u) => 78 * [1, 3, 5, 7, 9, 11].reduce((s, k) => s + Math.sin(k * u * TAU * 3) / k, 0) * (4 / Math.PI) / 1.18)
const pulse = wave((u) => {
  const p = (u * 4) % 1
  return p < 0.08 ? 120 * Math.sin((p / 0.08) * Math.PI) : p < 0.14 ? -34 * Math.sin(((p - 0.08) / 0.06) * Math.PI) : 4 * Math.sin(p * 30)
})
const ring = wave((u) => 118 * Math.exp(-u * 4.2) * Math.sin(u * TAU * 7.5))
const D = [sine, sine, square, square, pulse, pulse, ring, ring, sine].join(';')
const KT = '0;0.18;0.25;0.43;0.5;0.68;0.75;0.93;1'

// graticule
let grat = ''
for (let i = 1; i < 10; i++) grat += `M${f(X0 + i * 56)} ${Y0}V${Y1}`
for (let j = 1; j < 8; j++) grat += `M${X0} ${Y0 + j * 42}H${X1}`
let ticks = ''
for (let i = 0; i <= 50; i++) ticks += `M${f(X0 + i * 11.2)} ${f(CY - 3)}v6`
for (let j = 0; j <= 40; j++) ticks += `M${f((X0 + X1) / 2 - 3)} ${f(Y0 + j * 8.4)}h6`

// knobs
const knob = (cx, cy, r, angle, label, scale) => {
  let marks = ''
  for (let i = 0; i <= 10; i++) {
    const a = (-135 + i * 27) * Math.PI / 180
    const r1 = r + 6, r2 = r + (i % 5 === 0 ? 13 : 10)
    marks += `M${f(cx + r1 * Math.sin(a))} ${f(cy - r1 * Math.cos(a))}L${f(cx + r2 * Math.sin(a))} ${f(cy - r2 * Math.cos(a))}`
  }
  const a = angle * Math.PI / 180
  return `<path d="${marks}" stroke="${SILK}" stroke-width="1.1"/>
<circle cx="${cx}" cy="${cy}" r="${r + 2}" fill="#111"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#os-knob)"/>
<circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="url(#os-cap)" stroke="#0c0c0c" stroke-width="0.8"/>
<path d="M${f(cx + r * 0.2 * Math.sin(a))} ${f(cy - r * 0.2 * Math.cos(a))}L${f(cx + r * 0.92 * Math.sin(a))} ${f(cy - r * 0.92 * Math.cos(a))}" stroke="${SILK}" stroke-width="2.4" stroke-linecap="round"/>
<text x="${cx}" y="${cy - r - 22}" text-anchor="middle" font-family="${sans}" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="${SILK}">${label}</text>
<text x="${cx}" y="${cy + r + 24}" text-anchor="middle" font-family="${mono}" font-size="9" fill="${DIMSILK}">${scale}</text>`
}

const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`
const mono = `ui-monospace, Menlo, Consolas, monospace`

// buttons whose LEDs take turns, as if cycling input channels
const BTN = [[700, 'skill_one', 'RUST'], [800, 'skill_two', 'TYPESCRIPT'], [900, 'skill_three', 'POSTGRES'], [1000, 'skill_four', 'GO']]
const buttons = BTN.map(([x, slot, sample], i) => `
<rect x="${x}" y="300" width="88" height="30" rx="3" fill="#3a3b38" stroke="#111" stroke-width="1"/>
<rect x="${x + 2}" y="302" width="84" height="12" rx="2" fill="#4a4b47" opacity="0.6"/>
<text x="${x + 44}" y="320" text-anchor="middle" font-family="${sans}" font-size="10" font-weight="700" letter-spacing="0.8" fill="${SILK}" data-slot="${slot}" data-max="10" data-case="upper">${sample}</text>
<circle cx="${x + 44}" cy="286" r="4" fill="#3b2a12"/>
<circle cx="${x + 44}" cy="286" r="4" fill="${AMBER}" opacity="0">
<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${f(i * 0.25)};${f(i * 0.25 + 0.001)};${f(i * 0.25 + 0.249)};${f(i * 0.25 + 0.25)};1" dur="8s" repeatCount="indefinite"/>
</circle>`).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Oscilloscope — a bench instrument whose amber trace morphs between waveforms">
<title>Oscilloscope</title>
<desc>A bench oscilloscope. The amber screen shows a graticule, a trace that morphs from sine to square to pulse to a ringing decay, and readouts along its edges; the front panel carries the maker's plate, three knobs, two inputs and four channel buttons.</desc>
<style>
.beam{animation:os-sweep 1.6s linear infinite}
@keyframes os-sweep{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@media (prefers-reduced-motion: reduce){.beam{animation:none;opacity:0}}
</style>
<defs>
<path id="os-trace" d="${sine}" pathLength="1"><animate attributeName="d" values="${D}" keyTimes="${KT}" dur="16s" repeatCount="indefinite"/></path>
<radialGradient id="os-crt" cx="0.5" cy="0.5" r="0.72">
<stop offset="0" stop-color="#1a1408"/><stop offset="0.7" stop-color="${SCREEN}"/><stop offset="1" stop-color="#050403"/>
</radialGradient>
<linearGradient id="os-glass" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#fff" stop-opacity="0.07"/><stop offset="0.35" stop-color="#fff" stop-opacity="0"/>
</linearGradient>
<radialGradient id="os-knob" cx="0.4" cy="0.35" r="0.7">
<stop offset="0" stop-color="#55564f"/><stop offset="1" stop-color="#1c1c1a"/>
</radialGradient>
<radialGradient id="os-cap" cx="0.4" cy="0.35" r="0.7">
<stop offset="0" stop-color="#6a6a63"/><stop offset="1" stop-color="#2a2a27"/>
</radialGradient>
<radialGradient id="os-bnc" cx="0.4" cy="0.35" r="0.7">
<stop offset="0" stop-color="#e8e6df"/><stop offset="1" stop-color="#7c7a72"/>
</radialGradient>
<filter id="os-glow" x="-10%" y="-30%" width="120%" height="160%">
<feGaussianBlur stdDeviation="4"/>
</filter>
<filter id="os-grain" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5"/>
<feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0"/>
</filter>
<clipPath id="os-screen"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" rx="14"/></clipPath>
</defs>

<rect width="1200" height="420" rx="12" fill="${PANEL}"/>
<rect width="1200" height="420" rx="12" filter="url(#os-grain)"/>
<rect x="1" y="1" width="1198" height="418" rx="11.5" fill="none" stroke="#464743" stroke-width="2"/>

<!-- screen -->
<rect x="${X0 - 18}" y="${Y0 - 18}" width="${X1 - X0 + 36}" height="${Y1 - Y0 + 36}" rx="22" fill="${BEZEL}"/>
<rect x="${X0 - 18}" y="${Y0 - 18}" width="${X1 - X0 + 36}" height="${Y1 - Y0 + 36}" rx="22" fill="none" stroke="#0a0a0a" stroke-width="2"/>
<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" rx="14" fill="url(#os-crt)"/>
<g clip-path="url(#os-screen)">
<path d="${grat}" stroke="${AMBER}" stroke-width="0.8" opacity="0.16"/>
<path d="${ticks}" stroke="${AMBER}" stroke-width="0.9" opacity="0.3"/>
<use href="#os-trace" fill="none" stroke="${AMBER}" stroke-width="7" opacity="0.3" filter="url(#os-glow)"/>
<use href="#os-trace" fill="none" stroke="${AMBER}" stroke-width="2" opacity="0.6"/>
<use class="beam" href="#os-trace" fill="none" stroke="#fff1d0" stroke-width="2.4" stroke-dasharray="0.12 0.88" stroke-linecap="round"/>
<g font-family="${mono}" font-size="12" fill="${AMBER}">
<text x="${X0 + 14}" y="${Y0 + 24}">CH1 <tspan data-slot="name" data-max="18" data-case="upper">JANE DOE</tspan></text>
<text x="${X1 - 14}" y="${Y0 + 24}" text-anchor="end" opacity="0.7">RUN  T'D</text>
<text x="${X0 + 14}" y="${Y1 - 14}" data-slot="readout_one" data-max="20" data-case="upper">SHIPPED 312</text>
<text x="${X0 + 200}" y="${Y1 - 14}" data-slot="readout_two" data-max="20" data-case="upper">UPTIME 9 YRS</text>
<text x="${X1 - 14}" y="${Y1 - 14}" text-anchor="end" data-slot="readout_three" data-max="18" data-case="upper">NOISE LOW</text>
</g>
<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="url(#os-glass)"/>
</g>

<!-- maker's plate -->
<text x="682" y="80" font-family="${sans}" font-size="28" font-weight="700" letter-spacing="0.5" fill="#efe9da" data-slot="name" data-max="18" data-case="upper">JANE DOE</text>
<text x="684" y="102" font-family="${mono}" font-size="10" letter-spacing="2" fill="${DIMSILK}" data-slot="model" data-max="44" data-case="upper">MODEL JD-2026 · SENIOR BACKEND ENGINEER</text>
<line x1="682" y1="118" x2="1166" y2="118" stroke="#46473f" stroke-width="1"/>

<!-- controls -->
${knob(724, 192, 26, -40, 'VOLTS/DIV', '5mV  ·  5V')}
${knob(836, 192, 26, 62, 'TIME/DIV', '1ns  ·  1s')}
${knob(948, 192, 26, 10, 'TRIGGER', 'LEVEL')}
<g>
<circle cx="1070" cy="172" r="15" fill="url(#os-bnc)"/><circle cx="1070" cy="172" r="6" fill="#151515"/>
<text x="1070" y="146" text-anchor="middle" font-family="${sans}" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="${SILK}">CH 1</text>
<circle cx="1134" cy="172" r="15" fill="url(#os-bnc)"/><circle cx="1134" cy="172" r="6" fill="#151515"/>
<text x="1134" y="146" text-anchor="middle" font-family="${sans}" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="${SILK}">CH 2</text>
<text x="1102" y="214" text-anchor="middle" font-family="${mono}" font-size="9" fill="${DIMSILK}">1MΩ  20pF</text>
</g>
${buttons}
<text x="1106" y="320" font-family="${sans}" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="${SILK}">INPUT</text>
<text x="682" y="378" font-family="${mono}" font-size="11" fill="${DIMSILK}" data-slot="tagline" data-max="56">calibrated against production, not staging</text>
</svg>
`
writeFileSync(OUT, svg)
console.log(OUT, svg.length)
