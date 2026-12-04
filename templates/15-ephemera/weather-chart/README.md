# Weather Chart

<!-- BEGIN:preview -->
![Weather Chart](../../../assets/ephemera/weather-chart.svg)
<!-- END:preview -->

> A surface analysis chart: isobars traced from a pressure field, a cold and a warm front out of a deep low, wind barbs, and an outlook panel — the highs and lows named after your work.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Advanced  
**External services:** none  
**Tags:** `ephemera` `weather` `map` `generative` `self-hosted`
<!-- END:meta -->

## Preview

A blue-grey sea with pale land and a thin coastline. Isobars curve around a high in the north-west and a deep low in the middle, labelled every four hectopascals; a cold front with blue triangles and a warm front with red semicircles run out of the low and drift slowly. Station circles with cloud cover and wind barbs are scattered across the chart. The high and the low are named in italics. A panel on the right gives your name, a three-line outlook, and a legend.

## Why this design

Weather maps are the most widely read scientific diagram there is, and almost nobody knows how to read every symbol on one. That combination — familiar, dense, a little mysterious — is what makes a profile worth a second look.

Everything on the chart is computed: the isobars are marching-squares contours of a pressure field built from two highs, a low and noise; the wind barbs follow the isobars with the low on their left, the way geostrophic wind does in the northern hemisphere; the coastline is a thresholded turbulence filter with an `feMorphology` edge, so a continent costs a few hundred bytes.

The personal part is small on purpose. The chart is yours because the high is called *shipping season* and the low is called *meeting weather*.

## Live showcase

![showcase](../../../assets/ephemera/weather-chart.svg)

## Setup

1. Download [`weather-chart.svg`](../../../assets/ephemera/weather-chart.svg) into `./assets/weather-chart.svg` of your profile repo.
2. Name the high and the low.
3. Edit the panel: your name, the line under it, the three-line outlook and the note at the foot.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Weather Chart template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema weather-chart` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill weather-chart --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/weather-chart.svg" alt="{{name}} — surface analysis" width="100%" />
</p>

### forecast

{{forecast}}

- **{{project_one_name}}** — {{project_one_desc}}
- **{{project_two_name}}** — {{project_two_desc}}
- **{{project_three_name}}** — {{project_three_desc}}

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — also on the panel | `Jane Doe` | 14 chars |
| `{{forecast}}` | in the block below | A paragraph, in the voice of a forecaster | `High pressure over the backend for the rest of the quarter, with fronts of conference season moving in from the west.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{high_name}}` | inside the SVG | What the high-pressure system is called — the thing that is going well | `shipping season` | 22 chars |
| `{{low_name}}` | inside the SVG | What the low is called — the thing you are weathering | `meeting weather` | 18 chars |
| `{{tagline}}` | inside the SVG | Line under your name on the panel | `forecasting since 2016` | 34 chars |
| `{{outlook_*}}` | inside the SVG | Outlook line (one–three), a forecast sentence each | `Scattered refactors by afternoon.` | 40 chars |
| `{{chart_note}}` | inside the SVG | Note at the foot of the panel, upper-cased | `valid until the next release` | 36 chars |
<!-- END:placeholders -->

## Customization Tips

- **Write the outlook like a forecaster.** Short declaratives with a time: *clear skies over the backend; scattered refactors by afternoon*.
- **The high is good news, the low is weather you are getting through.** Swap them and the chart stops making sense to anyone who reads weather maps.
- **Leave the isobar values alone.** They are real numbers off the field; editing one makes the map lie.
- **Palette:** sea `#dde8ee` · land `#f6f3eb` · isobars `#4a5866` · cold `#2459c7` · warm `#d33a2c`.

## Technical notes

Front symbols are placed every 30px of arc length along each front, oriented by the local tangent: triangles on the cold front point the way it advances, semicircles on the warm front sit on its leading side. Wind speed sets the number of barbs from the pressure gradient's magnitude; cloud cover in each station circle is a pie arc in quarters.

The generator is [`generators/weather-chart.mjs`](../../../generators/weather-chart.mjs), with the shared field code in [`generators/lib/field.mjs`](../../../generators/lib/field.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
