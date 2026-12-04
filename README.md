<p align="center">
  <img src="./assets/shared/hero.svg" alt="Awesome GitHub Profile — senior-grade README kit" width="100%" />
</p>

<h1 align="center">Awesome GitHub Profile</h1>

<p align="center">
  <strong>Design-led GitHub profile README templates.</strong><br>
  From minimal type studies to 3D contribution skylines — copy, paste, ship.
</p>

<p align="center">
  <a href="https://beydemirfurkan.github.io/awesome-github-profile/"><strong>Browse the gallery →</strong></a><br>
  <sub>filter by category, kind and level · live previews · copy the block in one click</sub>
</p>

<!-- BEGIN:badges -->
<p align="center">
  <a href="#categories"><img src="https://img.shields.io/badge/templates-48-111111?style=for-the-badge&labelColor=f5f3ee" alt="48 templates" /></a>
  <a href="#categories"><img src="https://img.shields.io/badge/categories-16-111111?style=for-the-badge&labelColor=f5f3ee" alt="16 categories" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-111111?style=for-the-badge&labelColor=f5f3ee" alt="MIT license" /></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-111111?style=for-the-badge&labelColor=f5f3ee" alt="contributions welcome" /></a>
</p>
<!-- END:badges -->

---

## Why this exists

Every other "awesome profile README" project does one of three things: links to other people's profiles for inspiration, generates generic markdown from a form, or piles up unstyled examples that all look the same. **This one ships ready-to-paste, design-led templates** — every one held to a senior frontend bar, and every claim on this page checked by CI rather than by hand.

**[Avant-Garde](#09--avant-garde--showcase-tier)** is the showcase tier — multi-layer `feTurbulence` and `feDisplacementMap` for living aurora flow, animated iridescent gradients for trading-card foil, path morphing through six geometric forms, network graphs with nine simultaneous signal pulses on real motion paths. Everything still pure SVG: no script, no GIF, no service.

Past it the kit widens rather than escalates. **[Print & Analog](#10--print--analog)** rebuilds halftone screens, misregistration, paper grain and drafting jitter out of `<pattern>` and filter primitives. **[Swiss & Brutalist](#11--swiss--brutalist)** is the counterweight to everything glowing: grid, weight, one accent. **[Generative](#12--generative--data-art)** draws your own numbers with an algorithm instead of a chart library — and holds itself to the numbers being true, which is why the language map is a solved power diagram rather than a Voronoi that quietly equalises every cell. **[Purpose-Built](#13--purpose-built)** gives up on looking clever and tries to save somebody a message.

You shouldn't have to be a designer to look like one on GitHub.

## How to use

### Let an agent set it up

Pick a template in the [gallery](https://beydemirfurkan.github.io/awesome-github-profile/), copy its prompt and paste it into Claude Code, Cursor or Codex:

> Set up the Risograph Poster template from https://beydemirfurkan.github.io/awesome-github-profile/llms.txt in my GitHub profile repo.

The agent reads your GitHub profile and repos, writes the copy, and fills the design. It asks before it creates, overwrites or pushes anything. The words are the agent's job; putting them into the SVG is a script's. Every line of text in every SVG is marked with how many characters the layout actually holds, measured in a real browser, and the fill refuses a value that would overflow instead of quietly breaking the design.

In Claude Code you can install it as a skill instead:

```text
/plugin marketplace add beydemirfurkan/awesome-github-profile
/plugin install profile-readme@awesome-github-profile
```

Then ask: *"set up my GitHub profile README"*.

The same CLI works by hand, with nothing to install:

```bash
npx github:beydemirfurkan/awesome-github-profile list
npx github:beydemirfurkan/awesome-github-profile schema risograph-poster      # the fields, their limits, a skeleton
npx github:beydemirfurkan/awesome-github-profile fill risograph-poster --data me.json --out ./my-profile
```

### Or fill it in, in the browser

Every template in the [gallery](https://beydemirfurkan.github.io/awesome-github-profile/) has a **Personalise** form. Type your GitHub username to pull in your name, links and top repos. Then edit any line and watch the preview redraw. Each field shows how much of its measured space it uses. Download the README and SVG as one `.zip`. It runs entirely in the page on the same fill code as the CLI, and the only network request is the GitHub lookup you ask for.

### Or do it yourself

1. **Browse the [categories](#categories)** below and pick a template that matches your tone.
2. **Open the template's folder** — every template has its own README with a copy-and-customize block.
3. **Replace the `{{placeholders}}`** (each template lists exactly which ones it uses, and how many characters each line fits) and paste into your `<your-username>/<your-username>` profile repo's `README.md`.

### Know what you're getting

Templates are not all the same shape, and the gallery says which is which on every card. Check the kind before you pick:

<!-- BEGIN:kinds -->
| Kind | What you get |
|------|--------------|
| `svg` | ships a self-hosted SVG you download and commit |
| `markdown` | pure markdown — no images at all |
| `action` | a GitHub Action generates it in your repo |
| `technique` | a pattern you apply inside another template |
<!-- END:kinds -->

`svg` templates are the self-contained ones: you commit a single file to your own repo and nothing can rate-limit or 404 on you. `action` templates regenerate themselves on a schedule and need a one-time workflow — each carries the exact YAML in its README, and the same file is committed under [`workflows/`](workflows/) so you can download it instead of copying.

---

## Categories

<!-- BEGIN:gallery -->
### 01 · Minimal

> Less is more. Templates that earn attention through restraint.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/01-minimal/editorial-card/">
        <img src="./assets/minimal/editorial-card.svg" alt="Editorial Card" width="100%" />
        <br><strong>Editorial Card</strong>
      </a>
      <br><sub><code>markdown</code> · Basic</sub>
      <br><sub>Magazine-style serif. No deps.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/01-minimal/monospace-cv/">
        <img src="./assets/minimal/monospace-cv.svg" alt="Monospace CV" width="100%" />
        <br><strong>Monospace CV</strong>
      </a>
      <br><sub><code>markdown</code> · Basic</sub>
      <br><sub>Profile as a terminal session.</sub>
    </td>
  </tr>
</table>

### 02 · Animated

> One focal motion done well — never a carnival.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/02-animated/neon-pulse-banner/">
        <img src="./assets/animated/neon-pulse-banner.svg" alt="Neon Pulse Banner" width="100%" />
        <br><strong>Neon Pulse Banner</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Wide gradient hero with a slow wave.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/02-animated/typewriter-intro/">
        <img src="./assets/animated/typewriter-intro.svg" alt="Typewriter Intro" width="100%" />
        <br><strong>Typewriter Intro</strong>
      </a>
      <br><sub><code>svg</code> · Basic</sub>
      <br><sub>A terminal that types itself in.</sub>
    </td>
  </tr>
</table>

### 03 · 3D & Immersive

> Depth, perspective, motion that hints at WebGL — running entirely on `<svg>`.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/03-3d-immersive/3d-contribution-tower/">
        <img src="./assets/3d-immersive/3d-contribution-tower.svg" alt="3D Contribution Tower" width="100%" />
        <br><strong>3D Contribution Tower</strong>
      </a>
      <br><sub><code>action</code> · Advanced</sub>
      <br><sub>Your contributions as an isometric skyline.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/03-3d-immersive/tech-sphere/">
        <img src="./assets/3d-immersive/tech-sphere.svg" alt="Tech Sphere" width="100%" />
        <br><strong>Tech Sphere</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>A rotating orbit of your stack.</sub>
    </td>
  </tr>
</table>

### 04 · Gamified

> Arcade-grade. Auto-updated by GitHub Actions.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/04-gamified/snake-eat-graph/">
        <img src="./assets/gamified/snake-eat-graph.svg" alt="Snake Eat Graph" width="100%" />
        <br><strong>Snake Eat Graph</strong>
      </a>
      <br><sub><code>action</code> · Intermediate</sub>
      <br><sub>The classic. Eats your contributions daily.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/04-gamified/pacman-graph/">
        <img src="./assets/gamified/pacman-graph.svg" alt="Pac-Man Graph" width="100%" />
        <br><strong>Pac-Man Graph</strong>
      </a>
      <br><sub><code>action</code> · Intermediate</sub>
      <br><sub>The louder cousin. Ghosts included.</sub>
    </td>
  </tr>
</table>

### 05 · Dashboard

> Stats-heavy templates that read like product analytics pages.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/05-dashboard/analytics-grid/">
        <img src="./assets/dashboard/analytics-grid.svg" alt="Analytics Grid" width="100%" />
        <br><strong>Analytics Grid</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Metric cards with sparklines. Dashboard energy.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/05-dashboard/activity-pulse/">
        <img src="./assets/dashboard/activity-pulse.svg" alt="Activity Pulse" width="100%" />
        <br><strong>Activity Pulse</strong>
      </a>
      <br><sub><code>action</code> · Advanced</sub>
      <br><sub>One card. Lots of signal. metrics-engine.</sub>
    </td>
  </tr>
</table>

### 06 · Designer Portfolio

> Visual, brand-driven, opinionated. For people whose work is the way it looks.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/06-designer-portfolio/glassmorphism-hero/">
        <img src="./assets/designer-portfolio/glassmorphism-hero.svg" alt="Glassmorphism Hero" width="100%" />
        <br><strong>Glassmorphism Hero</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Frosted glass on a melting gradient.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/06-designer-portfolio/editorial-magazine/">
        <img src="./assets/designer-portfolio/editorial-magazine.svg" alt="Editorial Magazine" width="100%" />
        <br><strong>Editorial Magazine</strong>
      </a>
      <br><sub><code>markdown</code> · Intermediate</sub>
      <br><sub>Typeset like a small print quarterly.</sub>
    </td>
  </tr>
</table>

### 07 · Themed

> Strong aesthetic identity. Pick one and commit.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/07-themed/cyberpunk-neon/">
        <img src="./assets/themed/cyberpunk-neon.svg" alt="Cyberpunk Neon" width="100%" />
        <br><strong>Cyberpunk Neon</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Vaporwave grid + chromatic aberration.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/07-themed/dark-elegant/">
        <img src="./assets/themed/dark-elegant.svg" alt="Dark Elegant" width="100%" />
        <br><strong>Dark Elegant</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Monogram, gold hairline, restraint.</sub>
    </td>
  </tr>
</table>

### 08 · Markdown Tricks

> Techniques that make every other template better. Use them inside whichever you pick.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/08-markdown-tricks/light-dark-switcher/">
        <img src="./assets/markdown-tricks/light-dark-switcher.svg" alt="Light / Dark Switcher" width="100%" />
        <br><strong>Light / Dark Switcher</strong>
      </a>
      <br><sub><code>technique</code> · Basic</sub>
      <br><sub>One picture tag, perfect theme parity.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/08-markdown-tricks/collapsible-projects/">
        <img src="./assets/markdown-tricks/collapsible-projects.svg" alt="Collapsible Projects" width="100%" />
        <br><strong>Collapsible Projects</strong>
      </a>
      <br><sub><code>markdown</code> · Basic</sub>
      <br><sub>Pack ten projects into the space of three.</sub>
    </td>
  </tr>
</table>

### 09 · Avant-Garde — showcase tier

> What the GitHub README format is *actually* capable of when you push every SVG primitive at once. No scripts, no GIFs, no external services — just SMIL animation, filter primitives, path morphing, and motion paths, composed with intent.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/09-avant-garde/aurora-veil/">
        <img src="./assets/avant-garde/aurora-veil.svg" alt="Aurora Veil" width="100%" />
        <br><strong>Aurora Veil</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Multi-layer turbulence + displacement, never repeats.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/09-avant-garde/holographic-foil/">
        <img src="./assets/avant-garde/holographic-foil.svg" alt="Holographic Foil" width="100%" />
        <br><strong>Holographic Foil</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Trading-card foil, animated stop-color iridescence.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/09-avant-garde/liquid-morph-wordmark/">
        <img src="./assets/avant-garde/liquid-morph-wordmark.svg" alt="Liquid Morph Wordmark" width="100%" />
        <br><strong>Liquid Morph Wordmark</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Path interpolation across six geometric forms.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/09-avant-garde/neural-pulse-lattice/">
        <img src="./assets/avant-garde/neural-pulse-lattice.svg" alt="Neural Pulse Lattice" width="100%" />
        <br><strong>Neural Pulse Lattice</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>10 nodes, 15 edges, 9 signals — animateMotion + mpath.</sub>
    </td>
  </tr>
</table>

### 10 · Print & Analog

> Halftone screens, misregistration, paper grain, drafting jitter — the vocabulary of things that were printed, rebuilt with SVG filter primitives.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/10-print-analog/risograph-poster/">
        <img src="./assets/print-analog/risograph-poster.svg" alt="Risograph Poster" width="100%" />
        <br><strong>Risograph Poster</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Two-ink riso print, halftone screens and all.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/10-print-analog/blueprint-schematic/">
        <img src="./assets/print-analog/blueprint-schematic.svg" alt="Blueprint Schematic" width="100%" />
        <br><strong>Blueprint Schematic</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Your README, drafted as an exploded assembly.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/10-print-analog/boarding-pass/">
        <img src="./assets/print-analog/boarding-pass.svg" alt="Boarding Pass" width="100%" />
        <br><strong>Boarding Pass</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Where you are, where you are going, and a stub.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/10-print-analog/vinyl-sleeve/">
        <img src="./assets/print-analog/vinyl-sleeve.svg" alt="Vinyl Sleeve" width="100%" />
        <br><strong>Vinyl Sleeve</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>A record half out of its sleeve. Projects are the tracklist.</sub>
    </td>
  </tr>
</table>

### 11 · Swiss & Brutalist

> Grid, weight, and one accent. The counterweight to everything glowing.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/11-swiss-brutalist/swiss-grid/">
        <img src="./assets/swiss-brutalist/swiss-grid.svg" alt="Swiss Grid" width="100%" />
        <br><strong>Swiss Grid</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Twelve columns, left visible, and one red.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/11-swiss-brutalist/brutalist-slab/">
        <img src="./assets/swiss-brutalist/brutalist-slab.svg" alt="Brutalist Slab" width="100%" />
        <br><strong>Brutalist Slab</strong>
      </a>
      <br><sub><code>svg</code> · Basic</sub>
      <br><sub>Heavy borders, deliberate overlap, one warning yellow.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/11-swiss-brutalist/type-specimen/">
        <img src="./assets/swiss-brutalist/type-specimen.svg" alt="Type Specimen" width="100%" />
        <br><strong>Type Specimen</strong>
      </a>
      <br><sub><code>svg</code> · Basic</sub>
      <br><sub>Your name as a foundry specimen, ruled and measured.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### 12 · Generative & Data-Art

> Your own numbers, drawn by an algorithm rather than a chart library — and the numbers still have to be true.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/12-generative/flow-field/">
        <img src="./assets/generative/flow-field.svg" alt="Flow Field" width="100%" />
        <br><strong>Flow Field</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>A year of commits, drawn as a vector field.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/12-generative/voronoi-territory/">
        <img src="./assets/generative/voronoi-territory.svg" alt="Voronoi Territory" width="100%" />
        <br><strong>Voronoi Territory</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Your languages as territory, sized by how much you write them.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/12-generative/strata-core/">
        <img src="./assets/generative/strata-core.svg" alt="Strata Core" width="100%" />
        <br><strong>Strata Core</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Six years of commits as a drilled core sample.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### 13 · Purpose-Built

> Templates with a job to do. Less about looking good, more about saving somebody a message.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/13-purpose-built/open-to-work/">
        <img src="./assets/purpose-built/open-to-work.svg" alt="Open to Work" width="100%" />
        <br><strong>Open to Work</strong>
      </a>
      <br><sub><code>svg</code> · Basic</sub>
      <br><sub>Available, what you want, what you don't, and how to reach you.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/13-purpose-built/oss-maintainer/">
        <img src="./assets/purpose-built/oss-maintainer.svg" alt="OSS Maintainer" width="100%" />
        <br><strong>OSS Maintainer</strong>
      </a>
      <br><sub><code>svg</code> · Basic</sub>
      <br><sub>What you maintain, how fast you answer, where to start.</sub>
    </td>
  </tr>
</table>

### 14 · Found Objects

> A banknote, a herbarium plate, a transit map, an oscilloscope: formats people already know how to read, re-cut to hold a person.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/14-found-objects/banknote/">
        <img src="./assets/found-objects/banknote.svg" alt="Banknote" width="100%" />
        <br><strong>Banknote</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>Engraved like currency. Guilloche rosettes, a serial, a seal.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/14-found-objects/cyanotype/">
        <img src="./assets/found-objects/cyanotype.svg" alt="Cyanotype" width="100%" />
        <br><strong>Cyanotype</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>A sun-printed herbarium plate. Plants in white on Prussian blue.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/14-found-objects/transit-map/">
        <img src="./assets/found-objects/transit-map.svg" alt="Transit Map" width="100%" />
        <br><strong>Transit Map</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Your career as a night-service network map. One train running.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/14-found-objects/oscilloscope/">
        <img src="./assets/found-objects/oscilloscope.svg" alt="Oscilloscope" width="100%" />
        <br><strong>Oscilloscope</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>An amber trace that morphs from sine to square to pulse.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/14-found-objects/star-atlas/">
        <img src="./assets/found-objects/star-atlas.svg" alt="Star Atlas" width="100%" />
        <br><strong>Star Atlas</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>A celestial chart where your projects form the constellation.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/14-found-objects/contour-map/">
        <img src="./assets/found-objects/contour-map.svg" alt="Contour Map" width="100%" />
        <br><strong>Contour Map</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>A survey sheet. Real contour lines, and a red trail to the summit.</sub>
    </td>
  </tr>
</table>

### 15 · Ephemera

> Things printed, stitched or flipped for a moment and kept for decades: a departures board, a weather chart, a sampler, a playbill, a mission patch.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/15-ephemera/split-flap/">
        <img src="./assets/ephemera/split-flap.svg" alt="Split-Flap" width="100%" />
        <br><strong>Split-Flap</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>A departures board. Your career, one flap per character.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/15-ephemera/weather-chart/">
        <img src="./assets/ephemera/weather-chart.svg" alt="Weather Chart" width="100%" />
        <br><strong>Weather Chart</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>A synoptic chart. Your highs and lows, named.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/15-ephemera/cross-stitch/">
        <img src="./assets/ephemera/cross-stitch.svg" alt="Cross-Stitch" width="100%" />
        <br><strong>Cross-Stitch</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>An embroidered sampler. Your motto, worked in crosses.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/15-ephemera/playbill/">
        <img src="./assets/ephemera/playbill.svg" alt="Playbill" width="100%" />
        <br><strong>Playbill</strong>
      </a>
      <br><sub><code>svg</code> · Basic</sub>
      <br><sub>A Victorian wood-type theatre bill, starring you.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/15-ephemera/mission-patch/">
        <img src="./assets/ephemera/mission-patch.svg" alt="Mission Patch" width="100%" />
        <br><strong>Mission Patch</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>An embroidered mission patch, a name tape and your badges.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### 16 · Encoded

> Your name, run through a code: punched in Hollerith, hoisted in signal flags, embossed in braille, woven into a kilim, set to music. Type a different name and the artwork itself changes.

<table border="0">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/16-encoded/punch-card/">
        <img src="./assets/encoded/punch-card.svg" alt="Punch Card" width="100%" />
        <br><strong>Punch Card</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>An 80-column card, really punched with your FORTRAN line.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/16-encoded/signal-flags/">
        <img src="./assets/encoded/signal-flags.svg" alt="Signal Flags" width="100%" />
        <br><strong>Signal Flags</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Your name, hoisted in international maritime signal flags.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/16-encoded/braille/">
        <img src="./assets/encoded/braille.svg" alt="Braille" width="100%" />
        <br><strong>Braille</strong>
      </a>
      <br><sub><code>svg</code> · Intermediate</sub>
      <br><sub>Your name embossed in braille. The light moves; the dots cast.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="./templates/16-encoded/kilim/">
        <img src="./assets/encoded/kilim.svg" alt="Kilim" width="100%" />
        <br><strong>Kilim</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>A flat-woven kilim seeded by your name. Every name, a new rug.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="./templates/16-encoded/sheet-music/">
        <img src="./assets/encoded/sheet-music.svg" alt="Sheet Music" width="100%" />
        <br><strong>Sheet Music</strong>
      </a>
      <br><sub><code>svg</code> · Advanced</sub>
      <br><sub>An engraved score whose melody spells your name.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>
<!-- END:gallery -->

---

## Full template index

<!-- BEGIN:index -->
| #  | Template | Category | Kind | Difficulty | External services |
|----|----------|----------|------|------------|-------------------|
| 01 | [Editorial Card](./templates/01-minimal/editorial-card/) | Minimal | `markdown` | Basic | none |
| 02 | [Monospace CV](./templates/01-minimal/monospace-cv/) | Minimal | `markdown` | Basic | `readme-typing-svg.demolab.com` *(optional)* |
| 03 | [Neon Pulse Banner](./templates/02-animated/neon-pulse-banner/) | Animated | `svg` | Intermediate | none |
| 04 | [Typewriter Intro](./templates/02-animated/typewriter-intro/) | Animated | `svg` | Basic | none |
| 05 | [3D Contribution Tower](./templates/03-3d-immersive/3d-contribution-tower/) | 3D & Immersive | `action` | Advanced | none |
| 06 | [Tech Sphere](./templates/03-3d-immersive/tech-sphere/) | 3D & Immersive | `svg` | Advanced | none |
| 07 | [Snake Eat Graph](./templates/04-gamified/snake-eat-graph/) | Gamified | `action` | Intermediate | `raw.githubusercontent.com` |
| 08 | [Pac-Man Graph](./templates/04-gamified/pacman-graph/) | Gamified | `action` | Intermediate | `raw.githubusercontent.com` |
| 09 | [Analytics Grid](./templates/05-dashboard/analytics-grid/) | Dashboard | `svg` | Intermediate | `github-readme-stats.vercel.app` *(optional)* |
| 10 | [Activity Pulse](./templates/05-dashboard/activity-pulse/) | Dashboard | `action` | Advanced | none |
| 11 | [Glassmorphism Hero](./templates/06-designer-portfolio/glassmorphism-hero/) | Designer Portfolio | `svg` | Advanced | none |
| 12 | [Editorial Magazine](./templates/06-designer-portfolio/editorial-magazine/) | Designer Portfolio | `markdown` | Intermediate | none |
| 13 | [Cyberpunk Neon](./templates/07-themed/cyberpunk-neon/) | Themed | `svg` | Advanced | none |
| 14 | [Dark Elegant](./templates/07-themed/dark-elegant/) | Themed | `svg` | Intermediate | `github-readme-stats.vercel.app` *(optional)* |
| 15 | [Light / Dark Switcher](./templates/08-markdown-tricks/light-dark-switcher/) | Markdown Tricks | `technique` | Basic | `github-readme-stats.vercel.app` *(optional)*<br>`raw.githubusercontent.com` *(optional)* |
| 16 | [Collapsible Projects](./templates/08-markdown-tricks/collapsible-projects/) | Markdown Tricks | `markdown` | Basic | none |
| 17 | [Aurora Veil](./templates/09-avant-garde/aurora-veil/) | Avant-Garde | `svg` | Advanced | none |
| 18 | [Holographic Foil](./templates/09-avant-garde/holographic-foil/) | Avant-Garde | `svg` | Advanced | none |
| 19 | [Liquid Morph Wordmark](./templates/09-avant-garde/liquid-morph-wordmark/) | Avant-Garde | `svg` | Advanced | none |
| 20 | [Neural Pulse Lattice](./templates/09-avant-garde/neural-pulse-lattice/) | Avant-Garde | `svg` | Advanced | none |
| 21 | [Risograph Poster](./templates/10-print-analog/risograph-poster/) | Print & Analog | `svg` | Advanced | none |
| 22 | [Blueprint Schematic](./templates/10-print-analog/blueprint-schematic/) | Print & Analog | `svg` | Advanced | none |
| 23 | [Boarding Pass](./templates/10-print-analog/boarding-pass/) | Print & Analog | `svg` | Intermediate | none |
| 24 | [Vinyl Sleeve](./templates/10-print-analog/vinyl-sleeve/) | Print & Analog | `svg` | Intermediate | none |
| 25 | [Swiss Grid](./templates/11-swiss-brutalist/swiss-grid/) | Swiss & Brutalist | `svg` | Intermediate | none |
| 26 | [Brutalist Slab](./templates/11-swiss-brutalist/brutalist-slab/) | Swiss & Brutalist | `svg` | Basic | none |
| 27 | [Type Specimen](./templates/11-swiss-brutalist/type-specimen/) | Swiss & Brutalist | `svg` | Basic | none |
| 28 | [Flow Field](./templates/12-generative/flow-field/) | Generative & Data-Art | `svg` | Advanced | none |
| 29 | [Voronoi Territory](./templates/12-generative/voronoi-territory/) | Generative & Data-Art | `svg` | Advanced | none |
| 30 | [Strata Core](./templates/12-generative/strata-core/) | Generative & Data-Art | `svg` | Intermediate | none |
| 31 | [Open to Work](./templates/13-purpose-built/open-to-work/) | Purpose-Built | `svg` | Basic | none |
| 32 | [OSS Maintainer](./templates/13-purpose-built/oss-maintainer/) | Purpose-Built | `svg` | Basic | none |
| 33 | [Banknote](./templates/14-found-objects/banknote/) | Found Objects | `svg` | Advanced | none |
| 34 | [Cyanotype](./templates/14-found-objects/cyanotype/) | Found Objects | `svg` | Advanced | none |
| 35 | [Transit Map](./templates/14-found-objects/transit-map/) | Found Objects | `svg` | Intermediate | none |
| 36 | [Oscilloscope](./templates/14-found-objects/oscilloscope/) | Found Objects | `svg` | Advanced | none |
| 37 | [Star Atlas](./templates/14-found-objects/star-atlas/) | Found Objects | `svg` | Intermediate | none |
| 38 | [Contour Map](./templates/14-found-objects/contour-map/) | Found Objects | `svg` | Advanced | none |
| 39 | [Split-Flap](./templates/15-ephemera/split-flap/) | Ephemera | `svg` | Intermediate | none |
| 40 | [Weather Chart](./templates/15-ephemera/weather-chart/) | Ephemera | `svg` | Advanced | none |
| 41 | [Cross-Stitch](./templates/15-ephemera/cross-stitch/) | Ephemera | `svg` | Intermediate | none |
| 42 | [Playbill](./templates/15-ephemera/playbill/) | Ephemera | `svg` | Basic | none |
| 43 | [Mission Patch](./templates/15-ephemera/mission-patch/) | Ephemera | `svg` | Intermediate | none |
| 44 | [Punch Card](./templates/16-encoded/punch-card/) | Encoded | `svg` | Intermediate | none |
| 45 | [Signal Flags](./templates/16-encoded/signal-flags/) | Encoded | `svg` | Intermediate | none |
| 46 | [Braille](./templates/16-encoded/braille/) | Encoded | `svg` | Intermediate | none |
| 47 | [Kilim](./templates/16-encoded/kilim/) | Encoded | `svg` | Advanced | none |
| 48 | [Sheet Music](./templates/16-encoded/sheet-music/) | Encoded | `svg` | Advanced | none |
<!-- END:index -->

---

## How this differs from other lists

|                                       | This repo | [awesome-github-profile-readme](https://github.com/abhisheknaiidu/awesome-github-profile-readme) | [awesome-github-profile-readme-templates](https://github.com/durgeshsamariya/awesome-github-profile-readme-templates) | [Profilinator](https://profilinator.rishav.dev/) / [GPRM](https://gprm.itsvg.in/) |
|---------------------------------------|:---------:|:---------:|:---------:|:---------:|
| Ready-to-paste markdown               | ✅        | ❌         | ✅         | ✅         |
| Design-led, opinionated templates     | ✅        | ❌         | ⚠️         | ❌         |
| Boundary-pushing SVG (turbulence, path morph, animateMotion) | ✅ | ❌ | ❌ | ❌ |
| 3D / immersive templates              | ✅        | ⚠️         | ❌         | ❌         |
| GitHub Action setup walkthroughs      | ✅        | ❌         | ❌         | ❌         |
| Dependency count stated per template  | ✅        | ❌         | ❌         | ❌         |
| Quality bar enforced by CI, not honour system | ✅ | ❌     | ❌         | n/a       |
| Browsable gallery with copy-to-clipboard | ✅ | ❌     | ❌         | ⚠️         |

`✅ yes  · ⚠️ partial · ❌ no`

---

## Contributing

Adding a new template? Read [`CONTRIBUTING.md`](CONTRIBUTING.md) — it documents the quality bar, the `meta.json` contract, and the PR process. The bar is not a checklist someone eyeballs: `npm run check` enforces it, and CI runs it on every pull request.

If you found a bug (broken link, wrong placeholder, render glitch on mobile), open an issue or PR with a screenshot.

## Credits

This repo stands on the shoulders of the public services that make GitHub READMEs expressive. The list below is generated from what the templates actually depend on, so it can't drift into thanking something nothing uses:

<!-- BEGIN:credits -->
- [abozanona](https://github.com/abozanona) — [pacman-contribution-graph](https://github.com/abozanona/pacman-contribution-graph)
- [anuraghazra](https://github.com/anuraghazra) — [github-readme-stats](https://github.com/anuraghazra/github-readme-stats)
- [crazy-max](https://github.com/crazy-max) — [ghaction-github-pages](https://github.com/crazy-max/ghaction-github-pages)
- [DenverCoder1](https://github.com/DenverCoder1) — [readme-typing-svg](https://github.com/DenverCoder1/readme-typing-svg)
- [lowlighter](https://github.com/lowlighter) — [metrics](https://github.com/lowlighter/metrics)
- [Platane](https://github.com/Platane) — [snk](https://github.com/Platane/snk)
- [yoshi389111](https://github.com/yoshi389111) — [github-profile-3d-contrib](https://github.com/yoshi389111/github-profile-3d-contrib)
<!-- END:credits -->

If your project is referenced and you'd like a different attribution wording, open an issue.

## License

[MIT](LICENSE) — use these templates anywhere, no attribution required (but appreciated).
