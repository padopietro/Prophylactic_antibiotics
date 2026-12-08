// Generated from Natural Earth (world-atlas) — pin positions in % of each map image.
// Regenerate together with public/world-map.svg and public/europe-map.svg.

export interface MapPin {
  /** ISO 3166-1 alpha-2 country code. */
  code: string;
  x: number;
  y: number;
}

export const WORLD_PINS: readonly MapPin[] = [
  { code: "ZA", x: 56.6, y: 77.1 },
  { code: "CO", x: 29.5, y: 52.3 },
  { code: "GH", x: 49.7, y: 49.2 },
  { code: "IN", x: 71.5, y: 38.1 },
  { code: "CH", x: 51.9, y: 21.4 },
  { code: "NL", x: 51.3, y: 18.1 },
  { code: "AU", x: 85.9, y: 74.5 },
  { code: "CN", x: 76.3, y: 28.7 },
  { code: "IT", x: 53, y: 24.1 },
  { code: "GB", x: 49.4, y: 17.2 },
];

export const EUROPE_PINS: readonly MapPin[] = [
  { code: "GB", x: 32.6, y: 26.7 },
  { code: "CH", x: 60.6, y: 59.7 },
  { code: "NL", x: 54, y: 36.1 },
  { code: "IT", x: 70.1, y: 74.8 },
];

/** Countries also shown in the Europe inset (their world pins overlap). */
export const EUROPE_CODES: readonly string[] = ["GB", "CH", "IT", "NL"];
