# Sheet Music

<!-- BEGIN:preview -->
![Sheet Music](../../../assets/ephemera/sheet-music.svg)
<!-- END:preview -->

> An engraved page of music whose melody is your name, encoded the way Bach signed B-A-C-H — and re-encoded for whatever name you fill in.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Advanced  
**External services:** none  
**Tags:** `ephemera` `music` `notation` `generative` `self-hosted`
<!-- END:meta -->

## Preview

An engraved score on warm white paper: a dedication in italics, a title and subtitle, a tempo marking, and your name as composer. A grand staff of four bars follows, with a treble and a bass clef, a brace and 4/4 time. The treble melody spells your name in the French musical cryptogram, climbing a step each time it repeats, with each note's letter marked in red above the staff; the bass holds open fifths. A red playhead sweeps the bars and each note lights as it passes.

## Why this design

Composers have hidden their names in their music for three hundred years: Bach's B-A-C-H, Schumann's A-B-E-G-G, Shostakovich's D-S-C-H. The French method extends it to the whole alphabet by laying the letters over the seven note names again and again, so any name becomes a melody.

This is the one template in the collection whose artwork is computed from your values, not just labelled with them. Its `meta.json` names a generator, so `fill` and the gallery re-render the score from your name before filling the text. Type your name in the gallery and the melody changes as you type.

Each repetition of the name climbs a step — a sequence, the oldest trick in the book for making a short motif sound like a piece.

## Live showcase

![showcase](../../../assets/ephemera/sheet-music.svg)

## Setup

1. Download [`sheet-music.svg`](../../../assets/ephemera/sheet-music.svg) — or better, use the gallery or `fill`, which re-encode the melody from your name.
2. By hand: run `node generators/sheet-music.mjs assets/sheet-music.svg --name "Your Name"` in a clone of this repo, then edit the text.
3. Edit the dedication, title, subtitle, tempo, your name, the note under it and the footer.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Sheet Music template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema sheet-music` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill sheet-music --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/sheet-music.svg" alt="{{title}}, by {{name}}" width="100%" />
</p>

### programme notes

{{programme_notes}}

- **{{project_one_name}}** — {{project_one_desc}}
- **{{project_two_name}}** — {{project_two_desc}}
- **{{project_three_name}}** — {{project_three_desc}}

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — the composer, and the letters the melody spells | `Jane Doe` | 24 chars |
| `{{title}}` | in the block below | The work's title — also the heading of the score | `Opus 12 in C major` | 30 chars |
| `{{programme_notes}}` | in the block below | A paragraph, as a concert programme would describe the piece | `A short work in four bars, built entirely from its composer's name, and still in development.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{dedication}}` | inside the SVG | Italic dedication at the top left | `for everyone who reviewed my code` | 48 chars |
| `{{subtitle}}` | inside the SVG | Line under the title — the instrumentation, upper-cased | `for keyboard and coffee` | 40 chars |
| `{{tempo}}` | inside the SVG | Tempo marking above the first bar, in Italian | `Allegro, ma non troppo` | 26 chars |
| `{{composer_note}}` | inside the SVG | Italic line under your name | `b. 2016, still writing` | 30 chars |
| `{{footer}}` | inside the SVG | Copyright line at the foot | `© 2026 Jane Doe. All rights reserved, all forks welcome.` | 60 chars |
<!-- END:placeholders -->

## Customization Tips

- **Only letters A–Z make notes.** Accents are dropped (Ş becomes S) and spaces and punctuation are skipped, so *Şükrü* and *Sukru* play the same tune.
- **Use the name you want heard.** A first name alone is a short, catchy motif; a full name makes a longer line.
- **Tempo markings are Italian.** *Allegro, ma non troppo*, *Andante con moto*, *Presto, quasi deploy*.
- **Palette:** paper `#f6f3ea` · ink `#191714` · grey `#6f685c` · red `#b3261e`.

## Technical notes

The cryptogram maps a letter's alphabet index modulo seven onto A–G, then chooses each note's octave to stay between D4 and G5 and as close as possible to the previous note, so the line moves by step and small leap rather than jumping registers. Bars are two crotchets and four quavers; quavers are beamed in pairs, with stems flipping around the middle line.

The module is pure — no `fs`, no DOM — and exports `render(values)`. The CLI imports it in Node, the gallery imports it from Pages, and `npm run check` fails if the committed asset is not exactly `render({})`. See [`generators/sheet-music.mjs`](../../../generators/sheet-music.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
