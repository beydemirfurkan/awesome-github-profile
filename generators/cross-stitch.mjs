// Cross-Stitch — a sampler on linen. Motifs are bitmaps rendered stitch by
// stitch; the motto and the signature are live text filled with a pattern of
// crosses, so whatever a reader types comes out embroidered.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/ephemera/cross-stitch.svg', import.meta.url)
const r1 = (n) => Math.round(n * 10) / 10

const LINEN = '#ece3cf', HOLE = '#d6cbb2'
const THREAD = { r: '#b2312c', g: '#3d6b46', b: '#2c4a7c', y: '#c8952c', k: '#3a2a22' }
const SHADE = { r: '#8c2220', g: '#2b5034', b: '#1f3760', y: '#a2741c', k: '#24180f' }
const C = 5 // stitch pitch

const MOTIFS = {
  house: ['.....r.....', '....rrr....', '...rrrrr...', '..rrrrrrr..', '.rrrrrrrrr.', '..kkkkkkk..', '..kybkybk..', '..kkkkkkk..', '..kbbky.k..', '..kbbky.k..', '..kkkkkkk..'],
  tree: ['.....g.....', '....ggg....', '...ggggg...', '..ggggggg..', '....ggg....', '...ggggg...', '..ggrgggg..', '.gggggggrg.', '.....k.....', '.....k.....', '....kkk....'],
  laptop: ['...........', '.kkkkkkkkk.', '.kbbbbbbbk.', '.kbyb.bbbk.', '.kbbbybbbk.', '.kbyb.bbbk.', '.kbbbbbbbk.', '.kkkkkkkkk.', 'kkkkkkkkkkk', '.kkkkkkkkk.', '...........'],
  heart: ['...........', '..rr...rr..', '.rrrr.rrrr.', '.rrrrrrrrr.', '.rrrrrrrrr.', '..rrrrrrr..', '...rrrrr...', '....rrr....', '.....r.....', '...........', '...........'],
  cup: ['...y.y.y...', '....y.y....', '...........', '.rrrrrrr...', '.ryyyyyrkk.', '.rrrrrrr.k.', '.rrrrrrr.k.', '.rrrrrrrkk.', '..rrrrr....', 'kkkkkkkkk..', '...........'],
  bird: ['...........', '......bb...', '.....bbby..', '....bbbb...', '.bbbbbbbb..', '..bbbbbbb..', '...bbbbb...', '....k..k...', '...........', 'gggggggggg.', '...........'],
  cat: ['k.......k..', 'kk.....kk..', 'kkkkkkkkk..', 'kkykkkykk..', 'kkkkkkkkk..', '.kkrkkkk...', '..kkkkk...k', '..kkkkkk.k.', '..kkkkkkkk.', '..kk..kk...', '...........'],
}

// one cross per cell: the under-leg in shade, the top leg in thread, as a real stitch is worked
const legs = {}
const stitch = (cx, cy, c) => {
  legs[c] ??= { under: '', over: '' }
  const x = cx * C, y = cy * C
  legs[c].under += `M${x + 1} ${y + C - 1}l3-3`
  legs[c].over += `M${x + 1} ${y + 1}l3 3`
}
const place = (bitmap, cx, cy, scale = 1) => bitmap.forEach((row, j) => [...row].forEach((ch, i) => {
  if (ch === '.') return
  for (let a = 0; a < scale; a++) for (let b = 0; b < scale; b++) stitch(cx + i * scale + a, cy + j * scale + b, ch)
}))

// motif row: seven motifs, doubled, evenly across the top
const order = ['house', 'tree', 'laptop', 'heart', 'cup', 'bird', 'cat']
const W = 240, H = 84
order.forEach((m, k) => place(MOTIFS[m], 14 + k * 31, 10, 2))

// border: a running zigzag and a dotted rule inside it, worked all round
for (let i = 4; i < W - 4; i++) {
  const zig = [0, 1, 2, 1][i % 4]
  stitch(i, 3 + zig, 'r'); stitch(i, H - 4 - zig, 'r')
  if (i % 2 === 0) { stitch(i, 8, 'g'); stitch(i, H - 9, 'g') }
}
for (let j = 4; j < H - 4; j++) {
  const zig = [0, 1, 2, 1][j % 4]
  stitch(3 + zig, j, 'r'); stitch(W - 4 - zig, j, 'r')
}
// a band of small diamonds under the motto
for (let i = 30; i < W - 30; i += 6) {
  for (const [dx, dy] of [[1, 0], [0, 1], [2, 1], [1, 2]]) stitch(i + dx, 54 + dy, 'b')
}

const stitches = Object.entries(legs).map(([c, l]) => `<path d="${l.under}" stroke="${SHADE[c]}"/><path d="${l.over}" stroke="${THREAD[c]}"/>`).join('\n')

const xpat = (id, size, color, shade) => `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse">
<path d="M${r1(size * 0.16)} ${r1(size * 0.84)}L${r1(size * 0.84)} ${r1(size * 0.16)}" stroke="${shade}" stroke-width="${r1(size * 0.3)}" stroke-linecap="round"/>
<path d="M${r1(size * 0.16)} ${r1(size * 0.16)}L${r1(size * 0.84)} ${r1(size * 0.84)}" stroke="${color}" stroke-width="${r1(size * 0.3)}" stroke-linecap="round"/>
</pattern>`

const block = `'Arial Black', 'Arial Bold', Gadget, 'Helvetica Neue', Arial, sans-serif`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Cross-Stitch — a sampler on linen with a stitched motto and signature">
<title>Cross-Stitch</title>
<desc>An embroidered sampler on linen. A red zigzag border runs all round; a row of stitched motifs crosses the top: a house, a tree, a laptop, a heart, a coffee cup, a bird and a cat. The motto is worked large in red crosses across the middle, a band of blue diamonds sits under it, and the signature and year are stitched along the foot, the needle still threaded at the end.</desc>
<style>
.thread{transform-origin:1046px 352px;animation:xs-sway 5s ease-in-out infinite alternate}
@keyframes xs-sway{to{transform:rotate(4deg)}}
@media (prefers-reduced-motion: reduce){.thread{animation:none}}
</style>
<defs>
<pattern id="xs-aida" width="${C}" height="${C}" patternUnits="userSpaceOnUse">
<rect width="${C}" height="${C}" fill="${LINEN}"/><circle cx="0" cy="0" r="0.75" fill="${HOLE}"/>
</pattern>
${xpat('xs-red', 4, THREAD.r, SHADE.r)}
${xpat('xs-ink', 3.4, THREAD.k, SHADE.k)}
<filter id="xs-weave" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.6 0.05" numOctaves="2" seed="8"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0 0.3  0 0 0 0.16 0"/>
</filter>
<filter id="xs-lift" x="-2%" y="-5%" width="104%" height="110%">
<feDropShadow dx="0.5" dy="0.7" stdDeviation="0.4" flood-color="#5a4630" flood-opacity="0.45"/>
</filter>
</defs>

<rect width="1200" height="420" fill="url(#xs-aida)"/>
<rect width="1200" height="420" filter="url(#xs-weave)"/>

<g fill="none" stroke-width="1.5" stroke-linecap="round" filter="url(#xs-lift)">
${stitches}
</g>

<!-- the motto and the signature: live text, embroidered by the fill -->
<g filter="url(#xs-lift)" text-anchor="middle" font-family="${block}" font-weight="900">
<text x="600" y="246" font-size="62" letter-spacing="3" fill="url(#xs-red)" data-slot="motto" data-max="20" data-case="upper">HOME SWEET LOCALHOST</text>
<text x="600" y="338" font-size="30" letter-spacing="4" fill="url(#xs-ink)">WROUGHT BY <tspan data-slot="name" data-max="16" data-case="upper">JANE DOE</tspan>  <tspan data-slot="year" data-max="4">2026</tspan></text>
</g>

<!-- the needle, still threaded -->
<path class="thread" d="M1046 352C1052 372 1030 384 1040 398" fill="none" stroke="${THREAD.r}" stroke-width="1.6" stroke-linecap="round"/>
<g transform="rotate(-38 1046 352)">
<path d="M1046 349.4h58l6 2.6-6 2.6h-58Z" fill="#b9bcbf" stroke="#7d8186" stroke-width="0.6"/>
<rect x="1050" y="350.8" width="9" height="2.4" rx="1.2" fill="${LINEN}"/>
</g>
</svg>
`
writeFileSync(OUT, svg)
console.log(String(OUT), svg.length)
