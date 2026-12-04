# generators

Some assets are computed rather than drawn: guilloche curves, a fern, contour lines. The script
that made each one lives here, so the asset can be regenerated, re-seeded or re-tuned instead of
hand-edited.

```bash
node generators/contour-map.mjs          # rewrites assets/found-objects/contour-map.svg
node generators/contour-map.mjs out.svg  # or writes somewhere else
```

Node standard library only. After regenerating, run `npm run fit -- <slug>` and `npm run check`:
a new seed can move a label, and a slot's `data-max` is only true for the layout it was measured on.
