#!/usr/bin/env node
// Fill a template with someone's details and write out the files their
// profile repo needs. Built for agents first — every command speaks JSON —
// and runnable by hand with zero `npm install`:
//
//   node scripts/cli.mjs list
//   node scripts/cli.mjs schema <slug>
//   node scripts/cli.mjs fill <slug> --data values.json --out ./my-profile
//
// or, without cloning:
//
//   npx github:beydemirfurkan/awesome-github-profile schema risograph-poster
//
// The split of labour is deliberate: an agent writes the words, this script
// puts them into the SVG. It escapes them, holds them to each layout's
// character budget and refuses anything that would overflow — so nobody hand-
// edits an SVG and breaks a design they cannot see.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import { ROOT, read, section, copySample, loadTemplates } from './lib.mjs'
import { collectFields, skeletonOf, assetTarget, fillSvg, fillText, charLength } from './fill-core.mjs'

const GALLERY = 'https://beydemirfurkan.github.io/awesome-github-profile/'
const REPO = 'https://github.com/beydemirfurkan/awesome-github-profile'

const USAGE = `usage:
  awesome-github-profile list                       every template, as JSON
  awesome-github-profile schema <slug>              the fields one template needs, as JSON
  awesome-github-profile fill <slug> --data <file|-> --out <dir> [--locale tr] [--keep-missing] [--dry-run]

--data is a JSON object of token → value (schema's "skeleton" is a starting point).
--keep-missing leaves unfilled tokens as {{token}} / sample text instead of failing.
--locale is the language data-case upper/lower follows (tr turns i into İ). Default en-US.
--dry-run validates and reports, writes nothing.`

const args = process.argv.slice(2)
const flag = (name) => args.includes(name)
const option = (name) => {
  const i = args.indexOf(name)
  return i === -1 ? undefined : args[i + 1]
}

const out = (obj) => process.stdout.write(JSON.stringify(obj, null, 2) + '\n')
const die = (msg, extra = {}) => {
  process.stderr.write(JSON.stringify({ ok: false, error: msg, ...extra }, null, 2) + '\n')
  process.exit(1)
}

const templates = loadTemplates()
const find = (slug) => templates.find((t) => t.slug === slug) ?? die(`unknown template "${slug}"`, { known: templates.map((t) => t.slug) })

/** Everything one template reads from and writes to, resolved once. */
function plan(t) {
  const md = read(t.readmePath)
  const sample = copySample(md)
  const files = [{ path: 'README.md', from: 'copy-block', text: sample }]

  if (t.kind === 'svg') {
    const target = assetTarget(sample)
    if (!target) die(`${t.slug}: Copy block references no ./assets/*.svg`)
    files.push({ path: target, from: t.asset, svg: read(join(ROOT, t.asset)) })
  }
  if (t.kind === 'action') {
    const wf = join(ROOT, 'workflows', `${t.slug}.yml`)
    if (existsSync(wf)) files.push({ path: `.github/workflows/${t.slug}.yml`, from: `workflows/${t.slug}.yml`, text: read(wf) })
  }
  return { md, sample, files }
}

const fields = (t, p) => collectFields(t.placeholders, p.files)

function list() {
  out(templates.map((t) => ({
    slug: t.slug,
    name: t.name,
    category: t.categoryTitle,
    kind: t.kind,
    difficulty: t.difficulty,
    blurb: t.blurb,
    tags: t.tags,
    services: (t.services ?? []).map((s) => s.host),
    preview: `${GALLERY}${t.rootRelAsset}`,
  })))
}

function schema(slug) {
  const t = find(slug)
  const p = plan(t)
  const fs = fields(t, p)
  out({
    slug: t.slug,
    name: t.name,
    kind: t.kind,
    kindMeans: { svg: 'a self-hosted SVG committed to the profile repo', markdown: 'pure markdown', action: 'a GitHub Action generates the image in the profile repo', technique: 'a pattern used inside another README' }[t.kind],
    preview: `${GALLERY}${t.rootRelAsset}`,
    docs: `${REPO}/tree/main/${t.href}`,
    services: t.services ?? [],
    writes: p.files.map((f) => ({ path: f.path, from: f.from })),
    setup: section(p.md, 'Setup').trim() || null,
    fields: fs,
    skeleton: skeletonOf(fs),
    rules: [
      'Every field in "fields" needs a value. An empty string is allowed and renders nothing.',
      'maxChars is a hard limit set by the layout; write to fit rather than truncating mid-word.',
      'case is applied by fill — supply values in natural case.',
      'Values are inserted as text: no markdown or HTML inside SVG fields.',
    ],
  })
}

async function fill(slug) {
  const t = find(slug)
  const dataArg = option('--data')
  const outDir = option('--out')
  const dry = flag('--dry-run')
  const keepMissing = flag('--keep-missing')
  const locale = option('--locale') ?? 'en-US'
  try { 'i'.toLocaleUpperCase(locale) } catch { die(`--locale "${locale}" is not a valid locale tag`) }
  if (!dataArg) die('fill needs --data <file.json|->')
  if (!outDir && !dry) die('fill needs --out <dir> (or --dry-run)')

  let values
  try {
    values = JSON.parse(dataArg === '-' ? readFileSync(0, 'utf8') : readFileSync(resolve(dataArg), 'utf8'))
  } catch (e) {
    die(`could not read --data as JSON: ${e.message}`)
  }
  if (!values || typeof values !== 'object' || Array.isArray(values)) die('--data must be a JSON object of token → value')

  const p = plan(t)
  const known = new Set(fields(t, p).map((f) => f.token))
  // A template with a generator computes part of its artwork from the
  // reader's values (the sheet-music melody spells their name), so the SVG is
  // re-rendered first and its text slots filled after.
  if (t.generator) {
    const { render } = await import(pathToFileURL(join(ROOT, t.generator)).href)
    const asset = p.files.find((file) => file.svg)
    asset.svg = render(values, { locale })
  }
  const errors = []
  const results = []
  for (const file of p.files) {
    const r = file.svg ? fillSvg(file.svg, values, { keepMissing, locale }) : fillText(file.text, values, { keepMissing })
    for (const e of r.errors) errors.push(`${file.path}: ${e}`)
    results.push({ path: file.path, content: (file.svg ? r.svg : r.text).trimEnd() + '\n' })
  }
  const unused = Object.keys(values).filter((k) => !known.has(k))

  if (errors.length) die('fill refused — nothing was written', { errors, unused })

  if (!dry) {
    for (const r of results) {
      const dest = join(resolve(outDir), r.path)
      mkdirSync(dirname(dest), { recursive: true })
      writeFileSync(dest, r.content)
    }
  }
  out({
    ok: true,
    dryRun: dry,
    template: t.slug,
    out: dry ? null : resolve(outDir),
    written: results.map((r) => ({ path: r.path, chars: charLength(r.content) })),
    unused,
    next: t.kind === 'action'
      ? 'Commit and push; the workflow runs on push and fills in the image on its first run.'
      : 'Commit README.md and assets/ to the <username>/<username> repo and push.',
  })
}

const [cmd, slug] = args
if (cmd === 'list') list()
else if (cmd === 'schema' && slug) schema(slug)
else if (cmd === 'fill' && slug) await fill(slug)
else { process.stderr.write(USAGE + '\n'); process.exit(cmd ? 1 : 0) }
