# Tech Sphere

<!-- BEGIN:preview -->
![Tech Sphere](../../../assets/3d-immersive/tech-sphere.svg)
<!-- END:preview -->

> An actual rotating 3D-look sphere built from intersecting ellipses, with eight tech tokens that orbit on a counter-rotating layer to stay readable. Self-hosted SVG.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Advanced  
**External services:** none  
**Tags:** `3d` `orbit` `stack` `self-hosted`
<!-- END:meta -->

## Preview

A shaded sphere on a near-black field, wrapped in ellipse latitudes that rotate one way while your stack labels orbit the other way at the same rate — so the sphere turns and the type stays upright. A pulsing node marks the centre; a short tier list sits to the left.

## Why this design

A stack list is easy. A stack list that reads as an object in space is not. The sphere is a `<radialGradient>` with a specular highlight and a rim light, wrapped in **two counter-rotating groups**: ellipse latitudes spinning one way, tech tokens spinning the other way at the same rate.

The counter-rotation is the whole trick. Rotating both keeps the sensation of a turning sphere while the labels never go upside down — which is why both `dur` values have to match exactly.

## Live showcase

![showcase](../../../assets/3d-immersive/tech-sphere.svg)

## Setup

1. Download [`tech-sphere.svg`](../../../assets/3d-immersive/tech-sphere.svg) into `./assets/tech-sphere.svg` of your profile repo.
2. Open in any text editor.
3. Edit:
   - **Side panel** — name (`Jane Doe`), role line, the four-line bio, and the three tier rows (`STABLE / TRUSTED / EXPLORING`).
   - **Tech tokens** — find the eight `<text>` elements inside the counter-rotating group; replace `react`, `ts`, `webgl`, `node`, `rust`, `go`, `css`, and the italic `// learning` placeholder.
4. Optional: change the `dur="22s"` rotation speed. Slower (32s) = stately. Faster (16s) = hyperactive.
5. Commit. Done.

## Copy & Customize (paste into README.md)

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Tech Sphere template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema tech-sphere` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill tech-sphere --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/tech-sphere.svg" alt="{{name}} — orbital toolbelt" width="100%" />
</p>

### why this orbit

{{orbit_explanation_paragraph}}

### what's at the center this week

> {{learning_focus}}

— [{{website}}]({{website_url}}) · [@{{twitter}}](https://twitter.com/{{twitter}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — also set in the SVG side panel | `Jane Doe` | 12 chars |
| `{{role}}` | inside the SVG | Role line under the name (drawn upper-case) | `Frontend engineer · Motion · 3D` | 37 chars |
| `{{orbit_outer_*}}` | inside the SVG | Labels on the outer (longest-used) ring: orbit_outer_one … orbit_outer_three. Positions are fixed and the room differs per position — put the longest name where maxChars allows | `react` | 4 chars |
| `{{orbit_middle_*}}` | inside the SVG | Labels on the middle ring: orbit_middle_one, orbit_middle_two — short names only | `go` | 3 chars |
| `{{orbit_inner_*}}` | inside the SVG | Labels on the inner (newest) ring: orbit_inner_one, orbit_inner_two | `rust` | 9 chars |
| `{{ring_*}}` | inside the SVG | The ring legend beside the sphere: ring_outer, ring_middle, ring_inner — list the same tools as the orbit labels, "a · b · c" | `react · ts · node` | 34 chars |
| `{{bio_line_*}}` | inside the SVG | Four lines of side-panel copy: bio_line_one … bio_line_four | `Seven tools in one orbit. The wider the` | 55 chars |
| `{{email}}` | inside the SVG | Email in the bottom register (drawn upper-case) | `hello@jane.dev` | 21 chars |
| `{{orbit_explanation_paragraph}}` | in the block below | 1–2 sentences explaining your stack philosophy | `Eight tools, one orbit...` | — |
| `{{learning_focus}}` | in the block below | One sentence — what you're learning now | `rust shaders for the type observatory` | — |
| `{{website}}` | in the block below | Domain — also set, upper-cased, in the SVG bottom register | `jane.dev` | 16 chars |
| `{{website_url}}` | in the block below | URL | `https://jane.dev` | — |
| `{{twitter}}` | in the block below | Twitter handle without @ — also set, upper-cased, in the SVG bottom register | `janedoe` | 15 chars |
<!-- END:placeholders -->

## Customization Tips

- **Eight tokens, max ten.** Below six the orbit looks empty; above ten it becomes a word cloud. Eight is the rhythm.
- **Counter-rotation is the soul.** The latitudes rotate `0 → 360` over 22s; the tokens rotate `0 → -360` over 22s. Same speed, opposite direction = labels stay upright. **Both `dur` values must match exactly** — even 22.1 vs 22.0 will cause the labels to slowly drift over minutes.
- **Tier the tokens by color.** Cyan (`#5cffd9`) for stable/trusted, violet (`#a78bfa`) for exploring/new. Mixing colors arbitrarily kills the meaning.
- **The center pulse is the focal anchor.** A single warm-cream dot pulsing on the same beat as the halo creates a visual heartbeat at the center of the sphere. Removing it makes the sphere feel hollow.
- **Don't fill the sphere with a solid color.** The radial gradient (`#1a2a52 → #0a0f24 → #040614`) is what gives it 3D shading. Flat fills look like a CD label.
- **Pair with a single sentence** explaining what's at the center this week. The orbit metaphor only lands if you say what you're orbiting *toward*.
- **Cost.** Two `animateTransform` rotations, three `<animate>` elements and a single blur. Transforms are the cheapest thing SVG animates, which is why this one stays light despite looking like the most expensive template here.

## Technical notes

The counter-rotation pair:

```svg
<!-- Latitudes rotating clockwise -->
<g>
  <animateTransform attributeName="transform" type="rotate"
                    from="0" to="360" dur="22s" repeatCount="indefinite"/>
  <ellipse rx="160" ry="60" .../>
  <ellipse rx="160" ry="60" transform="rotate(60)" .../>
  ...
</g>

<!-- Tokens rotating counter-clockwise at the same rate -->
<g>
  <animateTransform attributeName="transform" type="rotate"
                    from="0" to="-360" dur="22s" repeatCount="indefinite"/>
  <g transform="translate(-130,-30)"><text>react</text></g>
  ...
</g>
```

Both groups rotate around the SVG origin at `(0,0)` of the inner coordinate system, which we placed at the sphere's center via `transform="translate(840,210)"` on the outer wrapper. This is the only way to get true rotation-around-center without complex `transform-origin` workarounds.

The sphere shading uses three radial gradients stacked: `ts-sphere` (base shading), `ts-shine` (specular highlight off-center top-left), `ts-rim` as a stroke (rim light). Together they read as one lit object.

## Credits

- Self-hosted SVG. SMIL `<animateTransform>` (W3C SVG 1.1).
- Sphere shading conventions adapted from technical illustration practice.
- CC0 — copy, modify, ship.
