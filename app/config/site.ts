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
  themeColor: "#0e7490",
  /**
   * Study emblem in /public (SVG or PNG), used in the header, footer and home hero.
   * Set to undefined to fall back to a placeholder mark and an empty hero slot.
   */
  logo: "/logo-mark.png" as string | undefined,
  /** Optional 1200×630 PNG/JPG in /public, e.g. "/og-image.png". */
  ogImage: undefined as string | undefined,
  twitterHandle: undefined as string | undefined,
} as const;

/** External resources linked from the site. "#" marks a link that is not available yet. */
export const EXTERNAL_LINKS = {
  studyDocuments: "#", // TODO(content): protocol and original study documents (folder or page)
  publication: "#", // TODO(content): published paper (open access)
  translations: "#", // TODO(content): translated study materials
  dataCollection: "#", // TODO(content): REDCap Cloud project URL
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
export const INSTITUTIONS: ReadonlyArray<{ name: string; country: string; href?: string; logo?: string }> = [
  { name: "Oxford University Hospitals NHS Foundation Trust", country: "UK" },
  { name: "University of Oxford", country: "UK" },
  { name: "Ente Ospedaliero Cantonale, Lugano", country: "Switzerland" },
  { name: "Fondazione IRCCS Policlinico San Matteo", country: "Italy" },
  { name: "University of Pavia", country: "Italy" },
  { name: "University of Cambridge", country: "UK" },
  { name: "Swansea Bay University Health Board", country: "UK" },
  { name: "King's College Hospital NHS Foundation Trust", country: "UK" },
  { name: "Cardiff Metropolitan University", country: "UK" },
  { name: "Radboudumc", country: "Netherlands" },
  { name: "University of Western Australia", country: "Australia" },
  { name: "University of Ghana Medical School", country: "Ghana" },
  { name: "Korle Bu Teaching Hospital", country: "Ghana" },
  { name: "Universidad de La Sabana", country: "Colombia" },
  { name: "University of KwaZulu-Natal", country: "South Africa" },
  { name: "Zhejiang University School of Medicine", country: "China" },
  { name: "All India Institute of Medical Sciences", country: "India" },
];
