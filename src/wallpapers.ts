import type { ResolvedThemeMode, ThemeWallpaper } from "./types";

function svgDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, " ").trim())}`;
}

export const DEFAULT_GLASS_WALLPAPER_ID = "aurora-silk";

/**
 * 10 built-in, royalty-free, non-copyright procedural wallpapers.
 * Every wallpaper includes both a Light (`url`) and Dark (`darkUrl`) variant
 * so it looks balanced in both light and dark modes.
 */
export const WALLPAPERS: ThemeWallpaper[] = [
  {
    id: "aurora-silk",
    name: "Aurora Silk",
    preview: "linear-gradient(135deg, #c7d2fe 0%, #fbcfe8 50%, #a5f3fc 100%)",
    darkPreview: "linear-gradient(135deg, #1e1b4b 0%, #3b0764 50%, #083344 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0e7ff"/><stop offset="50%" stop-color="#fce7f3"/><stop offset="100%" stop-color="#cffafe"/></linearGradient>
        <radialGradient id="g1" cx="20%" cy="20%" r="55%"><stop offset="0%" stop-color="#818cf8" stop-opacity="0.55"/><stop offset="100%" stop-color="#818cf8" stop-opacity="0"/></radialGradient>
        <radialGradient id="g2" cx="82%" cy="28%" r="50%"><stop offset="0%" stop-color="#f472b6" stop-opacity="0.45"/><stop offset="100%" stop-color="#f472b6" stop-opacity="0"/></radialGradient>
        <radialGradient id="g3" cx="65%" cy="85%" r="55%"><stop offset="0%" stop-color="#22d3ee" stop-opacity="0.45"/><stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#bg)"/><rect width="1600" height="900" fill="url(#g1)"/><rect width="1600" height="900" fill="url(#g2)"/><rect width="1600" height="900" fill="url(#g3)"/>
      <path d="M0 540 Q420 390 820 520 T1600 440 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.22"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#09090b"/><stop offset="50%" stop-color="#13111c"/><stop offset="100%" stop-color="#08131a"/></linearGradient>
        <radialGradient id="g1" cx="20%" cy="20%" r="55%"><stop offset="0%" stop-color="#6366f1" stop-opacity="0.34"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0"/></radialGradient>
        <radialGradient id="g2" cx="82%" cy="28%" r="50%"><stop offset="0%" stop-color="#ec4899" stop-opacity="0.24"/><stop offset="100%" stop-color="#ec4899" stop-opacity="0"/></radialGradient>
        <radialGradient id="g3" cx="65%" cy="85%" r="55%"><stop offset="0%" stop-color="#06b6d4" stop-opacity="0.24"/><stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#bg)"/><rect width="1600" height="900" fill="url(#g1)"/><rect width="1600" height="900" fill="url(#g2)"/><rect width="1600" height="900" fill="url(#g3)"/>
      <path d="M0 540 Q420 390 820 520 T1600 440 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.04"/>
    </svg>`),
  },
  {
    id: "prism-wave",
    name: "Prism Wave",
    preview: "linear-gradient(135deg, #ddd6fe 0%, #c4b5fd 45%, #fde68a 100%)",
    darkPreview: "linear-gradient(135deg, #1e1633 0%, #2e1065 55%, #422006 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="pw" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ede9fe"/><stop offset="55%" stop-color="#fae8ff"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#pw)"/>
      <path d="M-100 720 C320 480 620 820 1060 540 C1340 360 1520 420 1700 280 L1700 950 L-100 950 Z" fill="#a78bfa" fill-opacity="0.26"/>
      <path d="M-100 580 C280 340 700 660 1120 410 C1380 250 1540 310 1700 180 L1700 950 L-100 950 Z" fill="#f472b6" fill-opacity="0.16"/>
      <circle cx="1280" cy="190" r="220" fill="#fbbf24" fill-opacity="0.24"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="pw" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d0a16"/><stop offset="55%" stop-color="#170f24"/><stop offset="100%" stop-color="#19130b"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#pw)"/>
      <path d="M-100 720 C320 480 620 820 1060 540 C1340 360 1520 420 1700 280 L1700 950 L-100 950 Z" fill="#8b5cf6" fill-opacity="0.20"/>
      <path d="M-100 580 C280 340 700 660 1120 410 C1380 250 1540 310 1700 180 L1700 950 L-100 950 Z" fill="#ec4899" fill-opacity="0.14"/>
      <circle cx="1280" cy="190" r="220" fill="#f59e0b" fill-opacity="0.16"/>
    </svg>`),
  },
  {
    id: "warm-dusk",
    name: "Warm Dusk",
    preview: "linear-gradient(135deg, #fed7aa 0%, #fda4af 55%, #f5d0fe 100%)",
    darkPreview: "linear-gradient(135deg, #27130a 0%, #3b0d18 55%, #2a1033 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffedd5"/><stop offset="50%" stop-color="#ffe4e6"/><stop offset="100%" stop-color="#fae8ff"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#wd)"/>
      <circle cx="320" cy="240" r="340" fill="#fb923c" fill-opacity="0.28"/>
      <circle cx="1240" cy="680" r="400" fill="#f43f5e" fill-opacity="0.22"/>
      <circle cx="880" cy="260" r="260" fill="#e879f9" fill-opacity="0.18"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#140d0a"/><stop offset="50%" stop-color="#190b10"/><stop offset="100%" stop-color="#140b18"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#wd)"/>
      <circle cx="320" cy="240" r="340" fill="#ea580c" fill-opacity="0.22"/>
      <circle cx="1240" cy="680" r="400" fill="#e11d48" fill-opacity="0.18"/>
      <circle cx="880" cy="260" r="260" fill="#c026d3" fill-opacity="0.14"/>
    </svg>`),
  },
  {
    id: "emerald-mist",
    name: "Emerald Mist",
    preview: "linear-gradient(135deg, #d1fae5 0%, #99f6e4 50%, #e0f2fe 100%)",
    darkPreview: "linear-gradient(135deg, #042018 0%, #062825 55%, #091824 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="em" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="55%" stop-color="#ccfbf1"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#em)"/>
      <circle cx="240" cy="680" r="380" fill="#10b981" fill-opacity="0.24"/>
      <circle cx="1320" cy="220" r="340" fill="#14b8a6" fill-opacity="0.26"/>
      <path d="M0 640 Q540 480 1020 640 T1600 560 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.28"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="em" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#06120e"/><stop offset="55%" stop-color="#071615"/><stop offset="100%" stop-color="#091118"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#em)"/>
      <circle cx="240" cy="680" r="380" fill="#10b981" fill-opacity="0.20"/>
      <circle cx="1320" cy="220" r="340" fill="#14b8a6" fill-opacity="0.20"/>
      <path d="M0 640 Q540 480 1020 640 T1600 560 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.04"/>
    </svg>`),
  },
  {
    id: "midnight-mesh",
    name: "Midnight Mesh",
    preview: "linear-gradient(135deg, #e0e7ff 0%, #ede9fe 55%, #f5d0fe 100%)",
    darkPreview: "linear-gradient(135deg, #18181b 0%, #312e81 55%, #0f172a 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="mml" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#eef2ff"/><stop offset="50%" stop-color="#f3e8ff"/><stop offset="100%" stop-color="#fae8ff"/></linearGradient>
        <radialGradient id="ml1" cx="22%" cy="24%" r="48%"><stop offset="0%" stop-color="#6366f1" stop-opacity="0.28"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0"/></radialGradient>
        <radialGradient id="ml2" cx="80%" cy="76%" r="52%"><stop offset="0%" stop-color="#ec4899" stop-opacity="0.22"/><stop offset="100%" stop-color="#ec4899" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#mml)"/><rect width="1600" height="900" fill="url(#ml1)"/><rect width="1600" height="900" fill="url(#ml2)"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="mm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#09090b"/><stop offset="50%" stop-color="#141418"/><stop offset="100%" stop-color="#18152b"/></linearGradient>
        <radialGradient id="m1" cx="22%" cy="24%" r="48%"><stop offset="0%" stop-color="#6366f1" stop-opacity="0.38"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0"/></radialGradient>
        <radialGradient id="m2" cx="80%" cy="76%" r="52%"><stop offset="0%" stop-color="#ec4899" stop-opacity="0.26"/><stop offset="100%" stop-color="#ec4899" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#mm)"/><rect width="1600" height="900" fill="url(#m1)"/><rect width="1600" height="900" fill="url(#m2)"/>
    </svg>`),
  },
  {
    id: "amber-dune",
    name: "Amber Dune",
    preview: "linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fed7aa 100%)",
    darkPreview: "linear-gradient(135deg, #1c1406 0%, #2d1c07 55%, #24130a 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#fffbeb"/>
      <path d="M0 420 Q450 280 900 440 T1600 380 L1600 900 L0 900 Z" fill="#fde68a" fill-opacity="0.55"/>
      <path d="M0 600 Q500 460 980 610 T1600 540 L1600 900 L0 900 Z" fill="#f59e0b" fill-opacity="0.22"/>
      <circle cx="1220" cy="200" r="160" fill="#fb923c" fill-opacity="0.28"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#120e07"/>
      <path d="M0 420 Q450 280 900 440 T1600 380 L1600 900 L0 900 Z" fill="#b45309" fill-opacity="0.18"/>
      <path d="M0 600 Q500 460 980 610 T1600 540 L1600 900 L0 900 Z" fill="#d97706" fill-opacity="0.16"/>
      <circle cx="1220" cy="200" r="180" fill="#f59e0b" fill-opacity="0.18"/>
    </svg>`),
  },
  {
    id: "arctic-frost",
    name: "Arctic Frost",
    preview: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)",
    darkPreview: "linear-gradient(135deg, #111317 0%, #1c2026 55%, #14171c 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#f8fafc"/>
      <polygon points="0,0 780,0 420,900 0,900" fill="#e2e8f0" fill-opacity="0.55"/>
      <polygon points="1600,0 920,0 1240,900 1600,900" fill="#cbd5e1" fill-opacity="0.38"/>
      <circle cx="800" cy="450" r="320" fill="#ffffff" fill-opacity="0.65"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#0d0f12"/>
      <polygon points="0,0 780,0 420,900 0,900" fill="#27272a" fill-opacity="0.38"/>
      <polygon points="1600,0 920,0 1240,900 1600,900" fill="#3f3f46" fill-opacity="0.22"/>
      <circle cx="800" cy="450" r="320" fill="#ffffff" fill-opacity="0.04"/>
    </svg>`),
  },
  {
    id: "crimson-bloom",
    name: "Crimson Bloom",
    preview: "linear-gradient(135deg, #ffe4e6 0%, #fecdd3 50%, #ede9fe 100%)",
    darkPreview: "linear-gradient(135deg, #1f0a10 0%, #2d0d1a 55%, #1b0f26 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#fff1f2"/>
      <circle cx="340" cy="260" r="360" fill="#fb7185" fill-opacity="0.28"/>
      <circle cx="1260" cy="640" r="380" fill="#c084fc" fill-opacity="0.24"/>
      <path d="M0 700 Q600 520 1200 720 T1600 660 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.35"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#13090d"/>
      <circle cx="340" cy="260" r="360" fill="#e11d48" fill-opacity="0.22"/>
      <circle cx="1260" cy="640" r="380" fill="#9333ea" fill-opacity="0.18"/>
      <path d="M0 700 Q600 520 1200 720 T1600 660 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.03"/>
    </svg>`),
  },
  {
    id: "ocean-depth",
    name: "Ocean Depth",
    preview: "linear-gradient(135deg, #ccfbf1 0%, #bae6fd 55%, #e0f2fe 100%)",
    darkPreview: "linear-gradient(135deg, #090d16 0%, #0d3b3e 55%, #0c2d48 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="odl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0fdfa"/><stop offset="55%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#ecfeff"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#odl)"/>
      <circle cx="1280" cy="240" r="360" fill="#14b8a6" fill-opacity="0.20"/>
      <circle cx="280" cy="720" r="380" fill="#0ea5e9" fill-opacity="0.18"/>
      <path d="M0 620 Q480 480 960 620 T1600 540 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.32"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="od" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#090d16"/><stop offset="55%" stop-color="#0d2a2d"/><stop offset="100%" stop-color="#0a1f32"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#od)"/>
      <circle cx="1280" cy="240" r="360" fill="#14b8a6" fill-opacity="0.22"/>
      <circle cx="280" cy="720" r="380" fill="#0ea5e9" fill-opacity="0.18"/>
      <path d="M0 620 Q480 480 960 620 T1600 540 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.04"/>
    </svg>`),
  },
  {
    id: "mono-slate",
    name: "Mono Slate",
    preview: "linear-gradient(135deg, #f4f4f5 0%, #e4e4e7 50%, #f4f4f5 100%)",
    darkPreview: "linear-gradient(135deg, #27272a 0%, #3f3f46 50%, #18181b 100%)",
    url: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#f4f4f5"/>
      <circle cx="280" cy="220" r="360" fill="#d4d4d8" fill-opacity="0.45"/>
      <circle cx="1320" cy="700" r="420" fill="#e4e4e7" fill-opacity="0.65"/>
      <path d="M0 560 Q560 400 1120 560 T1600 480 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.45"/>
    </svg>`),
    darkUrl: svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#111113"/>
      <circle cx="280" cy="220" r="360" fill="#3f3f46" fill-opacity="0.30"/>
      <circle cx="1320" cy="700" r="420" fill="#27272a" fill-opacity="0.42"/>
      <path d="M0 560 Q560 400 1120 560 T1600 480 L1600 900 L0 900 Z" fill="#ffffff" fill-opacity="0.04"/>
    </svg>`),
  },
];

export function resolveWallpaperUrl(
  wallpaperId: string,
  customWallpaper: string | null,
  mode: ResolvedThemeMode = "light"
): string | null {
  if (wallpaperId === "custom" && customWallpaper) {
    return customWallpaper;
  }
  if (!wallpaperId || wallpaperId === "none") {
    return null;
  }
  const found = WALLPAPERS.find((w) => w.id === wallpaperId);
  if (!found) return null;
  return mode === "dark" && found.darkUrl ? found.darkUrl : found.url;
}

/**
 * Compresses a user-selected image File into a lightweight WebP/JPEG data URL
 * suitable for persisting in localStorage.
 */
export function compressWallpaperFile(
  file: File,
  maxWidth = 1920,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        try {
          const out = canvas.toDataURL("image/webp", quality);
          resolve(out.startsWith("data:image/webp") ? out : canvas.toDataURL("image/jpeg", quality));
        } catch {
          resolve(String(reader.result));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
