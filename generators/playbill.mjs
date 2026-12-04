// Playbill — a Victorian theatre bill in wood type. System fonts only, so the
// wood-type range comes from scaling: Impact stretched tall for the name,
// Arial Black stretched wide for the role, Georgia for the small print. Ink is
// mottled with a turbulence mask; the red forme is printed a hair out of
// register, as a two-pass job on a jobbing press would be.
import { writeFileSync } from 'node:fs'

const OUT = process.argv[2] ?? new URL('../assets/ephemera/playbill.svg', import.meta.url)

const STOCK = '#eec65c', INK = '#1d1712', RED = '#c3301d'
const tall = `Impact, 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Black', sans-serif`
const wide = `'Arial Black', 'Arial Bold', Gadget, Arial, sans-serif`
const serif = `Georgia, 'Times New Roman', serif`

const star = (x, y, r, fill) => {
  const pts = []
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; pts.push(`${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`) }
  return `<path d="M${pts.join('L')}Z" fill="${fill}"/>`
}
// Every display line is set to full measure with textLength, the way a
// compositor picked a wider or narrower face until the line filled the chase.
// a thick-thin rule with diamond terminals
const rule = (x1, x2, y, fill) => `<path d="M${x1} ${y}l8-5 8 5-8 5ZM${x2} ${y}l-8-5-8 5 8 5Z" fill="${fill}"/><rect x="${x1 + 20}" y="${y - 2.5}" width="${x2 - x1 - 40}" height="3.2" fill="${fill}"/><rect x="${x1 + 20}" y="${y + 2.6}" width="${x2 - x1 - 40}" height="0.9" fill="${fill}"/>`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Playbill — a Victorian theatre bill in wood type, starring the reader">
<title>Playbill</title>
<desc>A wood-type theatre bill printed in black and red on mustard stock. The venue line sits between stars at the top; the name is set enormous in tall condensed capitals; "in the role of" introduces the role in wide red capitals; three supporting acts follow between ornamental rules, and the small print runs along the foot.</desc>
<defs>
<filter id="pb-ink" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="12" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -22 14.6" result="holes"/>
<feComposite in="SourceGraphic" in2="holes" operator="in"/>
</filter>
<filter id="pb-stock" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="4" seed="3" result="blot"/>
<feColorMatrix in="blot" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.36  0 0 0 0 0.1  0 0 0 0.55 -0.2"/>
</filter>
<filter id="pb-fibre" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="6"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.05  0 0 0 0.2 0"/>
</filter>
</defs>

<rect width="1200" height="420" fill="${STOCK}"/>
<rect width="1200" height="420" filter="url(#pb-stock)"/>
<rect width="1200" height="420" filter="url(#pb-fibre)"/>

<!-- black forme -->
<g filter="url(#pb-ink)">
<rect x="16" y="16" width="1168" height="388" fill="none" stroke="${INK}" stroke-width="5"/>
<rect x="26" y="26" width="1148" height="368" fill="none" stroke="${INK}" stroke-width="1.2"/>
<text x="600" y="58" text-anchor="middle" font-family="${serif}" font-size="17" font-weight="700" letter-spacing="7" fill="${INK}" data-slot="venue" data-max="34" data-case="upper">THEATRE ROYAL, GITHUB</text>
<text transform="translate(600 178) scale(1 1.22)" text-anchor="middle" font-family="${tall}" font-size="98" textLength="700" lengthAdjust="spacingAndGlyphs" fill="${INK}" data-slot="name" data-max="16" data-case="upper">JANE DOE</text>
<text x="600" y="206" text-anchor="middle" font-family="${serif}" font-size="17" font-style="italic" fill="${INK}">in the celebrated role of</text>
${rule(150, 1050, 296, INK)}
<text x="600" y="330" text-anchor="middle" font-family="${serif}" font-size="12" font-weight="700" letter-spacing="5" fill="${INK}">SUPPORTED BY A COMPANY OF</text>
<g font-family="${serif}" font-size="24" font-weight="700" letter-spacing="1.5" fill="${INK}" text-anchor="middle">
<text x="330" y="364" data-slot="act_one" data-max="16" data-case="upper">TIDY-SQL</text>
<text x="600" y="364" data-slot="act_two" data-max="16" data-case="upper">VAPOR</text>
<text x="870" y="364" data-slot="act_three" data-max="16" data-case="upper">UI-KIT</text>
</g>
<text x="600" y="388" text-anchor="middle" font-family="${serif}" font-size="11.5" font-style="italic" fill="${INK}" data-slot="small_print" data-max="80">Curtain at nine sharp. Admission, one star. No refunds on merged pull requests.</text>
</g>

<!-- red forme, a hair out of register -->
<g filter="url(#pb-ink)" transform="translate(1.6 -1.1)">
${star(96, 70, 12, RED)}${star(1104, 70, 12, RED)}${star(96, 214, 9, RED)}${star(1104, 214, 9, RED)}
${star(465, 364, 7, RED)}${star(735, 364, 7, RED)}
<text x="600" y="270" text-anchor="middle" font-family="${wide}" font-size="50" textLength="800" lengthAdjust="spacingAndGlyphs" font-weight="900" fill="${RED}" data-slot="role" data-max="22" data-case="upper">THE ENGINEER</text>
<text x="96" y="132" text-anchor="middle" font-family="${wide}" font-size="19" font-weight="900" fill="${RED}" transform="rotate(-8 96 132)">ONE</text>
<text x="96" y="156" text-anchor="middle" font-family="${wide}" font-size="19" font-weight="900" fill="${RED}" transform="rotate(-8 96 156)">SEASON</text>
<text x="96" y="180" text-anchor="middle" font-family="${wide}" font-size="19" font-weight="900" fill="${RED}" transform="rotate(-8 96 180)">ONLY</text>
<text x="1104" y="132" text-anchor="middle" font-family="${wide}" font-size="19" font-weight="900" fill="${RED}" transform="rotate(8 1104 132)">NIGHTLY</text>
<text x="1104" y="156" text-anchor="middle" font-family="${wide}" font-size="19" font-weight="900" fill="${RED}" transform="rotate(8 1104 156)">AT</text>
<text x="1104" y="180" text-anchor="middle" font-family="${wide}" font-size="19" font-weight="900" fill="${RED}" transform="rotate(8 1104 180)">NINE</text>
</g>
</svg>
`
writeFileSync(OUT, svg)
console.log(String(OUT), svg.length)
