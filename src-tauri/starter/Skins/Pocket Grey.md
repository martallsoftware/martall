# Pocket Grey

A light grey skin with an orange accent, a condensed font and square corners.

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
  "accent": "#ff5a00",
  "font": "condensed",
  "colors": {
    "rail": "#c8c8c3",
    "panel": "#dcdcd7",
    "base": "#e8e8e3",
    "sunk": "#d2d2cc",
    "card": "#f2f2ee",
    "pop": "#f5f5f1",
    "raised": "#c6c6c0",
    "text": "#161616"
  },
  "corners": "square"
}
```
