export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) {
    return { r: 49, g: 87, b: 200 };
  }
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function darkenHex(hex: string, amount = 0.14): string {
  const { r, g, b } = hexToRgb(hex);
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const nr = clamp(r * (1 - amount));
  const ng = clamp(g * (1 - amount));
  const nb = clamp(b * (1 - amount));
  return `#${nr.toString(16).padStart(2, "0")}${ng
    .toString(16)
    .padStart(2, "0")}${nb.toString(16).padStart(2, "0")}`;
}

export function buildBrandCssVars(primaryHex: string, accentHex?: string): Record<string, string> {
  const { r, g, b } = hexToRgb(primaryHex);
  const accent = accentHex || primaryHex;
  const aRgb = hexToRgb(accent);

  return {
    "--brand": primaryHex,
    "--brand-hover": darkenHex(primaryHex, 0.14),
    "--brand-soft": `rgba(${r}, ${g}, ${b}, 0.09)`,
    "--brand-softer": `rgba(${r}, ${g}, ${b}, 0.045)`,
    "--brand-border": `rgba(${r}, ${g}, ${b}, 0.24)`,
    "--brand-glow": `rgba(${r}, ${g}, ${b}, 0.18)`,
    "--brand-accent": accent,
    "--brand-accent-soft": `rgba(${aRgb.r}, ${aRgb.g}, ${aRgb.b}, 0.12)`,
  };
}

export const BRAND_COLOR_PRESETS = [
  { name: "Quizora Blue", primary: "#3157C8", accent: "#2646A8" },
  { name: "Emerald Academy", primary: "#16A36A", accent: "#0F766E" },
  { name: "Slate Navy", primary: "#172033", accent: "#3157C8" },
  { name: "Crimson Prep", primary: "#DC5555", accent: "#B91C1C" },
  { name: "Amber Classic", primary: "#B45309", accent: "#E5A12B" },
  { name: "Deep Teal", primary: "#0F766E", accent: "#16A36A" },
];
