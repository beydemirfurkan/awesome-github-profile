# Playbill

<!-- BEGIN:preview -->
![Playbill](../../../assets/ephemera/playbill.svg)
<!-- END:preview -->

> A theatre bill printed from wood type in black and red on mustard stock: your name enormous, your role in wide red capitals, three supporting acts, and the small print.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Basic  
**External services:** none  
**Tags:** `ephemera` `letterpress` `wood-type` `typography` `self-hosted`
<!-- END:meta -->

## Preview

Mustard paper, blotched and fibrous, inside a heavy double rule. The venue is set in spaced capitals at the top; your name fills the line in tall condensed black wood type, mottled where the ink did not take; "in the celebrated role of" introduces your role in wide red capitals that also fill the measure. Red stars and two tilted red stamps — ONE SEASON ONLY, NIGHTLY AT NINE — flank the name. Below an ornamental rule, three supporting acts and a line of small print.

## Why this design

Wood-type bills are where display typography came from: every line set as big as the chase would allow, in whatever face fitted. That is the rule here too. The name and the role are set with `textLength`, so whatever you type is stretched or squeezed to fill the full measure — a short name prints wide and heavy, a long one tall and tight, exactly as a compositor would have set it.

System fonts only, so the range of faces comes from scaling: Impact stretched tall, Arial Black stretched wide, Georgia for the small print.

The red forme is printed 1.6px out of register, and both inks are knocked back by a noise mask, the way ink sits on a cheap sheet run through a jobbing press.

## Live showcase

![showcase](../../../assets/ephemera/playbill.svg)

## Setup

1. Download [`playbill.svg`](../../../assets/ephemera/playbill.svg) into `./assets/playbill.svg` of your profile repo.
2. Edit the venue, your name and your role.
3. Edit the three supporting acts and the small print.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Playbill template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema playbill` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill playbill --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/playbill.svg" alt="{{name}} in the role of {{role}}" width="100%" />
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
| `{{name}}` | in the block below | Display name — also the headline of the bill, upper-cased | `Jane Doe` | 16 chars |
| `{{role}}` | in the block below | Your role — also the red line, upper-cased | `The Engineer` | 22 chars |
| `{{about}}` | in the block below | A short paragraph | `Now in its ninth season, with an entirely new second act.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{venue}}` | inside the SVG | The venue at the top — where you perform, upper-cased | `Theatre Royal, GitHub` | 34 chars |
| `{{act_*}}` | inside the SVG | A supporting act (one–three): a project, a tool, a collaborator, upper-cased | `tidy-sql` | 16 chars |
| `{{small_print}}` | inside the SVG | The line of small print at the foot | `Curtain at nine sharp. Admission, one star. No refunds on merged pull requests.` | 80 chars |
<!-- END:placeholders -->

## Customization Tips

- **Write the role with an article.** *The Engineer*, *The Maintainer*, *A Designer of Some Repute* — a bill casts a part, not a job title.
- **The small print is where the jokes go.** Keep the big lines straight.
- **Short names print very wide.** That is the point of setting to full measure; if four letters look too heavy for you, put your full name in.
- **Palette:** stock `#eec65c` · black `#1d1712` · red `#c3301d`.

## Technical notes

`textLength="700" lengthAdjust="spacingAndGlyphs"` does the setting: the browser scales the glyphs and the spacing until the line is exactly 700 units wide, regardless of how many characters it holds. The tall look of the name is a further `scale(1 1.22)` on the same element.

The ink mask is `feTurbulence` whose alpha is pushed through `−22a + 14.6`: almost everywhere it saturates to opaque, and only the top few percent of the noise punches holes.

The generator is [`generators/playbill.mjs`](../../../generators/playbill.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
