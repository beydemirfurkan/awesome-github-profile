# Punch Card

<!-- BEGIN:preview -->
![Punch Card](../../../assets/encoded/punch-card.svg)
<!-- END:preview -->

> A manila 80-column card punched in real Hollerith code with a FORTRAN statement you write — the holes are computed from the text, so the card reads back exactly what it prints.

<!-- BEGIN:meta -->
**Kind:** `svg` — ships a self-hosted SVG you download and commit  
**Difficulty:** Intermediate  
**External services:** none  
**Tags:** `encoded` `punch-card` `fortran` `retro-computing` `self-hosted`
<!-- END:meta -->

## Preview

A manila punch card on a dark desk, corner cut, printed in green with ten rows of digits, column numbers, and the FORTRAN field divisions along the foot. The top edge prints your statement and its identification field; below it, the holes for every character are punched in Hollerith code. A reading lamp passes behind the card, so the holes light up column by column. A typed job ticket, tied with string, names the programmer, the department and two remarks.

## Why this design

Profile READMEs are full of pictures of code. This one is code, in the oldest form most developers have heard of and few have held: every character of your statement becomes a set of holes in rows 12, 11 and 0–9, using the IBM 029 chart. Run it through a card reader and it reads back what the top edge says.

The holes are cut with a mask, not drawn, so whatever is behind the card shows through them — which is what lets a lamp passing behind it light them up one column at a time.

FORTRAN's fixed form is kept exactly: columns 7–72 for the statement, 73–80 for the identification field that kept a dropped deck sortable.

## Live showcase

![showcase](../../../assets/encoded/punch-card.svg)

## Setup

1. Download [`punch-card.svg`](../../../assets/encoded/punch-card.svg) — or better, use the gallery or `fill`, which re-punch the card from your statement.
2. By hand: change the defaults in [`generators/punch-card.mjs`](../../../generators/punch-card.mjs) and run it; editing the printed line alone leaves the holes saying the old one.
3. Commit. Done.

## Copy & Customize

<!-- BEGIN:agent -->
> **Or let an agent fill it in.** Paste into Claude Code, Cursor or Codex: *"Set up the Punch Card template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo."*  
> By hand: `npx github:beydemirfurkan/awesome-github-profile schema punch-card` lists the fields; `npx github:beydemirfurkan/awesome-github-profile fill punch-card --data me.json --out .` writes the files, holding every line to what the layout fits.
<!-- END:agent -->

```markdown
<p align="center">
  <img src="./assets/punch-card.svg" alt="{{statement}}" width="100%" />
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
| `{{statement}}` | in the block below | The FORTRAN statement punched into columns 7–72 — also the image alt text, upper-cased. Letters, digits and FORTRAN punctuation; accents are punched without them | `PRINT *, 'HELLO, I AM JANE DOE'` | 66 chars |
| `{{about}}` | in the block below | A short paragraph | `I still number my releases like card decks: in order, and labelled in case I drop them.` | — |
| `{{project_*_name}}` | in the block below | Project name, one per bullet (one–three) | `tidy-sql` | — |
| `{{project_*_desc}}` | in the block below | One line on what it is | `a formatter people stopped arguing about` | — |
| `{{website}}` | in the block below | Domain shown to the reader | `jane.dev` | — |
| `{{website_url}}` | in the block below | Site URL with protocol | `https://jane.dev` | — |
| `{{username}}` | in the block below | GitHub username | `janedoe` | — |
| `{{sequence}}` | inside the SVG | Identification field, columns 73–80: initials and a sequence number | `JD000010` | 8 chars |
| `{{name}}` | inside the SVG | Programmer on the job ticket, upper-cased | `Jane Doe` | 17 chars |
| `{{role}}` | inside the SVG | Department on the job ticket, upper-cased | `Backend systems` | 22 chars |
| `{{remark_*}}` | inside the SVG | A remark on the ticket (one–two) | `runs first time, mostly` | 24 chars |
<!-- END:placeholders -->

## Customization Tips

- **Write real FORTRAN.** `PRINT *, '...'`, `CALL SHIP(IT)`, `GO TO 10` — the joke lands harder when the card would compile.
- **Upper case only.** The 029 keypunch had no lower case; the card prints and punches capitals whatever you type. Accented letters are punched as their plain letter (Ş as S) because Hollerith has no code for them.
- **Leave columns 73–80 for the sequence.** Initials and a number that steps by ten, so a card can be inserted later.
- **Palette:** card `#efe2bf` · print `#2e5e4e` · type `#1b1b19` · desk `#1d2124`.

## Technical notes

Each character maps to its rows in the 029 code: digits are a single punch; A–I are 12 plus 1–9, J–R are 11 plus 1–9, S–Z are 0 plus 2–9; punctuation adds an 8 punch. Holes are 0.055 × 0.125 in at a 0.087 in column pitch, scaled to 120 px per inch, and every row of printed digits is a single `<text>` whose 0.6 em advance plus letter-spacing lands on that pitch.

The template's `meta.json` names [`generators/punch-card.mjs`](../../../generators/punch-card.mjs) as its generator: a pure module exporting `render(values, { locale })`. `fill` and the gallery call it before filling the text, so the artwork is recomputed from your values; `npm run check` fails if the committed asset is not exactly `render({})`.

## Credits

- Self-hosted SVG. No third-party services.
- CC0 — copy, modify, ship.
