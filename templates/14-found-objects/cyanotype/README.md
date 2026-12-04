# Cyanotype

<!-- BEGIN:preview -->
![Cyanotype](../../../assets/found-objects/cyanotype.svg)
<!-- END:preview -->

> A herbarium plate in the manner of the first photographically illustrated book: plants laid on iron-salt paper, left in the sun, kept as white silhouettes on Prussian blue — with a typed specimen label that is about you.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Advanced  
**External services:** none  
**Tags:** `found-objects` `cyanotype` `botanical` `herbarium` `self-hosted`
<!-- END:meta -->

## Preview

A sheet of cream paper with a hand-brushed rectangle of Prussian blue, its edges ragged where the brush ran out. On it, as soft white silhouettes, a large fern frond arches across the left with a smaller one behind it, three grass heads stand in the middle, and a branching seaweed spreads to the right. Both sway very slightly. Your name is lettered in white italic at the top right, and below it a cream specimen label is pasted on at a slight angle: accession number, year, a Latin binomial, family, collector, locality and habitat, typed.

## Why this design

Everything else in this collection is either a screen or a machine. A cyanotype is a contact print made by the sun; it is the warmest, slowest image in the set, and it is the only one where the plants are real data from nothing: a seeded L-system fern, a dichotomous seaweed, a few grasses.

The specimen label is where the personality goes. A binomial (`Codex nocturna`), a family (`Typescriptaceae`), a habitat (`late nights, open source`) — this is the template that asks an agent to be funny within a very strict form, which is the hardest and most rewarding thing to ask of it.

The coating edge is an `feDisplacementMap` on a plain rectangle, driven by noise that is stretched horizontally. Brushes leave streaks along their stroke, so the noise has to be anisotropic; isotropic noise reads as torn paper.

## Live showcase

![showcase](../../../assets/found-objects/cyanotype.svg)

## Setup

1. Download [`cyanotype.svg`](../../../assets/found-objects/cyanotype.svg) into `./assets/cyanotype.svg` of your profile repo.
2. Edit your name and the line under it.
3. Edit the label: accession number, year, binomial, family, collector, locality and habitat.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Cyanotype template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema cyanotype` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill cyanotype --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/cyanotype.svg" alt="{{name}} — {{binomial}}, a specimen" width="100%" />
</p>

### field notes

{{field_notes}}

### specimens

- **{{project_one_name}}** — {{project_one_desc}}
- **{{project_two_name}}** — {{project_two_desc}}
- **{{project_three_name}}** — {{project_three_desc}}

[{{website}}]({{website_url}}) · {{city}}
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — also lettered on the plate | `Jane Doe` | 13 chars |
| `{{binomial}}` | in the block below | A Latin binomial for you, italicised on the label — genus capitalised, species lower-case | `Codex nocturna` | 22 chars |
| `{{city}}` | in the block below | Where you are — also the locality on the label | `Istanbul` | 24 chars |
| `{{field_notes}}` | in the block below | A paragraph, as a collector would write it | `Found growing in terminals and code review threads; flowers after midnight.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{tagline}}` | inside the SVG | Small caps under the name on the plate, upper-cased | `things I have grown, pressed` | 30 chars |
| `{{accession}}` | inside the SVG | Accession number at the head of the label | `0417` | 6 chars |
| `{{year}}` | inside the SVG | Year at the head of the label | `2026` | 4 chars |
| `{{family}}` | inside the SVG | A botanical family for your main stack — end it in -aceae | `Typescriptaceae` | 26 chars |
| `{{collector}}` | inside the SVG | Collector, as a herbarium would abbreviate you | `J. Doe` | 24 chars |
| `{{habitat}}` | inside the SVG | Where you are found | `late nights, open source` | 28 chars |
<!-- END:placeholders -->

## Customization Tips

- **Write the label straight.** The joke works because the form is serious: abbreviations, a Latin name, a family ending in *-aceae*. Exclamation marks would ruin it.
- **Do not add colour.** A cyanotype has one: the blue. Everything else is the paper showing through.
- **The binomial is italic and follows the rule** — capital genus, lower-case species — even when it is a pun.
- **Palette:** paper `#efe9dc` · Prussian blue `#1b3a6b` · deep blue `#10274d` · print white `#f4f1e8`.

## Technical notes

The plants are generated, not drawn: a quadratic rachis with alternating pinnae whose length follows a sine envelope, each pinna carrying paired pointed leaflets; a seaweed that forks recursively with tapering stroke width and vesicles at the tips. All of it comes from a seeded `mulberry32` RNG, so it does not change between builds.

The plants are masked by the same displaced rectangle that paints the coating, so where the brush missed, the plant is not printed either — exactly what happens with a real sun print. A `0.55px` blur softens every edge the way UV light leaking under a leaf does.

The asset is generated by [`generators/cyanotype.mjs`](../../../generators/cyanotype.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
