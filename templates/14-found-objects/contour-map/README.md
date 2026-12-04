# Contour Map

<!-- BEGIN:preview -->
![Contour Map](../../../assets/found-objects/contour-map.svg)
<!-- END:preview -->

> A topographic survey sheet: contour lines traced from a real height field, a red trail with three waypoints climbing to a summit named after your work, and a walker on the way up.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Advanced  
**External services:** none  
**Tags:** `found-objects` `topographic` `map` `generative` `self-hosted`
<!-- END:meta -->

## Preview

A white survey sheet. Brown contour lines wrap a massif in the middle and a lower hill to the north-west, with heavier index contours carrying their elevations; a small lake sits in a basin at lower left and two patches of woodland are tinted green. A red dashed trail leaves the bottom edge, passes three waypoints with years and milestones, and switchbacks to a red summit marker labelled with a name and a commit count; a red dot walks it. A panel on the right gives the sheet number, your name, a legend, a scale bar measured in years, a north arrow and the contour interval.

## Why this design

A career is a climb, which is a tired metaphor until you draw it properly. Contours are what make it honest: the trail goes up through specific lines, the spacing shows where it was steep, and the summit is a place with a name rather than a word in a heading.

The contours are not drawn by hand. The generator builds a height field from three gaussian massifs, a basin and four octaves of value noise, then traces it with marching squares and stitches the segments into polylines. That is how a survey sheet is made, and it is why the lines never cross.

The legend panel is where the jokes live — a scale bar in years, a contour interval of one sprint — because a map's furniture is exactly the place a map is allowed to be dry.

## Live showcase

![showcase](../../../assets/found-objects/contour-map.svg)

## Setup

1. Download [`contour-map.svg`](../../../assets/found-objects/contour-map.svg) into `./assets/contour-map.svg` of your profile repo.
2. Edit the three waypoints along the trail, the summit's name and the line under it.
3. Edit the panel: sheet number, your name, the line under it and the contour note.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Contour Map template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema contour-map` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill contour-map --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/contour-map.svg" alt="{{name}} — route to {{summit}}" width="100%" />
</p>

### route notes

{{route_notes}}

- **{{project_one_name}}** — {{project_one_desc}}
- **{{project_two_name}}** — {{project_two_desc}}
- **{{project_three_name}}** — {{project_three_desc}}

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — also on the legend panel | `Jane Doe` | 14 chars |
| `{{summit}}` | in the block below | The summit's name — what you are working on now | `Mount Refactor` | 16 chars |
| `{{route_notes}}` | in the block below | A paragraph about the climb | `Started in the valley with a bootcamp certificate; the steep part was 2019.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{summit_elevation}}` | inside the SVG | The line under the summit — an elevation in your own units | `4,218 commits` | 20 chars |
| `{{waypoint_*}}` | inside the SVG | Waypoint label along the trail, lowest first (one–three) — a year and a milestone | `2019 · first team` | 18 chars |
| `{{sheet}}` | inside the SVG | Sheet number at the top of the panel, upper-cased | `41-07` | 8 chars |
| `{{tagline}}` | inside the SVG | Line under your name on the panel | `surveyed on foot, 2016 to now` | 32 chars |
| `{{contour_note}}` | inside the SVG | The note at the foot of the panel, upper-cased | `contour interval 1 sprint` | 34 chars |
<!-- END:placeholders -->

## Customization Tips

- **Waypoints are a year and a noun.** `2019 · first team` fits the trail; a sentence would cover the contours it is supposed to sit on.
- **The summit is now, not the dream.** Name it after what you are working on today. A map shows where you are standing.
- **Want a different mountain?** The terrain is generated; change the seed and the massif positions in [`generators/contour-map.mjs`](../../../generators/contour-map.mjs) and rerun it — never hand-edit the contour paths.
- **Palette:** paper `#fbfaf6` · contour `#b06d33` · index contour `#8a4e1f` · water `#bcd9ec` · trail `#d7322b`.

## Technical notes

Twenty-two levels are traced on a 7px grid. Each cell is classified into one of sixteen cases, edge crossings are found by linear interpolation, and segments that share an endpoint are joined into polylines, then thinned to points at least 2.2px apart. Every fifth level is an index contour, drawn heavier and labelled at a point along its longest run, with the label rotated to the local direction and given a paper-coloured halo through `paint-order="stroke"`.

The lake is the second level's closed loops, filled; anything below it is not drawn, so the water has no lines through it.

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
