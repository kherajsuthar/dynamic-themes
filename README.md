# dynamic-themes

Reusable, runtime-customizable theme, full color scale (`50`–`950`), menu/background/scrollbar tokens, and light/dark mode package for React and Next.js.

## Installation

```bash
npm i dynamic-themes
```

## Features
- **Zero static colors in your app**: Use semantic Tailwind classes (`bg-bg`, `bg-shell`, `bg-surface`, `bg-menu-bg`, `bg-menu-active`, `text-menu-active-fg`, `bg-primary`, `bg-primary-50`..`bg-primary-950`, `border-border`, etc.) or import `themeColors` in JS/TS.
- **Full-Project Theme Tinting**: Switching a theme (e.g. Crimson Red, Emerald, Ocean Blue, or any custom hex) updates the primary scale (`50` ultra-light → `950` ultra-dark), page & shell backgrounds, cards, borders, sidebar menus, and scrollbars together.
- **Light, Dark & System Modes**: Built-in `ThemeProvider` + `ThemeScript` (prevents SSR flash in Next.js).
- **Runtime Customization**: Change theme preset or any primary hex color live via `useTheme()`.

## Quick Setup (Next.js App Router)

1. Import `dynamic-themes/styles.css` in your `globals.css`:
```css
@import "tailwindcss";
@import "dynamic-themes/styles.css";
```

2. Wrap your root layout in `ThemeProvider` and add `ThemeScript` to `<head>`:
```tsx
import { ThemeProvider, ThemeScript } from "dynamic-themes";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript defaultMode="system" />
      </head>
      <body>
        <ThemeProvider defaultMode="system" defaultPreset="indigo">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

3. Use `useTheme()` or `themeColors` anywhere:
```tsx
import { useTheme, themeColors } from "dynamic-themes";

function MyComponent() {
  const { toggleMode, setPrimaryColor, setPreset } = useTheme();
  return (
    <button
      onClick={() => setPreset("red")}
      style={{ backgroundColor: themeColors.primary, color: themeColors.primaryFg }}
    >
      Switch to Red Theme
    </button>
  );
}
```
