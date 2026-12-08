/**
 * Global, language-independent site settings.
 * Translatable copy lives in `app/i18n/dictionaries/*`.
 *
 * TODO(content): replace the remaining placeholder values marked below before launch.
 */

const DEFAULT_SITE_URL = "https://padopietro.github.io/Prophylactic_antibiotics";

/** Public origin + base path, without trailing slash. Set VITE_SITE_URL per environment. */
const siteUrl = (import.meta.env.VITE_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/+$/, "");

export const SITE = {
  url: siteUrl,
  name: "PATHOS Study",
  shortName: "PATHOS",
  themeColor: "#0c2c4e",
  /**
   * Study emblem in /public (SVG or PNG), used in the header, footer and home hero.
   * Set to undefined to fall back to a placeholder mark and an empty hero slot.
   */
  logo: "/logo-mark.webp" as string | undefined,
  /** Optional 1200×630 PNG/JPG in /public, e.g. "/og-image.png". */
  ogImage: "/og-image.png" as string | undefined,
  twitterHandle: undefined as string | undefined,
} as const;

/** External resources linked from the site. "#" marks a link that is not available yet. */
export const EXTERNAL_LINKS = {
  studyDocuments: "#", // TODO(content): protocol and original study documents (folder or page)
  publication: "#", // TODO(content): published paper (open access)
  translations: "#", // TODO(content): translated study materials
  dataCollection: "#", // TODO(content): REDCap Cloud project URL
  tern: "#", // TODO(content): official TERN (Trainee Emergency Research Network) website
} as const;

export const CONTACT: { email: string; phone?: string; addressLines: readonly string[] } = {
  email: "santi.dipietro@unipv.it",
  addressLines: ["Emergency Department", "Fondazione IRCCS Policlinico San Matteo", "Pavia, Italy"],
};

export const SOCIAL_LINKS: ReadonlyArray<{ name: string; href: string }> = [
  // TODO(content): e.g. { name: "X", href: "https://x.com/..." }
];

/**
 * Institutions represented in the steering committee (protocol affiliations).
 * Add `logo` (path in /public) and `href` when available.
 */
export const INSTITUTIONS: ReadonlyArray<{
  name: string;
  /** ISO 3166-1 alpha-2 code; the country name is localised automatically. */
  country: string;
  href?: string;
  logo?: string;
}> = [
  { name: "Oxford University Hospitals NHS Foundation Trust", country: "GB" },
  { name: "University of Oxford", country: "GB" },
  { name: "Ente Ospedaliero Cantonale, Lugano", country: "CH" },
  { name: "Fondazione IRCCS Policlinico San Matteo", country: "IT" },
  { name: "University of Pavia", country: "IT" },
  { name: "University of Cambridge", country: "GB" },
  { name: "Swansea Bay University Health Board", country: "GB" },
  { name: "King's College Hospital NHS Foundation Trust", country: "GB" },
  { name: "Cardiff Metropolitan University", country: "GB" },
  { name: "Radboudumc", country: "NL" },
  { name: "University of Western Australia", country: "AU" },
  { name: "University of Ghana Medical School", country: "GH" },
  { name: "Korle Bu Teaching Hospital", country: "GH" },
  { name: "Universidad de La Sabana", country: "CO" },
  { name: "University of KwaZulu-Natal", country: "ZA" },
  { name: "Zhejiang University School of Medicine", country: "CN" },
  { name: "All India Institute of Medical Sciences", country: "IN" },
];
