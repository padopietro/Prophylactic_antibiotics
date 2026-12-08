/**
 * PATHOS study facts used by the progress page and structured data (schema.org MedicalStudy).
 * Labels are translated in the dictionaries; only data lives here.
 * Source: PATHOS study protocol.
 */

export type StudyMetricId = "centres" | "patients";

export type StudyPhaseId = "protocol" | "ethics" | "registration" | "pilot" | "dataCollection" | "analysis";
export type StudyPhaseStatus = "done" | "current" | "upcoming";

export interface StudyMetric {
  id: StudyMetricId;
  current: number;
  target: number;
}

export const STUDY = {
  acronym: "PATHOS",
  /** Full name; letters in [brackets] form the acronym and are highlighted in the hero. */
  expansion: "[P]rophylactic [A]ntibiotics in [THO]racic trauma – observational [S]tudy",
  /** schema.org MedicalStudyStatus: ActiveNotRecruiting | Completed | EnrollingByInvitation | NotYetRecruiting | Recruiting | ResultsAvailable | Suspended | Terminated | Withdrawn */
  status: "NotYetRecruiting",
  /** ISO date (YYYY-MM-DD) of the last progress update. */
  lastUpdated: "2026-11-28",
  dataCollection: { start: "2027-04-01", end: "2027-12-31" },
  healthConditions: ["Rib fractures", "Blunt thoracic trauma", "Pneumonia"],
  studySubject: "Prophylactic antibiotics",
  sponsor: "Fondazione IRCCS Policlinico San Matteo",
  /** Study phases in order; update `status` as the study moves on (shown on the progress page). */
  phases: [
    { id: "protocol", status: "done" },
    { id: "ethics", status: "current" },
    { id: "registration", status: "upcoming" },
    { id: "pilot", status: "upcoming" },
    { id: "dataCollection", status: "upcoming" },
    { id: "analysis", status: "upcoming" },
  ] satisfies Array<{ id: StudyPhaseId; status: StudyPhaseStatus }>,
  /** Recruitment so far vs protocol targets (150 centres × ~20 patients). */
  metrics: [
    { id: "centres", current: 0, target: 150 },
    { id: "patients", current: 0, target: 3000 },
  ] satisfies StudyMetric[],
} as const;
