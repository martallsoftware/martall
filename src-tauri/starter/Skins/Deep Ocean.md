# Deep Ocean

A dark blue skin with a cyan accent.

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
  "accent": "#38d9f5",
  "font": "system",
  "colors": {
    "rail": "#08131f",
    "panel": "#0e1d2e",
    "base": "#0b1826",
    "sunk": "#060f19",
    "card": "#132639",
    "pop": "#132639",
    "raised": "#1a3249",
    "text": "#d7ecf7"
  }
}
```
