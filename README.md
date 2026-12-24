# @kherajsuthar/dynamic-theme

Reusable, runtime-customizable theme, full color scale (`50`–`950`), menu/background/scrollbar tokens, and light/dark mode package for **React.js**, **Next.js**, and **Electron.js**.

![@kherajsuthar/dynamic-theme Preview](./assets/preview.jpg)

## Installation

```bash
npm i @kherajsuthar/dynamic-theme
```

## Features
- **Zero static colors in your app**: Use semantic Tailwind v4 classes (`bg-bg`, `bg-shell`, `bg-surface`, `bg-menu-bg`, `bg-menu-active`, `text-menu-active-fg`, `bg-primary`, `bg-primary-50`..`bg-primary-950`, `border-border`, etc.) or import `themeColors` in JS/TS.
- **Neutral Page Background**: Page background stays calm (`#f3f1eb` light / `#12141a` dark) while cards, hover states, primary text, menus, and scrollbars adapt to the active theme.
- **Light, Dark & System Modes**: Built-in `ThemeProvider` + `ThemeScript` (prevents SSR flash in Next.js).
- **Runtime Customization & Easy Authoring**: Switch presets, set any primary hex color live via `useTheme().setPrimaryColor("#dc2626")`, or define new themes with `defineTheme(...)` and `extraPresets`.

## Setup

### 1. Next.js (App Router + Tailwind v4)

Import `@kherajsuthar/dynamic-theme/tailwind.css` in `globals.css`:
```css
@import "tailwindcss";
@import "@kherajsuthar/dynamic-theme/tailwind.css";
```

Wrap your root layout in `ThemeProvider` and add `ThemeScript` to `<head>`:
```tsx
import { ThemeProvider, ThemeScript } from "@kherajsuthar/dynamic-theme";

export default function RootLayout({ children }: { children: React.ReactNode }) {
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

### 2. React.js (Vite / CRA) & Electron.js

Import the pure CSS stylesheet (`@kherajsuthar/dynamic-theme/styles.css`) in your entry file:
```tsx
import "@kherajsuthar/dynamic-theme/styles.css";
import { ThemeProvider } from "@kherajsuthar/dynamic-theme";

function App() {
  return (
    <ThemeProvider defaultMode="system" defaultPreset="indigo">
      <YourApp />
    </ThemeProvider>
  );
}
```

### 3. Usage in Components

```tsx
import { useTheme, themeColors, defineTheme } from "@kherajsuthar/dynamic-theme";

const oceanTheme = defineTheme({
  id: "ocean",
  name: "Ocean",
  primary: "#0284c7",
});

function MyComponent() {
  const { toggleMode, setPrimaryColor, setPreset, registerPreset } = useTheme();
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
