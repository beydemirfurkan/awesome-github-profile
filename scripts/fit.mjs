// Measures how many characters each data-slot can really hold, in a real
// browser, instead of guessing a data-max by eye.
//
//   node scripts/fit.mjs [slug …]          report every svg template (or some)
//   node scripts/fit.mjs --strict          exit non-zero if a declared data-max
//                                          is larger than what fits
//
// For each slot it repeats the slot's own sample text out to n characters —
// same register, same mix of wide and narrow glyphs — and binary-searches the
// largest n for which every element bound to that slot (a) stays inside the
// 1200×420 canvas with an 8px margin and (b) collides with no other text it
// was clear of before. That n is the suggestion; data-max should not exceed it.
//
// Needs Chrome or Edge (set CHROME=/path/to/browser if it is not found). It is
// a contributor tool, not part of `npm run check`: font fallback differs from
// machine to machine, so its numbers are a calibration, not a gate.

import { existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'
import { ROOT, read, loadTemplates } from './lib.mjs'

const CANDIDATES = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const browser = CANDIDATES.find((p) => existsSync(p))
if (!browser) {
  console.error('fit: no Chrome/Edge found — set CHROME=/path/to/browser')
  process.exit(2)
}

const args = process.argv.slice(2)
const strict = args.includes('--strict')
const only = args.filter((a) => !a.startsWith('--'))
const targets = loadTemplates().filter((t) => t.kind === 'svg' && (!only.length || only.includes(t.slug)))

// Runs inside the page. Kept as a plain function so it is easy to read.
function measure() {
  const MARGIN = 8
  const LIMIT = 140
  const results = []
  for (const host of document.querySelectorAll('[data-template]')) {
    const svg = host.querySelector('svg')
    svg.pauseAnimations?.()
    svg.setCurrentTime?.(0)
    const box = svg.getBoundingClientRect()
    const scale = box.width / 1200
    const live = (el) => !el.closest('defs, clipPath, mask, pattern, symbol, marker')
    const texts = [...svg.querySelectorAll('text')].filter(live)
    const rectOf = (el) => {
      const r = el.getBoundingClientRect()
      return { x: (r.left - box.left) / scale, y: (r.top - box.top) / scale, w: r.width / scale, h: r.height / scale }
    }
    const hit = (a, b) => a.x < b.x + b.w - 1 && b.x < a.x + a.w - 1 && a.y < b.y + b.h - 1 && b.y < a.y + a.h - 1
    const inside = (a, b) => a.x >= b.x - 1 && a.y >= b.y - 1 && a.x + a.w <= b.x + b.w + 1 && a.y + a.h <= b.y + b.h + 1
    // Shapes are obstacles (a disc the headline must not run into) and
    // containers (the pill a tag sits in). Canvas-sized shapes — backgrounds,
    // grain overlays — are neither, and hairlines are too thin to matter.
    // Soft light is neither: a blurred glow or a faint radial halo is
    // atmosphere text is meant to sit in, not a box it must stay inside.
    const soft = (el) => {
      if (el.closest('[filter]')) return true
      const ref = getComputedStyle(el).fill.match(/url\(["']?#([^"')]+)/)?.[1]
      if (ref && svg.getElementById?.(ref)?.tagName === 'radialGradient') return true
      let o = 1
      for (let n = el; n && n !== svg; n = n.parentElement) o *= Number(getComputedStyle(n).opacity)
      return o < 0.35
    }
    const shapes = [...svg.querySelectorAll('rect, circle, ellipse, path, polygon, polyline, image, use')]
      .filter(live)
      .filter((el) => !soft(el))
      .map(rectOf)
      .filter((r) => r.w * r.h < 1200 * 420 * 0.45 && r.w > 2 && r.h > 2)
    const outside = (r) => r.x < MARGIN || r.y < MARGIN || r.x + r.w > 1200 - MARGIN || r.y + r.h > 420 - MARGIN
    // Outermost <text> of an element, for comparisons: a <tspan> collides with
    // its siblings by construction, so text-level is the unit that matters.
    const textOf = (el) => (el.tagName === 'tspan' ? el.closest('text') : el)

    const tokens = [...new Set([...svg.querySelectorAll('[data-slot]')].map((e) => e.dataset.slot))]
    const out = { slug: host.dataset.template, slots: [] }
    for (const token of tokens) {
      const els = [...svg.querySelectorAll(`[data-slot="${token}"]`)]
      const original = els.map((e) => e.textContent)
      const own = new Set(els.map(textOf))
      const others = texts.filter((t) => !own.has(t))
      const before = els.map((e) => rectOf(textOf(e)))
      const clearOf = before.map((r) => others.filter((o) => !hit(r, rectOf(o))))
      const clearShapes = before.map((r) => shapes.filter((s) => !hit(r, s)))
      const containers = before.map((r) => shapes.filter((s) => inside(r, s)))
      const wasOutside = before.map(outside)

      const fits = (n) => {
        els.forEach((e, i) => {
          const s = original[i] || 'x'
          let v = ''
          while ([...v].length < n) v += (v ? ' ' : '') + s
          e.textContent = [...v].slice(0, n).join('')
        })
        return els.every((e, i) => {
          const r = rectOf(textOf(e))
          if (!wasOutside[i] && outside(r)) return false
          if (!containers[i].every((c) => inside(r, c))) return false
          if (!clearShapes[i].every((s) => !hit(r, s))) return false
          return clearOf[i].every((o) => !hit(r, rectOf(o)))
        })
      }
      let lo = 0
      let hi = LIMIT
      while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2)
        if (fits(mid)) lo = mid
        else hi = mid - 1
      }
      els.forEach((e, i) => { e.textContent = original[i] })
      out.slots.push({ token, fits: lo, capped: lo === LIMIT, declared: els[0].dataset.max ? Number(els[0].dataset.max) : null, sample: original[0] })
    }
    results.push(out)
  }
  document.getElementById('out').textContent = JSON.stringify(results)
}

const body = targets.map((t) => {
  const svg = read(join(ROOT, t.asset)).replace(/<\?xml[^>]*>/, '')
  return `<div data-template="${t.slug}" style="width:1200px;height:420px">${svg}</div>`
}).join('\n')

const dir = mkdtempSync(join(tmpdir(), 'agp-fit-'))
const page = join(dir, 'fit.html')
writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>body{margin:0}svg{display:block;width:1200px;height:420px}</style>
${body}
<pre id="out"></pre>
<script>(${measure.toString()})()</script>`)

let dom
try {
  dom = execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-sandbox', `--user-data-dir=${join(dir, 'profile')}`, '--virtual-time-budget=4000', '--dump-dom', pathToFileURL(page).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] })
} finally {
  rmSync(dir, { recursive: true, force: true })
}
const json = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/)?.[1]
if (!json) { console.error('fit: the page produced no result'); process.exit(2) }
const results = JSON.parse(json.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))

let over = 0
for (const r of results) {
  console.log(`\n${r.slug}${r.slots.length ? '' : '  (no slots)'}`)
  for (const s of r.slots) {
    const sampleLen = [...s.sample].length
    const flag = s.declared !== null && s.declared > s.fits ? '  ← data-max is larger than what fits' : ''
    if (flag) over++
    const declared = s.declared === null ? 'none' : s.declared
    console.log(`  ${s.token.padEnd(26)} fits ${String(s.capped ? `${s.fits}+` : s.fits).padStart(4)}   declared ${String(declared).padStart(4)}   sample ${sampleLen}${flag}`)
  }
}
if (strict && over) { console.error(`\n${over} slot(s) declare more than fits`); process.exit(1) }
