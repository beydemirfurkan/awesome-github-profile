# Fonts

Two families, self-hosted, used only by the gallery page at [`/index.html`](../../index.html).

| Family | Files | Role |
|---|---|---|
| Geist | variable 100–900 (latin + latin-ext) | everything you read: headlines, body, UI |
| DM Mono | 400 and 500 (latin + latin-ext) | the terminal in the hero demo, commands, code, section labels |

## Why these are here rather than linked

Linking Google Fonts would mean the gallery makes a third-party request on
every visit, in a repository whose whole argument is that you should not need
one. About 95 KB of woff2 committed here costs less than that argument.

## Why the templates do not use them

They cannot. GitHub serves README images through an image proxy, so an
`@font-face` inside a template's SVG never loads and the reader silently gets
a substitute. Every template is therefore set in a system stack that resolves
on every platform. The gallery is an ordinary web page, so it has the choice
the templates do not.

## Licence

Both families are licensed under the SIL Open Font License 1.1 — see
[`OFL.txt`](OFL.txt). Sources:

- Geist — https://github.com/vercel/geist-font
- DM Mono — https://github.com/googlefonts/dm-mono

Subsets were taken from the Google Fonts CDN and are unmodified.
