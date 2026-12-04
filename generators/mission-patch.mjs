// Mission Patch — an embroidered mission patch with a flight-suit name tape,
// a rocker and four qualification badges, on twill. Satin stitching is a
// pattern of fine parallel lines laid at a different angle per area; rim text
// runs on arcs whose direction is chosen so both arcs read upright.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/ephemera/mission-patch.svg', import.meta.url)
const f = (n) => Math.round(n * 10) / 10

const TWILL = '#1a2130', BODY = '#14295a', RIM = '#d6a12f', WHITE = '#f1eee4', RED = '#c9372b', SEA = '#2b68b5', LAND = '#3f8a4c', OLIVE = '#5d6140', TAN = '#e4d6a8'
const block = `'Arial Black', 'Arial Bold', Gadget, Arial, sans-serif`

const CX = 300, CY = 210, R = 178, RI = 140
const arc = (r, a0, a1, sweep) => {
  const p = (a) => `${f(CX + r * Math.cos((a * Math.PI) / 180))} ${f(CY + r * Math.sin((a * Math.PI) / 180))}`
  return `M${p(a0)}A${r} ${r} 0 0 ${sweep} ${p(a1)}`
}
// satin: fine lines in a lighter thread over a flat fill
const satin = (id, base, hi, angle, gap = 2.2) => `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})"><rect width="${gap}" height="${gap}" fill="${base}"/><rect width="${gap}" height="${f(gap * 0.45)}" fill="${hi}"/></pattern>`

let stars = ''
for (const [x, y, r] of [[226, 112, 2.4], [372, 104, 2], [404, 150, 2.6], [196, 160, 1.8], [250, 86, 1.6], [338, 130, 1.4], [420, 212, 1.6], [180, 214, 2]]) {
  stars += `<path d="M${x} ${f(y - r * 2)}L${f(x + r * 0.5)} ${f(y - r * 0.5)}L${f(x + r * 2)} ${y}L${f(x + r * 0.5)} ${f(y + r * 0.5)}L${x} ${f(y + r * 2)}L${f(x - r * 0.5)} ${f(y + r * 0.5)}L${f(x - r * 2)} ${y}L${f(x - r * 0.5)} ${f(y - r * 0.5)}Z"/>`
}

// rocker: a band between two concentric arcs, text on the middle arc
const RK = { cx: 860, cy: 402, r1: 236, r2: 196 }
const rk = (r, a0, a1, sweep) => {
  const p = (a) => `${f(RK.cx + r * Math.cos((a * Math.PI) / 180))} ${f(RK.cy + r * Math.sin((a * Math.PI) / 180))}`
  return { a: p(a0), b: p(a1), d: `M${p(a0)}A${r} ${r} 0 0 ${sweep} ${p(a1)}` }
}
const outer = rk(RK.r1, 226, 314, 1), inner = rk(RK.r2, 314, 226, 0)
const rockerShape = `${outer.d}L${inner.a}A${RK.r2} ${RK.r2} 0 0 0 ${inner.b}Z`

const badges = [['skill_one', 'RS', 680], ['skill_two', 'TS', 800], ['skill_three', 'SQL', 920], ['skill_four', 'K8S', 1040]]

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Mission Patch — an embroidered mission patch with a name tape, a rocker and qualification badges">
<title>Mission Patch</title>
<desc>On dark twill, a round embroidered patch: a gold satin rim lettered with the mission name over the top and the commander's name along the bottom, a navy field of stars, the curve of the Earth, an orbit and a small craft travelling it. To the right, a hook-and-loop name tape, an arched rocker with the role, and four round qualification badges.</desc>
<style>
.tw{animation:mp-tw 3.2s ease-in-out infinite alternate}
.tw2{animation:mp-tw 4.4s ease-in-out infinite alternate-reverse}
@keyframes mp-tw{to{opacity:0.35}}
@media (prefers-reduced-motion: reduce){.tw,.tw2{animation:none}.craft{display:none}}
</style>
<defs>
<pattern id="mp-twill" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="6" height="6" fill="${TWILL}"/><rect width="6" height="2" fill="#202839"/></pattern>
${satin('mp-rim', RIM, '#ecc153', 62)}
${satin('mp-body', BODY, '#1a3370', -20, 2.6)}
${satin('mp-sea', SEA, '#3a7cc8', 12)}
${satin('mp-land', LAND, '#53a160', -48)}
${satin('mp-tape', OLIVE, '#686c49', 90, 2.4)}
${satin('mp-tan', TAN, '#f3e9c6', 0, 1.8)}
${satin('mp-red', RED, '#dd4b3c', 35)}
${satin('mp-white', WHITE, '#ffffff', -35, 1.8)}
<clipPath id="mp-field"><circle cx="${CX}" cy="${CY}" r="${RI}"/></clipPath>
<path id="mp-top" d="${arc(149, 198, 342, 1)}"/>
<path id="mp-bottom" d="${arc(166, 160, 20, 0)}"/>
<path id="mp-rockertext" d="${rk(209, 226, 314, 1).d}"/>
<path id="mp-orbit" d="M${CX - 112} ${CY + 18}a112 34 -12 1 0 224 0a112 34 -12 1 0-224 0"/>
<filter id="mp-loop" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="5"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.11  0 0 0 0 0.13  0 0 0 0.9 0"/>
</filter>
<filter id="mp-raise" x="-5%" y="-5%" width="110%" height="110%">
<feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#000" flood-opacity="0.55"/>
</filter>
</defs>

<rect width="1200" height="420" fill="url(#mp-twill)"/>

<!-- the patch -->
<g filter="url(#mp-raise)">
<circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#mp-rim)"/>
<circle cx="${CX}" cy="${CY}" r="${R - 2}" fill="none" stroke="#8d6a1c" stroke-width="2" stroke-dasharray="1.5 2"/>
<circle cx="${CX}" cy="${CY}" r="${RI}" fill="url(#mp-body)" stroke="#8d6a1c" stroke-width="2"/>
</g>
<g clip-path="url(#mp-field)">
<g fill="url(#mp-white)" class="tw">${stars}</g>
<circle cx="${CX}" cy="${CY + 250}" r="190" fill="url(#mp-sea)"/>
<path d="M150 330C180 300 230 296 262 312S300 300 330 290S410 300 450 330V400H150Z" fill="url(#mp-land)"/>
<circle cx="${CX}" cy="${CY + 250}" r="190" fill="none" stroke="#9fd0ff" stroke-width="3" opacity="0.7"/>
<use href="#mp-orbit" fill="none" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 4"/>
<text x="${CX}" y="${CY - 26}" text-anchor="middle" font-family="${block}" font-size="40" fill="url(#mp-white)" stroke="#0d1d42" stroke-width="1" data-slot="callsign" data-max="7" data-case="upper">JD-26</text>
<g class="craft">
<path d="M-13 -4h16l9 4-9 4h-16l3-4Z" fill="url(#mp-white)"/><path d="M-6 -4l4-7h5l-3 7ZM-6 4l4 7h5l-3-7Z" fill="url(#mp-red)"/><path d="M-13 -3l-9 3 9 3Z" fill="#f4b33c"/>
<animateMotion dur="11s" repeatCount="indefinite" rotate="auto"><mpath href="#mp-orbit"/></animateMotion>
</g>
</g>
<g font-family="${block}" font-size="21" letter-spacing="2" fill="#14295a">
<text text-anchor="middle"><textPath href="#mp-top" startOffset="50%"><tspan data-slot="mission" data-max="18" data-case="upper">MISSION: SHIP IT</tspan></textPath></text>
<text text-anchor="middle"><textPath href="#mp-bottom" startOffset="50%"><tspan data-slot="commander" data-max="18" data-case="upper">CDR. JANE DOE</tspan></textPath></text>
</g>
<g fill="url(#mp-red)" stroke="#8d6a1c" stroke-width="0.8">
<circle cx="${f(CX + 159 * Math.cos(Math.PI * 0.03))}" cy="${f(CY + 159 * Math.sin(Math.PI * 0.03))}" r="6"/>
<circle cx="${f(CX - 159 * Math.cos(Math.PI * 0.03))}" cy="${f(CY + 159 * Math.sin(Math.PI * 0.03))}" r="6"/>
</g>

<!-- name tape on its hook-and-loop -->
<rect x="590" y="54" width="540" height="104" rx="10" fill="#0e131c" filter="url(#mp-loop)" opacity="0.7"/>
<g filter="url(#mp-raise)">
<rect x="602" y="64" width="516" height="84" rx="8" fill="url(#mp-tape)"/>
<rect x="608" y="70" width="504" height="72" rx="5" fill="none" stroke="#3c3f28" stroke-width="2" stroke-dasharray="3 2.5"/>
</g>
<text x="860" y="125" text-anchor="middle" font-family="${block}" font-size="48" letter-spacing="6" fill="url(#mp-tan)" stroke="#3c3f28" stroke-width="0.8" data-slot="name_tape" data-max="12" data-case="upper">J. DOE</text>

<!-- rocker with the role -->
<g filter="url(#mp-raise)">
<path d="${rockerShape}" fill="url(#mp-tape)"/>
</g>
<path d="${rockerShape}" fill="none" stroke="#3c3f28" stroke-width="2" stroke-dasharray="3 2.5" transform="translate(0 0)"/>
<text font-family="${block}" font-size="20" letter-spacing="3" fill="url(#mp-tan)" text-anchor="middle"><textPath href="#mp-rockertext" startOffset="50%"><tspan data-slot="role" data-max="20" data-case="upper">FLIGHT ENGINEER</tspan></textPath></text>

<!-- qualification badges -->
${badges.map(([slot, txt, x], i) => `<g filter="url(#mp-raise)"><circle cx="${x}" cy="330" r="44" fill="url(#mp-rim)"/><circle cx="${x}" cy="330" r="34" fill="url(#mp-body)" stroke="#8d6a1c" stroke-width="1.5"/></g>
<text x="${x}" y="339" text-anchor="middle" font-family="${block}" font-size="24" fill="url(#mp-white)" data-slot="${slot}" data-max="4" data-case="upper">${txt}</text>
<circle cx="${x}" cy="300" r="2.4" fill="${WHITE}" class="${i % 2 ? 'tw2' : 'tw'}"/>`).join('\n')}
</svg>
`
writeFileSync(OUT, svg)
console.log(String(OUT), svg.length)
