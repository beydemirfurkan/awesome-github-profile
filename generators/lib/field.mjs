// Shared by the generators that trace a scalar field: a seeded RNG, value
// noise, and marching squares that return stitched polylines.

export function rng(seed) {
  let s = seed
  return () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

export function valueNoise(rnd, G = 64) {
  const lattice = Array.from({ length: G * G }, rnd)
  const smooth = (t) => t * t * (3 - 2 * t)
  const at = (i, j) => lattice[((j % G + G) % G) * G + ((i % G + G) % G)]
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi)
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1)
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
  }
  return (x, y, octaves = 4) => { let s = 0, amp = 0.5, fr = 1; for (let o = 0; o < octaves; o++) { s += amp * noise(x * fr, y * fr); amp *= 0.5; fr *= 2.03 } return s }
}

export const gauss = (x, y, cx, cy, sx, sy, A) => A * Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2))

/** Sample `fn` on a grid of `step` px over w×h. */
export function sample(fn, w, h, step) {
  const nx = Math.ceil(w / step) + 1, ny = Math.ceil(h / step) + 1
  const v = new Float64Array(nx * ny)
  let lo = Infinity, hi = -Infinity
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const z = fn(i * step, j * step); v[j * nx + i] = z; lo = Math.min(lo, z); hi = Math.max(hi, z) }
  return { v, nx, ny, step, lo, hi }
}

/** Marching squares at `level`, segments stitched into polylines. */
export function contour({ v, nx, ny, step }, level) {
  const V = (i, j) => v[j * nx + i]
  const segs = []
  const lerp = (x1, y1, v1, x2, y2, v2) => { const t = (level - v1) / (v2 - v1); return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t] }
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = V(i, j), b = V(i + 1, j), c = V(i + 1, j + 1), d = V(i, j + 1)
    const idx = (a > level) * 8 + (b > level) * 4 + (c > level) * 2 + (d > level)
    if (idx === 0 || idx === 15) continue
    const x = i * step, y = j * step
    const T = () => lerp(x, y, a, x + step, y, b), R = () => lerp(x + step, y, b, x + step, y + step, c)
    const B = () => lerp(x, y + step, d, x + step, y + step, c), L = () => lerp(x, y, a, x, y + step, d)
    const table = { 1: [[L, B]], 2: [[B, R]], 3: [[L, R]], 4: [[T, R]], 5: [[L, T], [B, R]], 6: [[T, B]], 7: [[L, T]], 8: [[L, T]], 9: [[T, B]], 10: [[T, R], [L, B]], 11: [[T, R]], 12: [[L, R]], 13: [[B, R]], 14: [[L, B]] }
    for (const [p, q] of table[idx]) segs.push([p(), q()])
  }
  const key = (p) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`
  const ends = new Map()
  const used = new Array(segs.length).fill(false)
  segs.forEach((s, k) => { for (const p of s) { const kk = key(p); if (!ends.has(kk)) ends.set(kk, []); ends.get(kk).push(k) } })
  const lines = []
  for (let k = 0; k < segs.length; k++) {
    if (used[k]) continue
    used[k] = true
    const line = [segs[k][0], segs[k][1]]
    for (const dir of [1, 0]) {
      for (;;) {
        const tip = dir ? line[line.length - 1] : line[0]
        const next = (ends.get(key(tip)) || []).find((n) => !used[n])
        if (next === undefined) break
        used[next] = true
        const [p, q] = segs[next]
        const other = key(p) === key(tip) ? q : p
        dir ? line.push(other) : line.unshift(other)
      }
    }
    lines.push(line)
  }
  return lines
}

export const r1 = (n) => Math.round(n * 10) / 10

/** Thin a polyline to points at least `gap` apart and write it as a path. */
export function pathOf(line, gap = 2.2, close = false) {
  const kept = line.filter((p, i, arr) => i === 0 || i === arr.length - 1 || Math.hypot(p[0] - arr[i - 1][0], p[1] - arr[i - 1][1]) > gap)
  return 'M' + kept.map((p) => `${r1(p[0])} ${r1(p[1])}`).join('L') + (close ? 'Z' : '')
}

/** Points every `every` px along a polyline, with unit tangents. */
export function along(line, every, offset = 0) {
  const out = []
  let carry = offset
  for (let i = 1; i < line.length; i++) {
    const [x1, y1] = line[i - 1], [x2, y2] = line[i]
    const L = Math.hypot(x2 - x1, y2 - y1)
    if (!L) continue
    const tx = (x2 - x1) / L, ty = (y2 - y1) / L
    let d = carry
    while (d <= L) { out.push({ x: x1 + tx * d, y: y1 + ty * d, tx, ty }); d += every }
    carry = d - L
  }
  return out
}

/** A cubic Bézier as a dense polyline. */
export function cubic(p0, p1, p2, p3, n = 120) {
  const pts = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t
    pts.push([u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0], u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1]])
  }
  return pts
}

/** FNV-1a: a stable 32-bit seed from a string, so one name always makes one design. */
export function hashString(s) {
  let h = 0x811c9dc5
  for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0 }
  return h
}

/** Upper-case for the locale, then drop accents: "Şükrü" → "SUKRU". For codes that only know A–Z. */
export function plainUpper(s, locale = 'en-US') {
  return String(s).toLocaleUpperCase(locale).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/İ/g, 'I').replace(/İ/g, 'I')
}
