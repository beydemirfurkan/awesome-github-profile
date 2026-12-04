// The slot contract, as pure string functions: no fs, no DOM, so the same
// module runs in the CLI, in the validator and in the gallery page.
//
// An SVG marks the text a reader personalises with attributes on a <text> or
// <tspan> whose content is plain text:
//
//   <text … data-slot="name" data-max="14" data-case="upper">JANE DOE</text>
//
//   data-slot  the placeholder token this text is bound to. Several elements
//              may share one (a headline drawn in two misregistered layers).
//   data-max   the most characters the layout holds. The fill refuses longer
//              values instead of letting them run off the canvas.
//   data-case  upper | lower — applied at fill time, so one `name` value can
//              feed a lowercase README and an all-caps poster.
//
// The existing content is the sample: the gallery renders it, and the schema
// hands it to an agent as the register to write in.

export const CASES = ['upper', 'lower']

const SLOT_RE = /<(text|tspan)\b([^>]*?\bdata-slot="([^"]+)"[^>]*)>([^<]*)<\/\1>/g

const attr = (attrs, name) => attrs.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1]

/** Code points, not UTF-16 units: "ŞÜĞİ" is four characters, and so is "🚀🚀🚀🚀". */
export const charLength = (s) => [...s].length

export function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function unescapeXml(s) {
  return s
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, '&')
}

/**
 * `locale` matters more than it looks: upper-casing "İzmir" or "iğde" for a
 * Turkish speaker needs 'tr' (i → İ), and the default would print "IĞDE".
 */
export function applyCase(value, kase, locale = 'en-US') {
  if (kase === 'upper') return value.toLocaleUpperCase(locale)
  if (kase === 'lower') return value.toLocaleLowerCase(locale)
  return value
}

/**
 * Every slotted element in an SVG, in source order:
 * `{ token, max, case, sample, index }`. `max` is null when undeclared.
 */
export function slotsIn(svg) {
  return [...svg.matchAll(SLOT_RE)].map((m) => {
    const attrs = m[2]
    const max = attr(attrs, 'data-max')
    return {
      token: m[3],
      max: max === undefined ? null : Number(max),
      case: attr(attrs, 'data-case') ?? null,
      sample: unescapeXml(m[4]),
      index: m.index,
    }
  })
}

/**
 * Structural problems with an SVG's slots, as strings. A `data-slot` the
 * regex above cannot see — on a <g>, or on a <text> that holds child
 * elements — would silently never be filled, so it is an error, not a skip.
 */
export function slotProblems(svg) {
  const problems = []
  const all = [...svg.matchAll(/\bdata-slot="([^"]*)"/g)].length
  const slots = slotsIn(svg)
  if (all !== slots.length) {
    problems.push(`${all - slots.length} data-slot attribute(s) sit on something other than a text-only <text>/<tspan> — move each onto a <tspan> that wraps just the text`)
  }
  for (const s of slots) {
    if (!/^[a-zA-Z0-9_]+$/.test(s.token)) problems.push(`data-slot="${s.token}" is not a valid token name`)
    if (s.max !== null && !(Number.isInteger(s.max) && s.max > 0)) problems.push(`data-slot="${s.token}" has data-max that is not a positive integer`)
    if (s.case !== null && !CASES.includes(s.case)) problems.push(`data-slot="${s.token}" has data-case="${s.case}" — expected ${CASES.join(' or ')}`)
    if (CASES.includes(s.case) && applyCase(s.sample, s.case) !== s.sample) {
      problems.push(`data-slot="${s.token}" says data-case="${s.case}" but its sample "${s.sample}" is not — the gallery would show one thing and fill would draw another`)
    }
    if (s.max !== null && charLength(s.sample) > s.max) problems.push(`data-slot="${s.token}": sample "${s.sample}" is ${charLength(s.sample)} chars but data-max is ${s.max}`)
  }
  return problems
}

/**
 * Collapse an SVG's slots into one entry per token: the tightest `max` and
 * every case its elements ask for.
 */
export function svgFields(svg) {
  const out = new Map()
  for (const s of slotsIn(svg)) {
    const f = out.get(s.token) ?? { token: s.token, maxChars: null, cases: [], sample: s.sample, elements: 0 }
    f.elements++
    if (s.max !== null) f.maxChars = f.maxChars === null ? s.max : Math.min(f.maxChars, s.max)
    if (s.case && !f.cases.includes(s.case)) f.cases.push(s.case)
    out.set(s.token, f)
  }
  return [...out.values()]
}

/**
 * Write `values` into the SVG's slots. Returns `{ svg, errors }`; on any error
 * the caller should not ship the result. A token missing from `values` keeps
 * its sample when `keepMissing` is set, and is an error otherwise.
 * `drawOverflow` is for previews: a value that is too long is still reported
 * but drawn anyway, so the reader sees what "too long" looks like.
 */
export function fillSvg(svg, values, { keepMissing = false, locale = 'en-US', drawOverflow = false } = {}) {
  const errors = []
  const out = svg.replace(SLOT_RE, (whole, tag, attrs, token, content) => {
    if (!Object.hasOwn(values, token)) {
      if (!keepMissing) errors.push(`no value for "${token}" (sample: "${unescapeXml(content)}")`)
      return whole
    }
    const raw = String(values[token]).replace(/\s*\n\s*/g, ' ')
    const value = applyCase(raw, attr(attrs, 'data-case'), locale)
    const max = attr(attrs, 'data-max')
    if (max !== undefined && charLength(value) > Number(max)) {
      errors.push(`"${token}" is ${charLength(value)} chars but this layout holds ${max}: "${value}"`)
      if (!drawOverflow) return whole
    }
    return `<${tag}${attrs}>${escapeXml(value)}</${tag}>`
  })
  return { svg: out, errors: [...new Set(errors)] }
}

/** `{{token}}` names in source order, de-duplicated. */
export function tokensIn(text) {
  return [...new Set([...text.matchAll(/\{\{([a-zA-Z0-9_]+)\}\}/g)].map((m) => m[1]))]
}

/**
 * Replace `{{token}}`s in markdown, HTML or YAML. A token inside an image URL
 * (`src`/`srcset`) is percent-encoded — readme-typing-svg takes whole sentences
 * in its query string — everywhere else the value goes in as written.
 */
export function fillText(text, values, { keepMissing = false } = {}) {
  const errors = []
  const sub = (encode) => (whole, token) => {
    if (!Object.hasOwn(values, token)) {
      if (!keepMissing) errors.push(`no value for "${token}"`)
      return whole
    }
    const v = String(values[token])
    return encode ? encodeURIComponent(v) : v
  }
  const out = text
    .replace(/\b(src|srcset)="([^"]*)"/g, (_, name, url) => `${name}="${url.replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, sub(true))}"`)
    .replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, sub(false))
  return { text: out, errors: [...new Set(errors)] }
}

/**
 * Does a concrete token satisfy a declared spec? A spec may use `*` anywhere
 * to stand for a family — the trailing form (`tags_*` covers `tags_one`) and
 * the infix form (`project_*_name` covers `project_one_name`).
 */
export function tokenMatches(spec, token) {
  if (spec === token) return true
  if (!spec.includes('*')) return false
  const pattern = spec.split('*').map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[a-zA-Z0-9]+')
  return new RegExp(`^${pattern}$`).test(token)
}

/** Where a template's SVG lands in the reader's repo, as its Copy block names it. */
export function assetTarget(sample) {
  return sample.match(/\.\/(assets\/[\w.-]+\.svg)/)?.[1] ?? null
}

/**
 * One entry per concrete token, merged across every file it appears in.
 * `files` is `[{ path, text }]` for markdown/YAML and `[{ path, svg }]` for
 * the asset; `placeholders` is the template's meta.json list.
 */
export function collectFields(placeholders, files) {
  const byToken = new Map()
  const touch = (token, where) => {
    const spec = (placeholders ?? []).find((s) => tokenMatches(s.token, token))
    const f = byToken.get(token) ?? {
      token,
      description: spec?.description ?? null,
      example: spec?.example ?? null,
      family: spec && spec.token !== token ? spec.token : null,
      in: [],
      maxChars: null,
      case: null,
      sample: null,
    }
    if (!f.in.includes(where)) f.in.push(where)
    byToken.set(token, f)
    return f
  }
  for (const file of files) {
    if (file.svg) {
      for (const s of svgFields(file.svg)) {
        const f = touch(s.token, file.path)
        f.maxChars = s.maxChars
        f.case = s.cases.length ? s.cases.join('+') : null
        f.sample = s.sample
      }
    } else {
      for (const token of tokensIn(file.text)) touch(token, file.path)
    }
  }
  return [...byToken.values()]
}

/**
 * A filled-in starting point. An SVG sample is the value as drawn — often
 * upper-cased by data-case — so a token the README also prints starts from
 * the natural-case example instead.
 */
export function skeletonOf(fields) {
  return Object.fromEntries(fields.map((f) => [
    f.token,
    (f.in.length > 1 || f.sample === null ? f.example ?? f.sample : f.sample ?? f.example) ?? '',
  ]))
}
