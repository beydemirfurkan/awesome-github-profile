# Banknote

<!-- BEGIN:preview -->
![Banknote](../../../assets/found-objects/banknote.svg)
<!-- END:preview -->

> A note in intaglio green: a guilloche rosette carries the denomination, your name is engraved across the middle, and the serial number is yours.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Advanced  
**External services:** none  
**Tags:** `found-objects` `banknote` `guilloche` `engraving` `self-hosted`
<!-- END:meta -->

## Preview

A pale green note with a guilloche border. On the left, three rings of fine interlaced curves turn slowly against each other around the denomination. Across the middle, your name is set large in engraved capitals (horizontal hatching inside a hairline outline), a line of small caps under it, a ribbon of interlaced waves, and a script signature over your role. A red toothed seal carries the year you started; red serials sit in two corners. On the right, past a holographic foil strip, an oval vignette holds your monogram.

## Why this design

Currency is the most over-engineered piece of print most people ever hold, and every one of its devices exists to be hard to fake. That is the joke and the compliment: a profile that looks like it took a mint to produce.

The rosette is the whole template. Each ring is one polar curve, `r(θ) = base + a·sin(kθ) + b·sin(mθ)`, reused through `<use>` at small rotations. Three rings turning at different speeds and in different directions make the moiré shimmer that real guilloche gets from the light, and they cost a few kilobytes because each curve is stored once.

The name is filled with a pattern of horizontal hairlines instead of a colour. That is what engraving is: the darkness of a letter comes from the density of the lines, not from ink coverage.

## Live showcase

![showcase](../../../assets/found-objects/banknote.svg)

## Setup

1. Download [`banknote.svg`](../../../assets/found-objects/banknote.svg) into `./assets/banknote.svg` of your profile repo.
2. Edit the name, the line of small caps under it, the signature and the role.
3. Edit the denomination (it appears three times) and its unit under the rosette, the two serials, the year in the seal, the city and the monogram.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Banknote template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema banknote` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill banknote --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/banknote.svg" alt="{{name}} — {{role}}" width="100%" />
</p>

{{about}}

- **{{project_one_name}}** — {{project_one_desc}}
- **{{project_two_name}}** — {{project_two_desc}}
- **{{project_three_name}}** — {{project_three_desc}}

[{{website}}]({{website_url}}) · {{city}}
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name — also engraved across the note, upper-cased | `Jane Doe` | 11 chars |
| `{{role}}` | in the block below | Role — also the line under the signature | `Principal Engineer` | 40 chars |
| `{{city}}` | in the block below | Where you are — also the "issued at" line under the vignette, upper-cased | `Istanbul` | 14 chars |
| `{{about}}` | in the block below | A short paragraph under the note | `I build the boring parts that keep everything else up.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{denomination}}` | inside the SVG | The number in the rosette and the corner: years, releases, anything countable | `10` | 3 chars |
| `{{denomination_unit}}` | inside the SVG | What the denomination counts, under the rosette, upper-cased | `years of shipping` | 30 chars |
| `{{serial}}` | inside the SVG | Serial number in red, printed twice — initials and digits | `JD 0417 2026` | 12 chars |
| `{{tagline}}` | inside the SVG | The line of small caps under the name, upper-cased | `backed by 312 merged pull requests` | 40 chars |
| `{{signature}}` | inside the SVG | Name as you would sign it, set in a script face | `Jane Doe` | 16 chars |
| `{{since}}` | inside the SVG | Year in the red seal | `2016` | 4 chars |
| `{{monogram}}` | inside the SVG | Initials in the oval vignette | `JD` | 2 chars |
<!-- END:placeholders -->

## Customization Tips

- **Keep the denomination short.** Two digits sit in the rosette's centre disc with room to breathe; three is the limit.
- **The serial should look like a serial.** Two letters, then digit groups. A sentence there breaks the illusion.
- **Do not put a real currency's name or symbol on it.** The note works because it is plainly a parody; one real mark and it becomes a prop you should not be printing.
- **Palette:** paper `#ebe7d6` · intaglio green `#1e4a37` · deep green `#10291f` · serial red `#b0362c`.

## Technical notes

The moiré is three CSS animations on three groups of `<use>` copies, each rotating about the rosette centre at a different period (240 s, 190 s reversed, 150 s). Nothing in the curves changes; the interference between rings that turn at different rates does all the work. `prefers-reduced-motion` stops all three, and the holographic strip's gradient shift with them.

The border is a `<pattern>` of two interlaced quadratic waves, painted into a frame made by one path with `fill-rule="evenodd"`: the outer rounded rectangle minus the inner one.

The asset is generated by [`generators/banknote.mjs`](../../../generators/banknote.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
