# Braille

<!-- BEGIN:preview -->
![Braille](../../../assets/encoded/braille.svg)
<!-- END:preview -->

> Your name and a line about you embossed in grade 1 braille on heavy paper, lit by a slowly moving light — the dots are computed from your text, and the shading is real lighting, not a drawing of it.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Intermediate  
**External services:** none  
**Tags:** `encoded` `braille` `emboss` `minimal` `self-hosted`
<!-- END:meta -->

## Preview

Off-white paper with a fine fibre. Your name is embossed in large braille cells, its print set quietly beneath; a line about you follows in smaller cells with its print in italics. On the right, the first letter of your name stands alone as one giant cell, its unraised positions traced faintly. A light circles slowly overhead, so the highlights and shadows travel around every dot.

## Why this design

Everything else in this collection asks to be looked at. This one is about touch, and it is the quietest template here on purpose: one colour, no ink to speak of, and all the interest in the relief.

The relief is computed. The dots are a height map — their alpha, blurred — fed to `feDiffuseLighting` and `feSpecularLighting` under a distant light whose azimuth is animated. Flat paper comes out its own colour, slopes facing the light come out bright, slopes facing away fall into shadow, and as the light turns, the shadows move.

The braille is real uncontracted (grade 1) English braille, with capital signs, the number sign and punctuation, generated from your text.

## Live showcase

![showcase](../../../assets/encoded/braille.svg)

## Setup

1. Download [`braille.svg`](../../../assets/encoded/braille.svg) — or better, use the gallery or `fill`, which re-emboss the dots from your name and line.
2. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Braille template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema braille` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill braille --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/braille.svg" alt="{{name}} — {{tagline}}, in braille" width="100%" />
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
| `{{name}}` | in the block below | Display name — embossed in large braille and printed beneath | `Jane Doe` | 15 chars |
| `{{tagline}}` | in the block below | A line about you — embossed in smaller braille and printed beneath | `builds quiet, sturdy software` | 40 chars |
| `{{about}}` | in the block below | A short paragraph | `Accessibility is the default, not the feature.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{footnote}}` | inside the SVG | Small line at the foot, upper-cased | `Grade 1 braille · run a finger across the screen` | 60 chars |
<!-- END:placeholders -->

## Customization Tips

- **This is uncontracted English braille.** Accented letters are embossed as their plain letter (ş as s); real Turkish braille has its own cells for them, so do not present this as a Turkish transcription.
- **Short is better.** Braille is large: about fifteen characters of name and forty of line fit the paper.
- **Do not add colour.** The whole effect is the light on one surface.
- **Palette:** paper `#efeae0` · print `#8b8476`.

## Technical notes

Dots 1–3 run down the left column of a cell and 4–6 down the right. A capital adds a dot-6 cell before the letter, digits follow a 3-4-5-6 number sign and reuse a–j. The paper is the output of the lighting filter over the whole canvas: `diffuseConstant` 1.16 at an elevation of 58° brings flat paper out at its own colour, and the giant cell's dots use a radial-gradient alpha so they rise as domes rather than plateaus.

The template's `meta.json` names [`generators/braille.mjs`](../../../generators/braille.mjs) as its generator: a pure module exporting `render(values, { locale })`. `fill` and the gallery call it before filling the text, so the artwork is recomputed from your values; `npm run check` fails if the committed asset is not exactly `render({})`.

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
