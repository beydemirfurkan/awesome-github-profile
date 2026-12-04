# Star Atlas

<!-- BEGIN:preview -->
![Star Atlas](../../../assets/found-objects/star-atlas.svg)
<!-- END:preview -->

> A gilt-on-black plate from a celestial atlas. Your projects are the stars of one constellation, lettered α to ε in order of magnitude, and a cartouche names it and you.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Intermediate  
**External services:** none  
**Tags:** `found-objects` `astronomy` `chart` `projects` `self-hosted`
<!-- END:meta -->

## Preview

A black sky with a faint warm band of the Milky Way. A conic grid of curved parallels and radiating meridians is engraved in thin gold, graduated in hours along the foot and degrees up the left; the ecliptic crosses as a dotted arc. Five engraved stars — rays, a disc, a ring — are joined into a constellation, each labelled in italic with a Greek letter, a project name, and a magnitude underneath. Faint stars twinkle. On the right, a cartouche with clipped corners gives the plate number, the constellation's Latin name and its gloss, and "observed and charted by" your name.

## Why this design

Pinned repositories are a grid of identical cards. A constellation is the opposite: the brightest thing is biggest, the relationships are drawn, and the whole set has a name.

Bayer's convention — α for the brightest star of a constellation, β for the next — maps exactly onto projects ordered by stars. The template does not need a stats API to say which project matters most; the letter does.

Gilt on black, not white on navy. Navy is the default for anything about space; old atlases and celestial globes are gold, cream and lacquer.

## Live showcase

![showcase](../../../assets/found-objects/star-atlas.svg)

## Setup

1. Download [`star-atlas.svg`](../../../assets/found-objects/star-atlas.svg) into `./assets/star-atlas.svg` of your profile repo.
2. Edit the five stars: a project name and a magnitude (its star count) each, brightest as α.
3. Edit the cartouche: plate number, the constellation's name and gloss, your name, the line under it and the epoch.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Star Atlas template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema star-atlas` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill star-atlas --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/star-atlas.svg" alt="{{name}} — the constellation {{constellation}}" width="100%" />
</p>

{{about}}

- **α {{star_one_name}}** — {{project_one_desc}}
- **β {{star_two_name}}** — {{project_two_desc}}
- **γ {{star_three_name}}** — {{project_three_desc}}

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — also in the cartouche, upper-cased | `Jane Doe` | 14 chars |
| `{{constellation}}` | in the block below | A Latin name for the constellation — also in the cartouche | `Machina` | 14 chars |
| `{{about}}` | in the block below | A short paragraph | `Five things I have built that other people navigate by.` | — |
| `{{star_*_name}}` | in the block below | Project name for each star, brightest first (one–five; the README lists one–three) | `ui-kit` | 16 chars |
| `{{project_*_desc}}` | in the block below | One line on each of the three brightest | `the component library half the company builds on` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{star_*_mag}}` | inside the SVG | Magnitude under each star — its GitHub star count (one–five) | `2.1k` | 6 chars |
| `{{plate}}` | inside the SVG | Plate number in Roman numerals, upper-cased | `XII` | 5 chars |
| `{{constellation_gloss}}` | inside the SVG | The constellation's name in plain words, upper-cased | `the engine` | 18 chars |
| `{{tagline}}` | inside the SVG | Italic line under your name in the cartouche | `from a desk in Istanbul` | 34 chars |
| `{{epoch}}` | inside the SVG | Epoch at the foot of the cartouche — the year, with a decimal | `2026.0` | 6 chars |
<!-- END:placeholders -->

## Customization Tips

- **Order by stars, honestly.** α is your most-starred project. If you reorder for taste, the convention stops meaning anything.
- **The constellation name is Latin, one or two words.** `Machina`, `Lanterna`, `Fabrica Parva`. The gloss underneath says it in English.
- **Magnitudes are short:** `2.1k`, `860`, `96`. Six characters at most.
- **Palette:** night `#0e0d0b` · gilt `#d8b866` · pale `#efe4c4` · dim gold `#7c6c45`.

## Technical notes

The grid is a conic projection faked with two primitives: parallels are concentric arcs about a pole 820px above the plate, and meridians are straight lines radiating from it. Graduation labels are placed where each arc and line crosses the plate edge, solved in the generator.

The Milky Way is `feTurbulence` stretched along one axis, pushed through an `feColorMatrix` that keeps only the brightest wisps (alpha `0.9x − 0.42`), then masked by a diagonal gradient so it reads as a band, not a fog.

The asset is generated by [`generators/star-atlas.mjs`](../../../generators/star-atlas.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
