# Signal Flags

<!-- BEGIN:preview -->
![Signal Flags](../../../assets/encoded/signal-flags.svg)
<!-- END:preview -->

> Your name hoisted from a ship's yard in the International Code of Signals: one flag per letter, read top to bottom, one hoist per word — recomputed for whatever name you fill in.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Intermediate  
**External services:** none  
**Tags:** `encoded` `maritime` `flags` `nautical` `self-hosted`
<!-- END:meta -->

## Preview

A pale sky over a grey-blue sea, a mast on the right and a yard across the top with its rigging. From the yard hang one hoist per word of your name, each flag the International Code of Signals flag for its letter — Juliett, Alfa, November, Echo — captioned with its phonetic name and stirring in the wind. Short names fly bigger flags. A signal-book page on the left gives your name, the decoded reading, a line about you and your vessel.

## Why this design

Signal flags are the most colourful alphabet anyone ever standardised, and a name in them reads as bunting to most people and as a message to anyone who has sailed.

Every flag is drawn from its specification — Charlie's five stripes, November's checks, Zulu's four triangles, the swallowtails of Alfa and Bravo — and digits use the numeral pennants with their spoken names (*unaone*, *bissotwo*). The generator lays out the hoists: a word per hoist, five flags at most, carried over into the next hoist if a word is longer, and the flags grow when there are fewer of them.

## Live showcase

![showcase](../../../assets/encoded/signal-flags.svg)

## Setup

1. Download [`signal-flags.svg`](../../../assets/encoded/signal-flags.svg) — or better, use the gallery or `fill`, which re-hoist the flags from your name.
2. Edit the line about you and your vessel.
3. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Signal Flags template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema signal-flags` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill signal-flags --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/signal-flags.svg" alt="{{name}}, in signal flags" width="100%" />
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
| `{{name}}` | in the block below | Display name — also hoisted in flags and written on the signal-book page | `Jane Doe` | 16 chars |
| `{{about}}` | in the block below | A short paragraph | `Steady hand on the backend; signals early, signals often.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{tagline}}` | inside the SVG | Italic line on the signal-book page | `signalling from the backend` | 34 chars |
| `{{vessel}}` | inside the SVG | Your vessel — a ship name for your company, team or project | `MV Pull Request` | 22 chars |
<!-- END:placeholders -->

## Customization Tips

- **Names hoist best.** Seven hoists of five flags each is the whole yard; past that the extra letters are not flown.
- **Accents become plain letters** (Ş flies as Sierra), because the code has no flags for them.
- **Name the vessel after what you work on.** *MV Pull Request*, *HMS Monorepo*.
- **Palette:** signal red `#c8102e` · blue `#0b3d91` · yellow `#f2c200` · sky `#c9dbe6` · sea `#2f4a5e`.

## Technical notes

Flags are built in a 56 × 40 local box and clipped to their shape — rectangle, swallowtail or pennant — then scaled and placed by the hoist layout. The wind is a CSS `skewY` and `scaleX` animation about each flag's hoist edge, offset per flag with negative delays so the hoists never move in step.

The template's `meta.json` names [`generators/signal-flags.mjs`](../../../generators/signal-flags.mjs) as its generator: a pure module exporting `render(values, { locale })`. `fill` and the gallery call it before filling the text, so the artwork is recomputed from your values; `npm run check` fails if the committed asset is not exactly `render({})`.

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
