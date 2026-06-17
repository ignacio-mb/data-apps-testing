import type { MetabaseTheme } from "@metabase/embedding-sdk-react";

// World Cup pitch-green + gold. `charts` must be vivid (pale tints render invisible
// labels) and `background`/`text-primary` are paired so SDK widgets stay legible.
export const sdkTheme: MetabaseTheme = {
  colors: {
    brand: "#0b6e4f",
    "brand-hover": "#085c41",
    positive: "#0b6e4f",
    negative: "#d64545",
    charts: ["#0b6e4f", "#ffcc29", "#2f6fed", "#e2571e", "#7b3fe4", "#0fa3a3", "#d6336c", "#7a8b1c"],
    background: "white",
    "background-secondary": "#f5f8f6",
    "text-primary": "#13212b",
    "text-secondary": "#4b5563",
    "text-tertiary": "#6b7280",
  },
  fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
};
