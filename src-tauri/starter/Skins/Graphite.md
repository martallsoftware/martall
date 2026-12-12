# Graphite

A near-black skin with a red accent and square corners.

How it works: the `skin` block below is the look. Change a colour, save,
and pick the skin again in Settings to see it. To make your own, copy this
note in the Skins folder and give it a new # heading.

- **base**: "dark" or "light"
- **accent**: buttons, links, highlights
- **font**: system, rounded, serif, mono or condensed
- **colors**: rail (icon bar), panel (sidebar, header, dialogs), base (window),
  sunk (inputs), card, pop (menus), raised (borders, hover), text
- **corners**: rounded, soft or square

```skin
{
  "base": "dark",
  "accent": "#ff2b2b",
  "font": "system",
  "colors": {
    "rail": "#0c0c0d",
    "panel": "#151516",
    "base": "#111112",
    "sunk": "#09090a",
    "card": "#1b1b1d",
    "pop": "#1e1e20",
    "raised": "#28282b",
    "text": "#e4e4e4"
  },
  "corners": "square"
}
```
