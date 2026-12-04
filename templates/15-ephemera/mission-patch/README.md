# Mission Patch

<!-- BEGIN:preview -->
![Mission Patch](../../../assets/ephemera/mission-patch.svg)
<!-- END:preview -->

> An embroidered mission patch on flight-suit twill, with a hook-and-loop name tape, an arched rocker for your role and four qualification badges for your stack.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Intermediate  
**External services:** none  
**Tags:** `ephemera` `embroidery` `space` `badge` `self-hosted`
<!-- END:meta -->

## Preview

Dark navy twill. On the left, a round patch with a gold satin rim: the mission name curves over the top, your rank and name along the bottom, and inside, on a navy field of twinkling stars, a callsign, the curve of the Earth, a dashed orbit and a small craft travelling round it. On the right, an olive name tape on its loop panel, an arched olive rocker with your role, and four round gold-rimmed badges with your stack in white.

## Why this design

Mission patches are the most earnest graphic design in the world: everyone on the crew, the vehicle and the goal, in one circle. That earnestness is what makes them funny on a profile, and it is also why they work.

Embroidery is drawn as satin stitch: each area is a `<pattern>` of fine parallel lines in a lighter thread over a flat fill, laid at a different angle per area, the way a machine lays stitches to catch the light. The rim text runs on two arcs, the bottom one drawn right to left so its letters stand upright.

The flight-suit layout — name tape, rocker, badges — carries the details a patch cannot, without crowding it.

## Live showcase

![showcase](../../../assets/ephemera/mission-patch.svg)

## Setup

1. Download [`mission-patch.svg`](../../../assets/ephemera/mission-patch.svg) into `./assets/mission-patch.svg` of your profile repo.
2. Edit the patch: mission name, rank and name, callsign.
3. Edit the name tape, the rocker and the four badges.
4. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Mission Patch template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema mission-patch` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill mission-patch --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/mission-patch.svg" alt="{{name}} — mission patch" width="100%" />
</p>

### mission brief

{{brief}}

- **{{project_one_name}}** — {{project_one_desc}}
- **{{project_two_name}}** — {{project_two_desc}}
- **{{project_three_name}}** — {{project_three_desc}}

[{{website}}]({{website_url}}) · [GitHub](https://github.com/{{username}})
```

## Placeholders

<!-- BEGIN:placeholders -->
| Token | Replace it | Description | Example | Fits |
|-------|------------|-------------|---------|------|
| `{{name}}` | in the block below | Display name, in the image alt text | `Jane Doe` | — |
| `{{brief}}` | in the block below | A short paragraph: the mission | `Ship the new build system without stopping anyone shipping anything else.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{mission}}` | inside the SVG | Mission name over the top of the rim, upper-cased | `Mission: ship it` | 18 chars |
| `{{commander}}` | inside the SVG | Rank and name along the bottom of the rim, upper-cased | `Cdr. Jane Doe` | 18 chars |
| `{{callsign}}` | inside the SVG | Callsign in the middle of the patch, upper-cased | `JD-26` | 7 chars |
| `{{name_tape}}` | inside the SVG | Name tape — initial and surname, as a flight suit carries it, upper-cased | `J. Doe` | 12 chars |
| `{{role}}` | inside the SVG | Your role on the arched rocker, upper-cased | `Flight engineer` | 20 chars |
| `{{skill_*}}` | inside the SVG | Badge (one–four): a short code for a language or tool, up to four letters, upper-cased | `TS` | 4 chars |
<!-- END:placeholders -->

## Customization Tips

- **Badges are codes.** `RS`, `TS`, `SQL`, `K8S` — four letters at most, like a qualification patch.
- **The mission name is a goal, not a job.** *Mission: ship it*, *Operation green CI*.
- **Keep the rank on the rim.** `CDR.`, `CPT.`, `ENG.` — the patch is a crew roster of one.
- **Palette:** twill `#1a2130` · field `#14295a` · rim gold `#d6a12f` · olive `#5d6140` · thread white `#f1eee4` · red `#c9372b`.

## Technical notes

Text on the top arc follows a path drawn left to right over the top of the circle, so the glyphs stand on the outside of the baseline; the bottom path is drawn left to right through the bottom, which puts the glyphs on the inside and reads upright. Both use `text-anchor="middle"` with `startOffset="50%"`, so any length stays centred on the rim.

The craft is a three-shape group on `<animateMotion rotate="auto">` round the orbit ellipse.

The generator is [`generators/mission-patch.mjs`](../../../generators/mission-patch.mjs).

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
