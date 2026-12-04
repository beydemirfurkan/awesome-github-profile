---
name: profile-readme
description: Set up or redesign the user's GitHub profile README (the <login>/<login> repo) from the awesome-github-profile templates — reads their GitHub, suggests a template, writes the copy, fills the SVG to fit and commits only after they approve. Use when the user asks for a GitHub profile README, a profile banner, or names one of the templates (risograph-poster, swiss-grid, boarding-pass, …).
---

# Profile README

You set up someone's GitHub profile from a design-led template. The split of work is the point:
**you write the words; the `fill` command puts them into the design.** It escapes them, applies the
casing, and refuses any line that would run out of its space. So you never hand-edit an SVG.

The CLI needs no install:

```bash
AGP="npx -y github:beydemirfurkan/awesome-github-profile"
$AGP list                 # every template: slug, kind, blurb, preview URL
$AGP schema <slug>        # the fields one template needs, with limits and samples
$AGP fill <slug> --data values.json --out <dir> [--locale tr] [--dry-run]
```

If the working directory is a clone of awesome-github-profile itself, use `node scripts/cli.mjs` instead.

## 1. Learn who they are

```bash
gh api user --jq '{login,name,bio,blog,location,company,twitter_username,email}'
gh repo list <login> --source --limit 100 --json name,description,stargazerCount,primaryLanguage,url,updatedAt
```

Sort repos by stars and recency. Note their main languages. If `gh` is not signed in, ask them to
run `! gh auth login`. Read their current profile README if there is one
(`gh api repos/<login>/<login>/readme --jq .content | base64 -d`): it is often the best source of
how they describe themselves.

## 2. Choose the template

If they named one, use it. Otherwise run `$AGP list` and suggest **two or three** that fit, each
with its preview URL and one line on why:

- a designer or frontend person → avant-garde, print & analog, swiss & brutalist
- job hunting → `open-to-work`; maintains popular repos → `oss-maintainer`
- wants zero hosted files → kind `markdown`; wants live contribution art → kind `action`

Let them pick. Do not move on without a choice.

## 3. Write the values

Run `$AGP schema <slug>`. For every entry in `fields`:

- **Fill it.** Use an empty string only where the design reads fine without it.
- **Respect `maxChars`.** It is the measured width of that line in the layout, not a suggestion.
  Rewrite to fit, for example by dropping a word or using a shorter form of a name. Never truncate
  mid-word.
- **Match the `sample`.** It shows the register the design expects: a two-word role line, a
  four-character code, a terse mono caption. Do not hand a paragraph to a slot sized for a label.
- **Write in natural case.** `case` is applied by fill.
- **Write plain text.** Use no markdown or HTML in fields that appear only in the SVG (`in` lists
  only `assets/…`).
- **Fill families.** A field with a `family` like `project_*_name` comes in a set (one, two,
  three…); fill every member.

Use what step 1 found. **Never invent** an employer, a number, a link or a project. For anything you
cannot source, ask the user, batching the questions into one message. Write the values to a JSON
file in a temporary directory.

## 4. Fill

```bash
$AGP fill <slug> --data values.json --out <profile-repo-dir> --locale <their language, e.g. tr>
```

If it refuses, it lists every value that is too long and by how much. Shorten those and run it
again. `--dry-run` checks without writing.

Fill writes `README.md`, plus `assets/<file>.svg` for kind `svg` or
`.github/workflows/<slug>.yml` for kind `action`.

## 5. Put it in their profile repo

- The profile repo is `<login>/<login>`. Clone it into a temporary directory. If it does not
  exist, **ask** before `gh repo create <login> --public --add-readme`.
- If the repo already has a `README.md`, **do not overwrite it silently.** Show them, and ask
  whether to replace it or merge the new block on top.
- Run fill with `--out` pointing at the clone.
- Show `git status` and `git diff --stat`, plus the filled SVG path so they can open it.
- **Commit and push only after they say yes.** If they prefer review, push a branch and
  `gh pr create`. Never force-push.

Finish with `https://github.com/<login>`. For an `action` template, add that the image appears
after the workflow's first run (Actions tab → run it manually to skip the wait).

## Notes

- Templates that call third-party services (`services` in the schema, such as
  github-readme-stats) depend on those services being up. Mention it when you suggest one.
- If a value they insist on does not fit, say which line overflows and offer a shorter version or
  a template with more room. Do not edit the SVG to force it.
- Handles, emails and URLs cannot be shortened. If one is longer than its field's `maxChars`, the
  template is the wrong fit for that person: say so and suggest another one.
