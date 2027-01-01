# @kherajsuthar/dynamic-theme

Reusable, runtime-customizable theme, full color scale (`50`–`950`), menu/background/scrollbar tokens, and light/dark mode package for **React.js**, **Next.js**, and **Electron.js**.

![@kherajsuthar/dynamic-theme Preview](https://cdn.jsdelivr.net/npm/@kherajsuthar/dynamic-theme/assets/preview.webp)

## Demo & Theme Showcase

### Default Style (Light & Dark)
| Light Mode | Dark Mode |
| :---: | :---: |
| ![Default Light Theme](https://cdn.jsdelivr.net/npm/@kherajsuthar/dynamic-theme/assets/light.webp) | ![Default Dark Theme](https://cdn.jsdelivr.net/npm/@kherajsuthar/dynamic-theme/assets/dark.webp) |

### Liquid Glass (Light, Dark & Wallpaper)
| Liquid Glass Light | Liquid Glass Dark | Liquid Glass Dark + Wallpaper |
| :---: | :---: | :---: |
| ![Liquid Glass Light](https://cdn.jsdelivr.net/npm/@kherajsuthar/dynamic-theme/assets/liquid-light.webp) | ![Liquid Glass Dark](https://cdn.jsdelivr.net/npm/@kherajsuthar/dynamic-theme/assets/liquid-dark.webp) | ![Liquid Glass Dark with Wallpaper](https://cdn.jsdelivr.net/npm/@kherajsuthar/dynamic-theme/assets/liquid-dark2.webp) |

### Neumorphism (Light & Dark)
| Neumorphism Light | Neumorphism Dark |
| :---: | :---: |
| ![Neumorphism Light](https://cdn.jsdelivr.net/npm/@kherajsuthar/dynamic-theme/assets/neo-light.webp) | ![Neumorphism Dark](https://cdn.jsdelivr.net/npm/@kherajsuthar/dynamic-theme/assets/neo-dark.webp) |

## Installation

```bash
npm i @kherajsuthar/dynamic-theme
```

## Features
- **Zero static colors in your app**: Use semantic Tailwind v4 classes (`bg-bg`, `bg-shell`, `bg-surface`, `bg-menu-bg`, `bg-menu-active`, `text-menu-active-fg`, `bg-primary`, `bg-primary-50`..`bg-primary-950`, `border-border`, etc.) or import `themeColors` in JS/TS.
- **Neutral Page Background**: Page background stays calm (`#f3f1eb` light / `#12141a` dark) while cards, hover states, primary text, menus, and scrollbars adapt to the active theme.
- **Light, Dark & System Modes**: Built-in `ThemeProvider` + `ThemeScript` (prevents SSR flash in Next.js).
- **4 System Surface Styles**: Switch between `default`, `glassmorphism`, `liquid-glass` (iOS refractive glass), and `neumorphism` independently of primary color.
- **10 Built-in Non-Copyright Wallpapers + Custom Upload**: Royalty-free procedural wallpapers (`WALLPAPERS`) plus client-side image upload (`compressWallpaperFile` + `setCustomWallpaper`). Automatically active on `default`, `glassmorphism` (auto-defaults to `"aurora-silk"`), and `liquid-glass`, and automatically disabled on `neumorphism`.
- **Optional Global Borders**: Toggle crisp UI borders (`showBorders` / `toggleBorders`) across cards, tables, images, and panels.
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

### 4. System Surface Styles (`default`, `glassmorphism`, `liquid-glass`, `neumorphism`)

System styles are completely independent from the primary color preset:

```tsx
const { surfaceStyle, setSurfaceStyle } = useTheme();

setSurfaceStyle("glassmorphism"); // Frosted blur glass (auto-selects default wallpaper if none)
setSurfaceStyle("liquid-glass");  // iOS-style refractive crystal glass
setSurfaceStyle("neumorphism");   // Soft extruded tactile surfaces (wallpapers disabled)
setSurfaceStyle("default");       // Clean flat surfaces
```

### 5. Built-in Wallpapers & Custom Image Upload

The package ships **10 royalty-free, non-copyright procedural SVG wallpapers** (`WALLPAPERS` — zero external CDN calls) plus `"none"` for the default solid background color:

```tsx
import { useTheme, compressWallpaperFile } from "@kherajsuthar/dynamic-theme";

function WallpaperPicker() {
  const {
    surfaceStyle,
    wallpaper,
    wallpapers,
    customWallpaper,
    setWallpaper,
    setCustomWallpaper,
  } = useTheme();

  if (surfaceStyle === "neumorphism") return null;

  return (
    <div>
      <button onClick={() => setWallpaper("none")}>Default Color</button>
      {wallpapers.map((wp) => (
        <button key={wp.id} onClick={() => setWallpaper(wp.id)}>
          {wp.name}
        </button>
      ))}
      <input
        type="file"
        accept="image/*"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const dataUrl = await compressWallpaperFile(file); // compresses for localStorage
          setCustomWallpaper(dataUrl);
        }}
      />
      {customWallpaper && (
        <button onClick={() => setCustomWallpaper(null)}>Remove Custom</button>
      )}
    </div>
  );
}
```

### 6. Global Borders Toggle

```tsx
const { showBorders, toggleBorders, setShowBorders } = useTheme();
```
