# Oscilloscope

<!-- BEGIN:preview -->
![Oscilloscope](../../../assets/found-objects/oscilloscope.svg)
<!-- END:preview -->

> A bench instrument with an amber phosphor screen. The trace morphs between waveforms while a bright beam sweeps it, and the front panel is about you.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Advanced  
**External services:** none  
**Tags:** `found-objects` `oscilloscope` `instrument` `phosphor` `self-hosted`
<!-- END:meta -->

## Preview

A charcoal instrument panel. On the left, a dark CRT behind a rounded bezel shows an amber graticule and a glowing trace that morphs from a sine to a square wave to a heartbeat-like pulse to a decaying ring, while a brighter beam sweeps along it. Readouts sit in the screen corners: your name on channel one, and three measurements along the foot. On the right, the maker's plate carries your name and a model line, then three knobs, two BNC inputs, and four channel buttons labelled with your stack whose lights take turns.

## Why this design

Profiles are full of charts. An oscilloscope is the thing engineers look at to find out what is really happening — a measurement, not a dashboard — and it is a good frame for "this is what I do, and how well".

The morph is honest SMIL: every waveform is the same 241-point polyline, so `<animate attributeName="d">` can interpolate between them without a library. The beam is a dash on the same path with `pathLength="1"`, so it keeps sweeping correctly while the shape under it changes.

Amber, not green. Green phosphor is the cliché; amber (P3) was what the better terminals and bench scopes shipped with, and it is warmer against GitHub's grey.

## Live showcase

![showcase](../../../assets/found-objects/oscilloscope.svg)

## Setup

1. Download [`oscilloscope.svg`](../../../assets/found-objects/oscilloscope.svg) into `./assets/oscilloscope.svg` of your profile repo.
2. Edit the maker's plate: your name and the model line.
3. Edit the three readouts along the foot of the screen and the four channel buttons.
4. Edit the tagline at the bottom of the panel.
5. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Oscilloscope template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema oscilloscope` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill oscilloscope --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/oscilloscope.svg" alt="{{name}} — {{role}}" width="100%" />
</p>

**{{role}}.** {{about}}

| channel | signal |
|---|---|
| **{{project_one_name}}** | {{project_one_desc}} |
| **{{project_two_name}}** | {{project_two_desc}} |
| **{{project_three_name}}** | {{project_three_desc}} |

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — also on channel one and the maker's plate, upper-cased | `Jane Doe` | 18 chars |
| `{{role}}` | in the block below | Role, in the image alt text and the first line | `Senior backend engineer` | — |
| `{{about}}` | in the block below | A short paragraph | `I measure before I optimise, and I optimise less than you would think.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per table row (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{model}}` | inside the SVG | Model line under the plate — a model number and your role, upper-cased | `Model JD-2026 · senior backend engineer` | 44 chars |
| `{{readout_one}}` | inside the SVG | First measurement along the foot of the screen, upper-cased | `shipped 312` | 20 chars |
| `{{readout_two}}` | inside the SVG | Second measurement, upper-cased | `uptime 9 yrs` | 20 chars |
| `{{readout_three}}` | inside the SVG | Third measurement, right-aligned, upper-cased | `noise low` | 18 chars |
| `{{skill_*}}` | inside the SVG | Channel button label, one per button (one–four), upper-cased | `Rust` | 10 chars |
| `{{tagline}}` | inside the SVG | One line along the foot of the panel | `calibrated against production, not staging` | 56 chars |
<!-- END:placeholders -->

## Customization Tips

- **Readouts are measurements.** A word and a number — `SHIPPED 312`, `P99 41MS` — read like an instrument. A sentence reads like a tweet.
- **Four buttons, four words.** The longest that fits a button is about ten letters; `TYPESCRIPT` is the ceiling.
- **Leave the knobs alone.** Their scales are instrument furniture, and making them say things is one joke too many.
- **Palette:** panel `#2b2c2a` · bezel `#1a1b1a` · silkscreen `#ddd7c8` · phosphor `#ffb340` · screen `#0d0b07`.

## Technical notes

The trace is one `<path>` in `<defs>` drawn three times through `<use>`: a 7px blurred copy for the glow, a 2px copy for the line, and a beam — the same path with `stroke-dasharray="0.12 0.88"` and a CSS animation on `stroke-dashoffset`. Because the path declares `pathLength="1"`, the dash is always 12% of whatever the curve currently is.

The four waveforms are computed once — a sine, a six-harmonic Fourier square, a periodic pulse, and an exponentially damped sine — and the morph holds each for most of its quarter of the 16-second cycle by repeating values in `values`/`keyTimes`.

The asset is generated by [`generators/oscilloscope.mjs`](../../../generators/oscilloscope.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
