# Paper

A light skin: warm paper, ink-dark text, a terracotta accent and a serif font.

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
  "base": "light",
  "accent": "#c0532b",
  "font": "serif",
  "colors": {
    "rail": "#e9e1d2",
    "panel": "#f3ede2",
    "base": "#fbf8f1",
    "sunk": "#efe7d8",
    "card": "#fffdf8",
    "pop": "#fffdf8",
    "raised": "#e6dccb",
    "text": "#2c2925"
  }
}
```
