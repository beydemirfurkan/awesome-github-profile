# Split-Flap

<!-- BEGIN:preview -->
![Split-Flap](../../../assets/ephemera/split-flap.svg)
<!-- END:preview -->

> A station departures board where every character sits on its own flap: five rows of years, destinations, platforms and remarks, the current one boarding.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Intermediate  
**External services:** none  
**Tags:** `ephemera` `split-flap` `departures` `timeline` `self-hosted`
<!-- END:meta -->

## Preview

A black board with a yellow station name and a clock in its header. Five rows of white characters, each on its own split flap, give a year, a destination, a platform and a remark: the old rows say DEPARTED in grey, the current one says NOW BOARDING in yellow and blinks, and the last says what is next. Every few seconds a row's flaps turn over, one row after another, and green lamps mark the live services.

## Why this design

A split-flap board is the most satisfying way anyone has ever displayed a list, and a career is a list of departures.

The trick that makes it work in a README is metrics, not drawing. Courier New and its metric clones advance exactly 0.6em per character, so 30px type plus 6px of letter-spacing lands every glyph on a 24px tile. Each slot's `data-max` is its tile count: a value of any length fills from the left and leaves the rest of the tiles blank, exactly as a real board does.

The flap is a copy of each row's upper half, turned over its hinge with `scaleY` — a few lines of CSS, staggered by row so the board ripples instead of blinking.

## Live showcase

![showcase](../../../assets/ephemera/split-flap.svg)

## Setup

1. Download [`split-flap.svg`](../../../assets/ephemera/split-flap.svg) into `./assets/split-flap.svg` of your profile repo.
2. Edit the station name and the line beside it.
3. Edit the five rows: year, destination, platform and remark each.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Split-Flap template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema split-flap` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill split-flap --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/split-flap.svg" alt="{{name}} — departures" width="100%" />
</p>

{{about}}

**Now boarding:** {{now}}

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name, in the image alt text | `Jane Doe` | — |
| `{{about}}` | in the block below | A short paragraph under the board | `Twelve years of trains caught, one or two missed on purpose.` | — |
| `{{now}}` | in the block below | What you are working on right now | `Staff engineer at Acme, on the build system` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{station}}` | inside the SVG | Station name in the header — your name plus CENTRAL, TERMINAL, JUNCTION…, upper-cased | `Jane Doe Central` | 22 chars |
| `{{tagline}}` | inside the SVG | Small line beside the departures heading | `all services calling at open source` | 40 chars |
| `{{row_*_time}}` | inside the SVG | Year in each row, oldest first (one–five), four tiles | `2019` | 4 chars |
| `{{row_*_dest}}` | inside the SVG | Destination in each row — a company, a school, a role (one–five), upper-cased | `Acme Payments` | 18 chars |
| `{{row_*_plat}}` | inside the SVG | Platform in each row (one–five), three tiles | `B7` | 3 chars |
| `{{row_*_remark}}` | inside the SVG | Remark in each row (one–five): rows one–three are greyed as departed, four is the live one in yellow, upper-cased | `Departed` | 14 chars |
<!-- END:placeholders -->

## Customization Tips

- **Row four is now.** It is the one drawn in yellow and blinking; write `NOW BOARDING` or `ON TIME` there and keep the past rows `DEPARTED`.
- **Row five is an invitation.** `YOUR TEAM?` / `GATE OPEN` reads as open to work without a banner saying so.
- **Platforms are codes, not words.** Two or three characters, a letter and a digit.
- **Palette:** housing `#101010` · flap `#262624` · characters `#f1efe6` · header `#f6c21a` · lamp `#3ccf6e`.

## Technical notes

Tile alignment depends on the font's advance being exactly 0.6em. Courier New has it on Windows and macOS, Liberation Mono and Nimbus Mono PS (its metric clones) on Linux, and the stack lists only those. A monospace face with a different advance — Consolas is 0.55em — would drift a few pixels per character, which is why the usual `ui-monospace` stack is not used here.

The generator is [`generators/split-flap.mjs`](../../../generators/split-flap.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
