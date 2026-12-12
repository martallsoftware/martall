# Retro

A dark skin like an old terminal: green accent, monospaced font, slightly rounded corners.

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
  "accent": "#2ee66b",
  "font": "mono",
  "colors": {
    "rail": "#16161f",
    "panel": "#262634",
    "base": "#1c1c28",
    "sunk": "#101018",
    "card": "#2f2f42",
    "pop": "#2a2a3a",
    "raised": "#3a3a52",
    "text": "#d6dbe6"
  },
  "corners": "soft"
}
```
