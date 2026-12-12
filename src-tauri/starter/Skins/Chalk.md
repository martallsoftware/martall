# Chalk

A clean light skin with a red accent and square corners.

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
  "accent": "#e11d1d",
  "font": "system",
  "colors": {
    "rail": "#e3e3e1",
    "panel": "#efefed",
    "base": "#f7f7f5",
    "sunk": "#e8e8e5",
    "card": "#ffffff",
    "pop": "#ffffff",
    "raised": "#dadad7",
    "text": "#121212"
  },
  "corners": "square"
}
```
