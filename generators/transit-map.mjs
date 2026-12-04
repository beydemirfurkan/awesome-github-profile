// Transit Map — a career drawn as a night-service network diagram:
// octilinear lines, tick stations, interchanges as linked white capsules,
// one train running the trunk line.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/found-objects/transit-map.svg', import.meta.url)
const GROUND = '#14171c'
const WATER = '#1a2330'
const INK = '#f2f2ee'
const DIM = '#8b93a1'
const RED = '#e5322d', BLUE = '#2f80d8', YEL = '#f5b700'

const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`
const mono = `ui-monospace, Menlo, Consolas, monospace`

const RED_D = 'M40 300H300L360 240H700L760 300H1000L1060 240H1170'
const YEL_D = 'M880 300V160L930 110H1080'

// station tick: a short bar off the line, Vignelli style
const tick = (x, y, dx, dy, color) => `<path d="M${x} ${y}l${dx} ${dy}" stroke="${color}" stroke-width="7" stroke-linecap="butt"/>`
const stop = (x, y) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${INK}" stroke="${GROUND}" stroke-width="3"/>`

const label = (x, y, anchor, slot, max, sample, extra = '') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${sans}" font-size="14" font-weight="700" fill="${INK}" data-slot="${slot}" data-max="${max}"${extra}>${sample}</text>`
const year = (x, y, anchor, slot, sample) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${mono}" font-size="10" letter-spacing="1" fill="${DIM}" data-slot="${slot}" data-max="9">${sample}</text>`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Transit Map — a career drawn as a night-service network diagram">
<title>Transit Map</title>
<desc>A dark network diagram. The red line runs through five career stations, the blue line through open-source work, the yellow line through side projects; interchanges are white capsules, and a train runs the red line.</desc>
<style>
.here{transform-origin:1120px 240px;animation:tm-ping 2.4s ease-out infinite}
@keyframes tm-ping{from{transform:scale(0.6);opacity:0.9}to{transform:scale(2.4);opacity:0}}
@media (prefers-reduced-motion: reduce){.here{animation:none;opacity:0}.train{display:none}}
</style>
<defs>
<path id="tm-red" d="${RED_D}"/>
</defs>

<rect width="1200" height="420" fill="${GROUND}"/>
<!-- water: one strait, drawn on the same 45° grammar as the lines -->
<g fill="#3a5272" opacity="0.3">
<path d="M190 420L330 280V0H400V300L280 420Z"/>
<path d="M1200 0H1110L1180 70V140L1200 160Z"/>
</g>

<!-- fare zone: a dashed boundary, the one bit of furniture every network map has -->
<rect x="500" y="34" width="560" height="356" rx="70" fill="none" stroke="#9aa3b2" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.3"/>
<text x="1050" y="380" text-anchor="end" font-family="${mono}" font-size="10" letter-spacing="2" fill="#4c5564">ZONE 1</text>
<text x="1080" y="380" font-family="${mono}" font-size="10" letter-spacing="2" fill="#4c5564">ZONE 2</text>

<!-- title block -->
<text x="44" y="70" font-family="${sans}" font-size="30" font-weight="700" fill="${INK}" data-slot="name" data-max="16">Jane Doe</text>
<text x="44" y="94" font-family="${sans}" font-size="12.5" fill="${DIM}" data-slot="tagline" data-max="30">Network map, 2016 to now</text>
<g font-family="${sans}" font-size="12" fill="${INK}">
<circle cx="53" cy="121" r="9" fill="${RED}"/><text x="53" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="${GROUND}">1</text><text x="72" y="125" data-slot="line_one" data-max="22">Career</text>
<circle cx="53" cy="143" r="9" fill="${BLUE}"/><text x="53" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="${GROUND}">2</text><text x="72" y="147" data-slot="line_two" data-max="22">Open source</text>
<circle cx="53" cy="165" r="9" fill="${YEL}"/><text x="53" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="${GROUND}">3</text><text x="72" y="169" data-slot="line_three" data-max="22">Side projects</text>
</g>

<!-- lines -->
<g fill="none" stroke-width="7" stroke-linejoin="round">
<!-- the blue line in three runs, so no label sits inside one huge bounding box -->
<g stroke="${BLUE}" stroke-linecap="round"><path d="M430 72H500L560 132"/><path d="M560 132V330"/><path d="M560 330L610 380H700"/></g>
<path d="${YEL_D}" stroke="${YEL}"/>
<path d="${RED_D}" stroke="${RED}"/>
</g>

<!-- red: career -->
${tick(120, 300, 0, 11, RED)}
${label(120, 330, 'middle', 'career_one_name', 16, 'Bootcamp')}
${year(120, 345, 'middle', 'career_one_year', '2016')}
${tick(410, 240, 0, -11, RED)}
${label(410, 216, 'middle', 'career_two_name', 14, 'Agency')}
${year(410, 201, 'middle', 'career_two_year', '2018')}
${tick(660, 240, 0, -11, RED)}
${label(660, 216, 'middle', 'career_three_name', 16, 'Fintech')}
${year(660, 201, 'middle', 'career_three_year', '2020')}
${label(880, 330, 'middle', 'career_four_name', 16, 'Scale-up')}
${year(880, 345, 'middle', 'career_four_year', '2022')}
${label(1150, 204, 'end', 'career_five_name', 16, 'Staff, Acme')}
${year(1150, 189, 'end', 'career_five_year', 'now')}

<!-- blue: open source -->
${tick(430, 72, 0, -11, BLUE)}
${label(430, 50, 'middle', 'oss_one_name', 16, 'first PR')}
${tick(560, 290, 11, 0, BLUE)}
${label(582, 295, 'start', 'oss_two_name', 22, 'maintainer, ui-kit')}
${label(712, 385, 'start', 'oss_three_name', 18, 'core team, vite')}
<path d="M700 372v16" stroke="${BLUE}" stroke-width="7"/>

<!-- yellow: side projects -->
${tick(880, 210, -11, 0, YEL)}
${label(858, 215, 'end', 'side_one_name', 16, 'a game jam')}
${tick(1000, 110, 0, -11, YEL)}
${label(1000, 88, 'middle', 'side_two_name', 14, 'a font')}
<path d="M1080 102v16" stroke="${YEL}" stroke-width="7"/>
${label(1080, 88, 'middle', 'side_three_name', 12, 'this map')}

<!-- interchanges: white capsules -->
<rect x="547" y="227" width="26" height="26" rx="13" fill="${INK}" stroke="${GROUND}" stroke-width="3"/>
<rect x="867" y="287" width="26" height="26" rx="13" fill="${INK}" stroke="${GROUND}" stroke-width="3"/>
${stop(560, 240)}${stop(880, 300)}
<text x="545" y="216" text-anchor="end" font-family="${sans}" font-size="14" font-weight="700" fill="${INK}" data-slot="interchange" data-max="12">Hackathon</text>

<!-- you are here -->
<circle class="here" cx="1120" cy="240" r="10" fill="none" stroke="${INK}" stroke-width="2"/>
<circle cx="1120" cy="240" r="9" fill="${INK}" stroke="${RED}" stroke-width="4"/>

<!-- the train -->
<g class="train">
<rect x="-15" y="-6" width="30" height="12" rx="6" fill="${INK}"/>
<rect x="6" y="-3" width="6" height="6" rx="2" fill="${RED}"/>
<animateMotion dur="16s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear"><mpath href="#tm-red"/></animateMotion>
</g>
</svg>
`
writeFileSync(OUT, svg)
console.log(OUT, svg.length)
