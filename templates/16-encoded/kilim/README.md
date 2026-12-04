# Kilim

<!-- BEGIN:preview -->
![Kilim](../../../assets/encoded/kilim.svg)
<!-- END:preview -->

> An Anatolian flat-woven kilim whose whole design — natural-dye palette, medallion motifs, border — is seeded by your name, with the name itself woven into the lower band. Every name weaves a different rug.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Advanced  
**External services:** none  
**Tags:** `encoded` `kilim` `textile` `generative` `self-hosted`
<!-- END:meta -->

## Preview

A slit-tapestry kilim on a dark floor, its warp ends tied in bunches at both ends. A patterned border runs round three hooked medallions of stepped diamonds, each with a traditional motif at its heart — göz, yıldız, elibelinde or koçboynuzu — and small eye motifs between them. The colours are natural dyes, with the faint banding of wool dyed in different batches. Your name is woven in capitals into the lower band, Turkish letters with their marks. A museum label beside the rug names the weaver, the place and date, and the motifs.

## Why this design

A kilim is the oldest encoding in this category: a vocabulary of motifs — the eye against harm, the star, the hands-on-hips figure for fertility, the ram's horn for strength — arranged by each weaver into something no one else would weave.

Here the arrangement comes from your name. A hash of it picks one of five natural-dye palettes, a centre motif for each medallion and one of three borders — *su yolu* (running water), *kurt izi* (wolf track) or a hooked border — and seeds the small motifs and the abrash, the tone shifts of hand-dyed wool. Type another name and the rug changes completely; type yours again and it comes back exactly.

The name is woven too, in a 5×7 alphabet with Turkish letters carrying their own marks — Ş, Ğ, Ü, İ — since a kilim with a name on it should be able to spell the name.

## Live showcase

![showcase](../../../assets/encoded/kilim.svg)

## Setup

1. Use the gallery or `fill`: the rug is woven from your name, so the downloaded asset alone is Jane Doe's rug.
2. Edit the label: place and date, and the note.
3. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Kilim template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema kilim` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill kilim --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/kilim.svg" alt="A kilim woven for {{name}}" width="100%" />
</p>

{{about}}

- **{{project_one_name}}** — {{project_one_desc}}
- **{{project_two_name}}** — {{project_two_desc}}
- **{{project_three_name}}** — {{project_three_desc}}

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — the seed of the whole design, woven into the rug and written on the label | `Jane Doe` | 16 chars |
| `{{about}}` | in the block below | A short paragraph | `Patterns are a vocabulary; I like the ones that have been in use for a thousand years.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{place}}` | inside the SVG | Place and date on the label | `Istanbul, 2026` | 16 chars |
| `{{note}}` | inside the SVG | Small italic note at the foot of the label | `pattern seeded by name` | 22 chars |
<!-- END:placeholders -->

## Customization Tips

- **The name is the design.** Spell it the way you want to see it woven — with or without a surname, with its Turkish letters — because every character changes the rug.
- **Use the Turkish locale for Turkish names** (`--locale tr`, or Türkçe in the gallery) so i weaves as İ, not I.
- **Twenty-six characters weave;** the band has room for no more.
- **Dyes:** madder `#9e2b25` · indigo `#22375a` · weld `#d3a033` · walnut `#4a3426` · undyed wool `#ece2c9`.

## Technical notes

The rug is a 160 × 63 grid of 6px cells — each a few weft rows — filled in layers: border bands with a repeating mark, guard lines, the medallions as concentric stepped diamonds (`|dx|/a + |dy|/b ≤ 1` on the grid gives the stepped edge for free) with hooks on the outer ring, the centre motifs as 9×9 bitmaps, then the inscription band. It is written as run-length rectangles, one path per dye, so a full rug is about 40KB; a weft-line pattern, wool noise and seeded abrash bands go over it.

The template's `meta.json` names [`generators/kilim.mjs`](../../../generators/kilim.mjs) as its generator: a pure module exporting `render(values, { locale })`. `fill` and the gallery call it before filling the text, so the artwork is recomputed from your values; `npm run check` fails if the committed asset is not exactly `render({})`.

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
