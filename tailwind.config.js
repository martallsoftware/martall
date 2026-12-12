/** @type {import('tailwindcss').Config} */

// Every UI colour comes from a CSS variable (styles.css), so a skin can
// change the whole look by setting variables (src/utils/skins.ts).
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: v("accent"),
        white: v("white"),
        gray: Object.fromEntries(SHADES.map((s) => [s, v(`gray-${s}`)])),
        // Dark-mode surfaces (named after their role, were fixed hex values).
        deep: v("deep"), // window background
        surface: v("surface"), // sidebar, header, dialogs
        sunk: v("sunk"), // icon rail, inputs
        pop: v("pop"), // popovers, menus
        raised: v("raised"), // floating bars
        ink: v("ink"), // presentation background
        sidebar: {
          light: "#f8f8f8",
          dark: "#1e1e2e",
        },
      },
      fontFamily: {
        sans: ["var(--ui-font)"],
      },
    },
  },
  plugins: [],
};
