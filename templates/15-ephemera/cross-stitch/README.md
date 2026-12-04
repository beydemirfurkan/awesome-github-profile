# Cross-Stitch

<!-- BEGIN:preview -->
![Cross-Stitch](../../../assets/ephemera/cross-stitch.svg)
<!-- END:preview -->

> A sampler on linen: a zigzag border, a row of stitched motifs — a house, a laptop, a coffee cup, a cat — your motto worked large in red, and your name stitched along the foot, the needle still threaded.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Intermediate  
**External services:** none  
**Tags:** `ephemera` `embroidery` `sampler` `pixel` `self-hosted`
<!-- END:meta -->

## Preview

Pale linen with its weave and holes showing. A red zigzag border runs all round inside a dotted green rule. Across the top, seven stitched motifs: a house, a tree, a laptop, a heart, a steaming cup, a bird and a cat. The motto is worked in large red cross stitch across the middle, a band of small blue diamonds sits beneath it, and "wrought by" your name and the year is stitched in dark thread along the foot. A needle rests at the bottom right, its red thread swaying.

## Why this design

Samplers were how people proved they could make something by hand, one cross at a time, and signed it. A README is the same act.

The motifs are bitmaps stitched one cross per cell, each cross worked the way a real one is: the under-leg in a darker shade, the top leg in the thread colour. The motto and the signature cannot be bitmaps — they are whatever the reader types — so they are live text filled with a `<pattern>` of crosses. Any word comes out embroidered.

The motto is the place to be funny: *home sweet localhost*, *it works on my machine*, *bless this mess of a monorepo*.

## Live showcase

![showcase](../../../assets/ephemera/cross-stitch.svg)

## Setup

1. Download [`cross-stitch.svg`](../../../assets/ephemera/cross-stitch.svg) into `./assets/cross-stitch.svg` of your profile repo.
2. Edit the motto, your name and the year.
3. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Cross-Stitch template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema cross-stitch` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill cross-stitch --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/cross-stitch.svg" alt="{{name}} — {{motto}}" width="100%" />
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
| `{{name}}` | in the block below | Display name — also stitched along the foot, upper-cased | `Jane Doe` | 16 chars |
| `{{motto}}` | in the block below | The motto worked across the middle — short, in capitals, ideally a domestic proverb gone wrong — upper-cased | `Home sweet localhost` | 20 chars |
| `{{about}}` | in the block below | A short paragraph | `I make small, durable things and sign them.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{year}}` | inside the SVG | Year stitched after your name | `2026` | 4 chars |
<!-- END:placeholders -->

## Customization Tips

- **Twenty characters is the motto's whole budget.** Real samplers abbreviate; so can you.
- **Keep to the five threads:** red for the motto and border, blue, green, gold and a dark brown. A sixth colour is when it stops looking stitched.
- **Changing a motif?** Each is an 11×11 bitmap in [`generators/cross-stitch.mjs`](../../../generators/cross-stitch.mjs); one letter per thread colour, `.` for bare linen.
- **Palette:** linen `#ece3cf` · red `#b2312c` · green `#3d6b46` · blue `#2c4a7c` · gold `#c8952c` · brown `#3a2a22`.

## Technical notes

Each cross is two strokes, `M x+1 y+4 l3-3` then `M x+1 y+1 l3 3`, in integer coordinates on a 5px grid, collected into one path per colour and leg. That keeps several hundred stitches to about 60KB. A soft `feDropShadow` lifts the thread off the linen; the linen itself is a 5px `<pattern>` with a hole at each corner, plus a little anisotropic noise for the weave.

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
