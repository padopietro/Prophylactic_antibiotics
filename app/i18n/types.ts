import type { CommitteeRole } from "~/config/committee";
import type { PageId } from "~/config/pages";
import type { StudyMetricId, StudyPhaseId, StudyPhaseStatus } from "~/config/study";

/**
 * Shape of a translation dictionary. Every locale must provide every key,
 * so TypeScript flags any missing translation at build time.
 */

export interface SeoCopy {
  /** ~50–60 characters, primary keyword first. */
  title: string;
  /** ~140–160 characters, a readable summary that invites the click. */
  description: string;
}

export interface TextSection {
  heading: string;
  paragraphs: string[];
  /** Optional bullet list rendered after the paragraphs. */
  items?: string[];
}

export interface ContentPageCopy {
  seo: SeoCopy;
  eyebrow: string;
  title: string;
  lead: string;
  sections: TextSection[];
}

export type QuickLinkId =
  "originalStudies" | "readPaper" | "healthcareProfessionals" | "patientsPublic" | "translations";

export interface Dictionary {
  common: {
    skipToContent: string;
    mainNavigation: string;
    openMenu: string;
    closeMenu: string;
    changeLanguage: string;
    switchToDarkTheme: string;
    switchToLightTheme: string;
    breadcrumb: string;
    backToTop: string;
    externalLink: string;
    comingSoon: string;
    onThisPage: string;
  };
  nav: Record<PageId, string>;
  footer: {
    tagline: string;
    contactHeading: string;
    navigationHeading: string;
    followHeading: string;
    rights: string;
  };
  pages: {
    home: {
      seo: SeoCopy;
      hero: {
        eyebrow: string;
        title: string;
        lead: string;
        primaryCta: string;
        secondaryCta: string;
        /** Key figures shown under the hero, e.g. { value: "150", label: "centres" }. */
        facts: Array<{ value: string; label: string }>;
      };
      quickLinks: { heading: string } & Record<QuickLinkId, { title: string; description: string }>;
      design: {
        heading: string;
        intro: string;
        steps: Array<{ title: string; description: string }>;
      };
      quote: { text: string; author: string; role: string };
      institutions: {
        heading: string;
        intro: string;
        /** Alt text of the world map that highlights the countries involved. */
        mapAlt: string;
        countriesLabel: string;
        institutionsLabel: string;
        /** Caption of the Europe inset on the map. */
        europeLabel: string;
      };
    };
    about: ContentPageCopy;
    steeringCommittee: Omit<ContentPageCopy, "sections"> & {
      /** What the committee does. */
      about: {
        heading: string;
        intro: string;
        tasks: Array<{ title: string; description: string }>;
      };
      /** Groups working alongside the committee. */
      network: { heading: string; items: Array<{ title: string; description: string }> };
      leadsHeading: string;
      membersHeading: string;
      roles: Record<CommitteeRole, string>;
    };
    healthcareProfessionals: ContentPageCopy & { dataCollectionCta: string };
    patientsPublic: ContentPageCopy;
    studyProgress: ContentPageCopy & {
      metricsHeading: string;
      lastUpdated: string;
      ofTarget: string;
      metrics: Record<StudyMetricId, string>;
      /** Shown instead of the recruitment figures until data collection starts. */
      metricsPending: string;
      phases: {
        heading: string;
        intro: string;
        status: Record<StudyPhaseStatus, string>;
        items: Record<StudyPhaseId, { title: string; description: string }>;
      };
    };
  };
  notFound: {
    seo: SeoCopy;
    title: string;
    lead: string;
    cta: string;
  };
}
