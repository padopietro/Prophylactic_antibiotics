/**
 * Steering committee members, in protocol order (names and affiliations from the study protocol).
 *
 * To add a photo: put a square image (at least 480×480 px) in `public/team/` and set
 * `photo: "team/name-surname.webp"`. Members without a photo show their initials.
 */
export type CommitteeRole = "jointLead" | "patientRepresentative";

export interface CommitteeMember {
  name: string;
  /** Shown as a badge; translated in `pages.steeringCommittee.roles`. */
  role?: CommitteeRole;
  affiliations: ReadonlyArray<{
    department?: string;
    institution: string;
    /** ISO 3166-1 alpha-2 code; the country name is localised automatically. */
    country: string;
  }>;
  /** Path in /public. */
  photo?: string;
  /** Optional institutional profile page. */
  href?: string;
}

export const COMMITTEE: readonly CommitteeMember[] = [
  {
    name: "Ilenia Mascherona",
    role: "jointLead",
    affiliations: [
      {
        department: "Emergency Department",
        institution: "Regional Hospital of Lugano, Ente Ospedaliero Cantonale",
        country: "CH",
      },
    ],
  },
  {
    name: "Santi Di Pietro",
    role: "jointLead",
    affiliations: [
      {
        department: "Emergency Department",
        institution: "Fondazione IRCCS Policlinico San Matteo, Pavia",
        country: "IT",
      },
      {
        department: "Emergency Medicine Research Oxford (EMROx)",
        institution: "Oxford University Hospitals NHS Foundation Trust",
        country: "GB",
      },
    ],
  },
  {
    name: "Ceri Battle",
    affiliations: [
      { department: "Physiotherapy Department", institution: "Swansea Bay University Health Board", country: "GB" },
    ],
  },
  {
    name: "David Metcalfe",
    affiliations: [
      {
        department: "Kadoorie Institute for Trauma, Emergency & Critical Care",
        institution: "University of Oxford",
        country: "GB",
      },
    ],
  },
  {
    name: "Michael Bath",
    affiliations: [
      {
        department: "International Health Systems Group, Department of Engineering",
        institution: "University of Cambridge",
        country: "GB",
      },
    ],
  },
  {
    name: "Alex Novak",
    affiliations: [
      {
        department: "Emergency Medicine Research Oxford (EMROx)",
        institution: "Oxford University Hospitals NHS Foundation Trust",
        country: "GB",
      },
    ],
  },
  {
    name: "Grant Waterer",
    affiliations: [
      { department: "School of Medicine", institution: "University of Western Australia, Perth", country: "AU" },
    ],
  },
  {
    name: "Edward Baker",
    affiliations: [
      {
        department: "Emergency Department",
        institution: "King's College Hospital NHS Foundation Trust, London",
        country: "GB",
      },
    ],
  },
  {
    name: "Joachim Amoako",
    affiliations: [
      { department: "Department of Surgery", institution: "University of Ghana Medical School, Accra", country: "GH" },
      { department: "Department of Surgery", institution: "Korle Bu Teaching Hospital, Accra", country: "GH" },
    ],
  },
  {
    name: "Jane Barnett",
    role: "patientRepresentative",
    affiliations: [
      {
        department: "Cardiff School of Sport and Health Sciences",
        institution: "Cardiff Metropolitan University",
        country: "GB",
      },
    ],
  },
  {
    name: "Jeroen Schouten",
    affiliations: [
      { department: "Department of Intensive Care Medicine", institution: "Radboudumc, Nijmegen", country: "NL" },
    ],
  },
  {
    name: "Eder Caceres",
    affiliations: [
      {
        department: "Unisabana Center for Translational Science",
        institution: "Universidad de La Sabana, Chía",
        country: "CO",
      },
      {
        department: "Critical Care Department",
        institution: "Clínica Universidad de La Sabana, Chía",
        country: "CO",
      },
    ],
  },
  {
    name: "Timothy C Hardcastle",
    affiliations: [
      {
        department: "Department of Surgical Sciences, Nelson R Mandela School of Medicine",
        institution: "University of KwaZulu-Natal, Durban",
        country: "ZA",
      },
    ],
  },
  {
    name: "Zhongheng Zhang",
    affiliations: [
      {
        department: "Department of Emergency Medicine, Sir Run Run Shaw Hospital",
        institution: "Zhejiang University School of Medicine, Hangzhou",
        country: "CN",
      },
    ],
  },
  {
    name: "Dinesh Bagaria",
    affiliations: [
      {
        department: "Division of Trauma Surgery & Critical Care, Jai Prakash Narayan Apex Trauma Centre",
        institution: "All India Institute of Medical Sciences, New Delhi",
        country: "IN",
      },
    ],
  },
  {
    name: "Luigia Scudeller",
    affiliations: [
      {
        department: "Scientific Direction",
        institution: "Fondazione IRCCS Policlinico San Matteo, Pavia",
        country: "IT",
      },
    ],
  },
  {
    name: "Roberta Petrino",
    affiliations: [
      {
        department: "Emergency Department",
        institution: "Regional Hospital of Lugano, Ente Ospedaliero Cantonale",
        country: "CH",
      },
    ],
  },
  {
    name: "Stefano Perlini",
    affiliations: [
      {
        department: "Emergency Department",
        institution: "Fondazione IRCCS Policlinico San Matteo, Pavia",
        country: "IT",
      },
      {
        department: "Emergency Medicine Research Unit, Department of Internal Medicine and Therapeutics",
        institution: "University of Pavia",
        country: "IT",
      },
    ],
  },
];
