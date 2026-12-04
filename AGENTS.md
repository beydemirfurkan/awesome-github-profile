# AGENTS.md

Two kinds of agent end up here. Find yours.

## You were asked to set up someone's GitHub profile

Follow [`llms.txt`](llms.txt), which is also served at
https://beydemirfurkan.github.io/awesome-github-profile/llms.txt. In short:

```bash
node scripts/cli.mjs list                 # or: npx -y github:beydemirfurkan/awesome-github-profile list
node scripts/cli.mjs schema <slug>        # fields, maxChars, case, samples, a skeleton
node scripts/cli.mjs fill <slug> --data values.json --out <profile-repo> [--locale tr]
```

You write the values; `fill` writes the files. Never hand-edit a template SVG to make a value fit.
Shorten the value, or suggest a template with more room. Ask before you create a repo, overwrite a
README or push.

## You are changing this repository

- Node stdlib only. There is no `npm install`, and there should never need to be.
- `templates/<NN>-<category>/<slug>/meta.json` is the source of truth. Root README gallery, index
  and credits, each template README's preview, meta and placeholders regions, `docs/templates.json`,
  `workflows/*.yml` and `llms.txt` are **generated**: run `npm run build` and commit the result.
  Never hand-edit them.
- `npm run check` must pass. It is what CI runs.
- Every personal line in an `svg` template's asset carries `data-slot` / `data-max` / `data-case`.
  Measure `data-max` with `npm run fit -- <slug>`; see CONTRIBUTING.md → *Slots*.
- A `generator` in meta.json is a pure module exporting `render(values)`; fill and the gallery
  re-render the SVG with it, and check requires the asset to equal `render({})`.
- An asset with a script in `generators/` is computed. Change the generator and rerun it, then
  `npm run fit -- <slug>`; never hand-edit its paths.
- `scripts/fill-core.mjs` and `scripts/zip.mjs` are pure (no fs, no DOM) on purpose: the gallery
  imports them as ES modules straight from Pages. Keep them that way, and dependency-free.
- The procedure in `llms.txt` (generated in `scripts/build.mjs`) and
  `plugins/profile-readme/skills/profile-readme/SKILL.md` describe the same flow. Change one,
  change the other.
