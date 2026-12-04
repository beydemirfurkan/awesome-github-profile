# Transit Map

<!-- BEGIN:preview -->
![Transit Map](../../../assets/found-objects/transit-map.svg)
<!-- END:preview -->

> A career drawn as a night-service network diagram: three lines, octilinear routes, interchanges where things crossed, and a train still running the main line.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Intermediate  
**External services:** none  
**Tags:** `found-objects` `transit` `map` `timeline` `self-hosted`
<!-- END:meta -->

## Preview

A charcoal map with a strait of darker water running through it. The red line crosses the whole width through five career stations, each with its year; the blue line drops through open-source work and the yellow line climbs through side projects. Where lines meet, the station is an interchange. A white train runs the red line, and the last station has a ring pulsing outward: you are here. The title block at top left names the network and keys each line with a numbered bullet.

## Why this design

A timeline is a list pretending to be a picture. A network map is a real picture: it shows which threads of a career touched, which ones ran in parallel, and where you changed trains.

Everything is on the 45° grid — lines, the water, even the fare-zone boundary — because the octilinear rule is what makes a diagram read as a transit map instead of a chart.

The palette is a night map: dark ground, saturated lines, white stations. It holds up on GitHub's dark theme and reads as deliberate on the light one.

## Live showcase

![showcase](../../../assets/found-objects/transit-map.svg)

## Setup

1. Download [`transit-map.svg`](../../../assets/found-objects/transit-map.svg) into `./assets/transit-map.svg` of your profile repo.
2. Edit the title block: your name, the line under it, and the three line names.
3. Edit the stations: five on the red line with their years, three on the blue, three on the yellow, and the interchange.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Transit Map template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema transit-map` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill transit-map --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/transit-map.svg" alt="{{name}} — career network map" width="100%" />
</p>

{{about}}

**Now:** {{now}}

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — also the map title | `Jane Doe` | 16 chars |
| `{{about}}` | in the block below | A short paragraph under the map | `Ten years, three lines, one change of trains I would make again.` | — |
| `{{now}}` | in the block below | What you are doing right now | `Staff engineer at Acme, working on the build system` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{tagline}}` | inside the SVG | Line under the title | `Network map, 2016 to now` | 30 chars |
| `{{line_one}}` | inside the SVG | Name of the red line (the career trunk) | `Career` | 22 chars |
| `{{line_two}}` | inside the SVG | Name of the blue line | `Open source` | 22 chars |
| `{{line_three}}` | inside the SVG | Name of the yellow line | `Side projects` | 22 chars |
| `{{career_*_name}}` | inside the SVG | Red-line station, oldest first (one–five); the fifth is where you are now | `Fintech` | 14 chars |
| `{{career_*_year}}` | inside the SVG | Year under each red-line station (one–five) | `2020` | 9 chars |
| `{{oss_*_name}}` | inside the SVG | Blue-line station (one–three) | `maintainer, ui-kit` | 16 chars |
| `{{side_*_name}}` | inside the SVG | Yellow-line station (one–three) | `a game jam` | 12 chars |
| `{{interchange}}` | inside the SVG | The station where the red and blue lines meet | `Hackathon` | 12 chars |
<!-- END:placeholders -->

## Customization Tips

- **Station names are short.** Real stations are one or two words; so are good ones here. Put the detail in the README, not on the map.
- **The last red station is "now".** Its year can be the word `now` — the pulsing ring already says so.
- **Keep to three lines.** A fourth colour makes it a real metro map, and real metro maps need a legend the size of a wall.
- **Palette:** ground `#14171c` · water `#1a2330` · red `#e5322d` · blue `#2f80d8` · yellow `#f5b700` · stations `#f2f2ee`.

## Technical notes

The train is a two-rect group on `<animateMotion rotate="auto">` following the red line's own path through `<mpath>`, so it turns at every 45° bend without any extra geometry. `keyPoints="0;1;1"` with `keyTimes="0;0.85;1"` makes it wait at the terminus for the last 15% of the cycle before it starts again.

Stations are ticks — short bars of line width set off the line — and interchanges are white discs with a ground-coloured stroke, which cuts them cleanly out of both lines where they cross.

The asset is generated by [`generators/transit-map.mjs`](../../../generators/transit-map.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
