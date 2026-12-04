// Sheet Music — an engraved score whose melody spells the reader's name.
// The French musical cryptogram maps the alphabet onto the seven note names
// (A–G, then H–N, O–U, V–Z again), the way Bach signed B-A-C-H and Ravel
// wrote a minuet on HAYDN.
//
// The module is pure: meta.json names it as the template's generator, so the
// fill CLI and the gallery call render(values) to re-encode the melody from
// the reader's own name before the text slots are filled.
//
//   node generators/sheet-music.mjs [out.svg] [--name "Jane Doe"]

const f = (n) => Math.round(n * 10) / 10

export function render(values = {}) {
const nameArg = String(values.name ?? 'Jane Doe')
const PAPER = '#f6f3ea', INK = '#191714', DIM = '#6f685c', ACCENT = '#b3261e'
const serif = `Georgia, 'Times New Roman', serif`

// ---- cryptogram: letters to diatonic pitches, octave chosen for a singable line
const NAMES = 'CDEFGAB'
const letters = [...nameArg.toUpperCase().normalize('NFD').replace(/[^A-Z]/g, '')]
const pitchName = (ch) => 'ABCDEFG'[(ch.charCodeAt(0) - 65) % 7]
let prev = 34 // B4
const melody = letters.map((ch) => {
  const idx = NAMES.indexOf(pitchName(ch))
  let best = null
  for (let oct = 3; oct <= 6; oct++) {
    const dn = oct * 7 + idx
    if (dn < 29 || dn > 39) continue // D4 … G5
    if (best === null || Math.abs(dn - prev) < Math.abs(best - prev)) best = dn
  }
  prev = best
  return { dn: best, ch }
})

// ---- staff geometry
const TOP = 168, SP = 10 // treble top line F5
const trebleY = (dn) => TOP + 40 - 5 * (dn - 30) // E4 on the bottom line
const BTOP = 258
const bassY = (dn) => BTOP + 40 - 5 * (dn - 18) // G2 on the bottom line
const X0 = 60, X1 = 1150, BAR0 = 168
const BARS = 4, BW = (X1 - BAR0) / BARS

let staffLines = ''
for (let i = 0; i < 5; i++) staffLines += `M${X0} ${TOP + i * SP}H${X1}M${X0} ${BTOP + i * SP}H${X1}`
let barlines = `M${X0} ${TOP}V${BTOP + 40}`
for (let b = 1; b <= BARS; b++) {
  const x = BAR0 + b * BW
  barlines += b === BARS ? `M${f(x - 6)} ${TOP}V${BTOP + 40}` : `M${f(x)} ${TOP}V${BTOP + 40}`
}

// ---- notes: each bar is two crotchets and four quavers (4/4); the name motif
// runs through them and climbs a step on every repetition, a sequence
const RHYTHM = [[0, 'q'], [2, 'q'], [4, 'e'], [5, 'e'], [6, 'e'], [7, 'e']]
const notes = []
for (let i = 0; i < BARS * RHYTHM.length; i++) {
  const m = melody[i % melody.length]
  const lift = Math.floor(i / melody.length)
  const dn = Math.min(39, m.dn + lift)
  const bar = Math.floor(i / RHYTHM.length), [beat, len] = RHYTHM[i % RHYTHM.length]
  const x = BAR0 + bar * BW + 30 + beat * ((BW - 44) / 8)
  notes.push({ x, y: trebleY(dn), dn, ch: m.ch, i, len })
}

let heads = '', stems = '', beams = '', ledgers = '', letterMarks = ''
const head = (x, y, open = false, cls = '') => `<ellipse class="${cls}" cx="${f(x)}" cy="${f(y)}" rx="6.4" ry="4.6" transform="rotate(-22 ${f(x)} ${f(y)})"${open ? ` fill="${PAPER}" stroke="${INK}" stroke-width="1.8"` : ''}/>`
const groups = []
for (let i = 0; i < notes.length; i++) {
  if (notes[i].len === 'q') groups.push([notes[i]])
  else { groups.push([notes[i], notes[i + 1]]); i++ }
}
for (const g of groups) {
  const up = g.reduce((s, n) => s + n.dn, 0) / g.length < 34
  const ends = g.map((n) => ({ x: up ? n.x + 5.8 : n.x - 5.8, y: up ? n.y - 1.5 : n.y + 1.5 }))
  const tip = up ? Math.min(...g.map((n) => n.y)) - 32 : Math.max(...g.map((n) => n.y)) + 32
  g.forEach((n, j) => { stems += `M${f(ends[j].x)} ${f(ends[j].y)}V${f(tip)}` })
  if (g.length === 2) beams += `M${f(ends[0].x)} ${f(tip - (up ? 0 : 4.5))}H${f(ends[1].x)}v4.5H${f(ends[0].x)}Z`
}
notes.forEach((n) => {
  heads += head(n.x, n.y, false, `n${n.i}`)
  if (n.dn <= 28) ledgers += `M${f(n.x - 10)} ${trebleY(28)}h20`
  if (n.dn >= 40) ledgers += `M${f(n.x - 10)} ${trebleY(40)}h20`
  letterMarks += `<text x="${f(n.x)}" y="${TOP - 20}" text-anchor="middle">${n.ch}</text>`
})

// bass: open half-note fifths, two per bar
const BASS = [[21, 25], [19, 23], [22, 26], [18, 22], [21, 25], [19, 23], [17, 21], [21, 25]]
let bass = ''
BASS.forEach(([a, b], i) => {
  const bar = Math.floor(i / 2), k = i % 2
  const x = BAR0 + bar * BW + 40 + k * (BW / 2)
  bass += head(x, bassY(a), true) + head(x, bassY(b), true)
  bass += `<path d="M${f(x - 5.8)} ${f(bassY(a) + 1.5)}V${f(bassY(a) + 34)}" stroke="${INK}" stroke-width="1.3"/>`
  if (a <= 16) bass += `<path d="M${f(x - 10)} ${bassY(16)}h20" stroke="${INK}" stroke-width="1.2"/>`
})

const TREBLE = 'M92 212C85 212 82 203 89 199C97 195 105 202 103 210C100 220 82 222 76 210C70 196 84 184 97 174C108 165 106 147 99 147C92 147 88 158 91 176L97 224C99 235 87 238 83 230'
const BASSCLEF = `M70 ${BTOP + 10}C74 ${BTOP - 2} 96 ${BTOP - 2} 96 ${BTOP + 13}C96 ${BTOP + 26} 84 ${BTOP + 34} 70 ${BTOP + 40}`

const dur = 9
const perNote = (dur * 0.8) / notes.length

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Sheet Music — an engraved score whose melody spells the composer's name">
<title>Sheet Music</title>
<desc>An engraved page of music: a dedication, a title and subtitle, a tempo marking and the composer's name, then a grand staff of four bars. The treble melody is the composer's name in the French musical cryptogram, each note marked with its letter above the staff; a red playhead sweeps the bars and each note lights as it is played.</desc>
<style>
.ph{animation:sm-play ${dur}s linear infinite}
@keyframes sm-play{from{transform:translateX(0)}80%{transform:translateX(${f(X1 - BAR0 - 12)}px);opacity:1}81%,100%{opacity:0;transform:translateX(${f(X1 - BAR0 - 12)}px)}}
${notes.map((n) => `.n${n.i}{animation:sm-hit ${dur}s linear infinite;animation-delay:${f(((n.x - BAR0) / (X1 - BAR0 - 12)) * dur * 0.8 - 0.1)}s}`).join('\n')}
@keyframes sm-hit{0%,4%{fill:${ACCENT}}6%,100%{fill:${INK}}}
@media (prefers-reduced-motion: reduce){.ph{display:none}${notes.map((n) => `.n${n.i}`).join(',')}{animation:none}}
</style>
<defs>
<filter id="sm-paper" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="21"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0.1 0"/>
</filter>
</defs>
<rect width="1200" height="420" fill="${PAPER}"/>
<rect width="1200" height="420" filter="url(#sm-paper)"/>

<!-- heading -->
<text x="60" y="44" font-family="${serif}" font-size="13" font-style="italic" fill="${DIM}" data-slot="dedication" data-max="48">for everyone who reviewed my code</text>
<text x="600" y="62" text-anchor="middle" font-family="${serif}" font-size="30" fill="${INK}" data-slot="title" data-max="30">Opus 12 in C major</text>
<text x="600" y="88" text-anchor="middle" font-family="${serif}" font-size="12" letter-spacing="3.2" fill="${DIM}" data-slot="subtitle" data-max="40" data-case="upper">FOR KEYBOARD AND COFFEE</text>
<text x="60" y="118" font-family="${serif}" font-size="16" font-weight="700" fill="${INK}" data-slot="tempo" data-max="26">Allegro, ma non troppo</text>
<text x="1150" y="44" text-anchor="end" font-family="${serif}" font-size="17" fill="${INK}" data-slot="name" data-max="24">Jane Doe</text>
<text x="1150" y="62" text-anchor="end" font-family="${serif}" font-size="11.5" font-style="italic" fill="${DIM}" data-slot="composer_note" data-max="30">b. 2016, still writing</text>

<!-- staves -->
<path d="${staffLines}" stroke="${INK}" stroke-width="1"/>
<path d="${barlines}" stroke="${INK}" stroke-width="1.3"/>
<rect x="${X1 - 3}" y="${TOP}" width="4" height="${BTOP + 40 - TOP}" fill="${INK}"/>
<path d="M54 ${TOP}C40 ${TOP + 20} 58 ${(TOP + BTOP + 40) / 2 - 18} 44 ${(TOP + BTOP + 40) / 2}C58 ${(TOP + BTOP + 40) / 2 + 18} 40 ${BTOP + 20} 54 ${BTOP + 40}" fill="none" stroke="${INK}" stroke-width="3"/>
<path d="${TREBLE}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" transform="translate(0 -12)"/>
<circle cx="85" cy="${230 - 12}" r="3.6" fill="${INK}"/>
<path d="${BASSCLEF}" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
<circle cx="72" cy="${BTOP + 10}" r="4.2" fill="${INK}"/><circle cx="104" cy="${BTOP + 5}" r="2.4" fill="${INK}"/><circle cx="104" cy="${BTOP + 15}" r="2.4" fill="${INK}"/>
<g font-family="${serif}" font-size="25" font-weight="700" fill="${INK}" text-anchor="middle">
<text x="136" y="${TOP + 18}">4</text><text x="136" y="${TOP + 38}">4</text>
<text x="136" y="${BTOP + 18}">4</text><text x="136" y="${BTOP + 38}">4</text>
</g>

<!-- the name, spelled out -->
<g font-family="${serif}" font-size="11" font-style="italic" fill="${ACCENT}">${letterMarks}</g>
<path d="${ledgers}" stroke="${INK}" stroke-width="1.2"/>
<path d="${stems}" stroke="${INK}" stroke-width="1.3"/>
<path d="${beams}" fill="${INK}"/>
<g fill="${INK}">${heads}</g>
${bass}
<text x="${BAR0 + 10}" y="${(TOP + 40 + BTOP) / 2 + 6}" font-family="${serif}" font-size="17" font-weight="700" font-style="italic" fill="${INK}">mf</text>
<path d="M${BAR0 + 2 * BW + 20} ${(TOP + 40 + BTOP) / 2 + 2}l120 -7M${BAR0 + 2 * BW + 20} ${(TOP + 40 + BTOP) / 2 + 2}l120 7" stroke="${INK}" stroke-width="1.1" fill="none"/>

<!-- playhead -->
<g class="ph"><rect x="${BAR0 + 6}" y="${TOP - 8}" width="2" height="${BTOP + 56 - TOP}" fill="${ACCENT}" opacity="0.75"/></g>

<!-- foot -->
<text x="60" y="396" font-family="${serif}" font-size="11" fill="${DIM}">The melody is the name in the French musical cryptogram.</text>
<text x="1150" y="396" text-anchor="end" font-family="${serif}" font-size="11" fill="${DIM}" data-slot="footer" data-max="60">© 2026 Jane Doe. All rights reserved, all forks welcome.</text>
</svg>
`
return svg
}

// Run directly: write the default asset (or a given path) for a given name.
if (globalThis.process?.argv?.[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const { writeFileSync } = await import('node:fs')
  const args = process.argv.slice(2)
  const name = args.includes('--name') ? args[args.indexOf('--name') + 1] : undefined
  const out = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--name') ?? new URL('../assets/ephemera/sheet-music.svg', import.meta.url)
  const svg = render(name ? { name } : {})
  writeFileSync(out, svg)
  console.log(String(out), svg.length)
}
