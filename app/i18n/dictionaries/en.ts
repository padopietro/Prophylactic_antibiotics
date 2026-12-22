import type { Dictionary } from "../types";

/**
 * English (default locale). Content based on the PATHOS study protocol.
 */
export const en: Dictionary = {
  common: {
    skipToContent: "Skip to main content",
    mainNavigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    changeLanguage: "Change language",
    switchToDarkTheme: "Switch to dark theme",
    switchToLightTheme: "Switch to light theme",
    breadcrumb: "Breadcrumb",
    backToTop: "Back to top",
    externalLink: "(external link)",
    comingSoon: "Coming soon",
    onThisPage: "On this page",
  },
  nav: {
    home: "Home",
    about: "About the study",
    steeringCommittee: "Committee",
    healthcareProfessionals: "Healthcare professionals",
    patientsPublic: "Patients & public",
    studyProgress: "Study progress",
  },
  footer: {
    tagline:
      "PATHOS – Prophylactic Antibiotics in THOracic trauma, an international observational study of antibiotic use in adults with rib fractures.",
    contactHeading: "Contact",
    navigationHeading: "Explore",
    followHeading: "Follow us",
    rights: "All rights reserved.",
  },
  pages: {
    home: {
      seo: {
        title: "PATHOS Study | Prophylactic Antibiotics in Rib Fractures",
        description:
          "PATHOS is an international observational study of prophylactic antibiotic use in adults with rib fractures after blunt thoracic trauma, across 150 centres.",
      },
      hero: {
        eyebrow: "International observational study · Data collection 2027",
        title: "Prophylactic antibiotics in blunt thoracic trauma and rib fractures",
        lead: "Pneumonia is one of the most serious complications of rib fractures, yet there is no evidence on whether patients who do not need a chest drain should receive preventive antibiotics. PATHOS will describe how antibiotics are used for these patients around the world.",
        primaryCta: "Join as a centre",
        secondaryCta: "About the study",
        facts: [
          { value: "150", label: "Target centres" },
          { value: "3,000", label: "Target patients" },
          { value: "30 days", label: "Data collection window" },
        ],
      },
      quickLinks: {
        heading: "Explore PATHOS",
        originalStudies: {
          title: "Original study documents",
          description: "Protocol, data collection forms and supporting documents.",
        },
        readPaper: {
          title: "Read the paper",
          description: "Published protocol and results, free to read in open-access journals.",
        },
        healthcareProfessionals: {
          title: "For healthcare professionals",
          description: "Eligibility, data collection with REDCap and how to join as a centre.",
        },
        patientsPublic: {
          title: "For patients and public",
          description: "What the study is about and how information is protected.",
        },
        translations: {
          title: "Translations",
          description: "Study materials in other languages.",
        },
      },
      design: {
        heading: "Study design",
        intro:
          "A prospective, international, multicentre cohort study of adults with radiologically confirmed rib fractures from blunt thoracic trauma.",
        steps: [
          {
            title: "Centres worldwide",
            description:
              "Hospitals recruited through existing trauma networks, across continents, income levels and healthcare systems, including at least one major trauma centre per country.",
          },
          {
            title: "Eligible patients",
            description:
              "Adults (18 years or over) attending the emergency department with one or more radiologically confirmed rib fractures, whether discharged or admitted.",
          },
          {
            title: "30-day data collection",
            description:
              "Each centre includes all eligible patients over a 30-day window between April and December 2027, with follow-up to discharge, day 30 of hospital stay or death.",
          },
          {
            title: "Local study teams",
            description:
              "One local lead and up to three collaborators per centre enter data into REDCap; independent validators check 10% of cases in selected centres.",
          },
        ],
      },
      quote: {
        text: "PATHOS will provide important baseline evidence on the scale and variability of prophylactic antibiotic use in this population, to support the design of a future randomised controlled trial.",
        author: "PATHOS Steering Committee",
        role: "Study protocol",
      },
      institutions: {
        heading: "Steering committee institutions",
        intro:
          "PATHOS is sponsored by Fondazione IRCCS Policlinico San Matteo (Pavia, Italy) and led by a multidisciplinary steering committee from these institutions. In the United Kingdom, the study is delivered through [TERN](tern), the Trainee Emergency Research Network.",
        mapAlt: "World map highlighting the countries of the PATHOS steering committee institutions",
        countriesLabel: "countries",
        institutionsLabel: "institutions",
        europeLabel: "Europe",
      },
    },
    about: {
      seo: {
        title: "About PATHOS | Antibiotics for Rib Fractures Study",
        description:
          "Why PATHOS is needed: background on blunt chest trauma, pneumonia after rib fractures, the evidence gap on prophylactic antibiotics, study aims and committee.",
      },
      eyebrow: "About the study",
      title: "Why PATHOS is needed",
      lead: "PATHOS (Prophylactic Antibiotics in THOracic trauma – observational Study) is a prospective international cohort study that will characterise antibiotic use and clinical outcomes in adults with rib fractures from blunt thoracic trauma.",
      sections: [
        {
          heading: "A global burden",
          paragraphs: [
            "Blunt thoracic trauma accounts for **more than 15% of all trauma-related admissions** to emergency departments worldwide and is an **independent predictor of mortality**. Rib fractures are the most frequent injury associated with blunt chest trauma.",
            "The Global Burden of Disease Study 2019 estimated **4.1 million new cases** of sternal and rib fractures worldwide, accounting for about 191,000 years lived with disability. The absolute burden of these injuries is projected to keep increasing through 2030.",
          ],
        },
        {
          heading: "Pneumonia after rib fractures",
          paragraphs: [
            "Pneumonia is **one of the most impactful complications** of rib fractures. Pain limits breathing and coughing, which can lead to retained secretions, collapse of parts of the lung and bacterial growth.",
            "In patients with severe thoracic trauma requiring mechanical ventilation, pneumonia may develop **early (before 48 hours)** as community-related, also called trauma-associated, pneumonia, or **after day 4** as ventilator-associated pneumonia.",
            "Pneumonia is also observed in hospitalised thoracic trauma patients who do not require mechanical ventilation, with varying incidence according to the different design of observational studies (4.3%–24.5%). In a large analysis of more than 17,000 patients with rib fractures, pneumonia (6%) was associated with a **3.5-fold higher odds of death**. **Older adults and people with chronic lung disease** are especially at risk, even after one or two rib fractures.",
          ],
        },
        {
          heading: "The evidence gap",
          paragraphs: [
            "Randomised trials and a meta-analysis support prophylactic antibiotics **only for chest trauma requiring a chest drain**, a practice endorsed by guidelines. Many patients with rib fractures **need neither a chest drain nor intubation**, yet remain at risk of pneumonia.",
            "**No trial has studied prophylactic antibiotics in this broader population**. Decisions to prescribe or withhold them are therefore driven by clinician preference, local practice or institutional protocols. A recent survey of emergency clinicians in Europe and the UK found **substantial variation between countries**.",
          ],
        },
        {
          heading: "Aims",
          paragraphs: [
            "The primary aim is to determine **how often prophylactic antibiotics are used** in adults with blunt thoracic trauma and radiologically confirmed rib fractures who do not require a chest drain. Secondary aims are to:",
          ],
          items: [
            "**Quantify variation in prescribing** across countries, healthcare systems, hospital types and specialties, and the patient and injury characteristics associated with it.",
            "**Describe how antibiotics are used**: timing, setting, duration, route, class and adverse events.",
            "**Describe outcomes**: in-hospital pneumonia and mortality, intensive care admission, mechanical ventilation and length of stay.",
            "**Describe care pathways** and specialties involved, including the use of protocols and prediction tools such as the STUMBL score or RibScore.",
          ],
        },
        {
          heading: "Steering committee",
          paragraphs: [
            "The study is overseen by a **global, multidisciplinary steering committee** spanning emergency medicine, anaesthesia and intensive care, physiotherapy, surgery and respiratory medicine. It also includes experts in antimicrobial stewardship and resistance, a clinical epidemiologist and a patient representative. An international advisory committee is being formed to support delivery across regions.",
            "Members: **Ilenia Mascherona and Santi Di Pietro** (joint leads), Ceri Battle, David Metcalfe, Michael Bath, Alex Novak, Grant Waterer, Edward Baker, Joachim Amoako, Jane Barnett, Jeroen Schouten, Eder Caceres, Timothy C Hardcastle, Zhongheng Zhang, Dinesh Bagaria, Luigia Scudeller, Roberta Petrino and Stefano Perlini.",
            "[Meet the steering committee](steeringCommittee)",
          ],
        },
        {
          heading: "Towards a randomised trial",
          paragraphs: [
            "As an observational study, PATHOS cannot show whether prophylactic antibiotics prevent pneumonia. It will instead identify the patient groups and settings in which they are most often prescribed, providing the evidence needed to design a **large placebo-controlled randomised trial**.",
          ],
        },
      ],
    },
    steeringCommittee: {
      seo: {
        title: "PATHOS Steering Committee | Members and Institutions",
        description:
          "Meet the PATHOS steering committee: the clinicians, researchers and patient representative leading the study of antibiotic use after rib fractures.",
      },
      eyebrow: "Steering committee",
      title: "The people behind PATHOS",
      lead: "PATHOS is led by a multidisciplinary group of clinicians, researchers and a patient representative working across ten countries.",
      about: {
        heading: "What the committee does",
        intro: "The steering committee guides the study, from its design to the publication of the results.",
        tasks: [
          {
            title: "Designs the study",
            description: "It developed the study protocol. The patient representative helped design and write it.",
          },
          {
            title: "Oversees its conduct",
            description:
              "It oversees the study in the participating countries, from the pilot phase to data collection.",
          },
          {
            title: "Shares the results",
            description:
              "The findings will be interpreted with patients and published in open-access journals, free for anyone to read.",
          },
        ],
      },
      network: {
        heading: "Working with the committee",
        items: [
          {
            title: "International advisory committee",
            description: "It is being formed to support the delivery of the study across regions.",
          },
          {
            title: "Trainee Emergency Research Network",
            description: "[TERN](tern) runs the study across the participating centres in the United Kingdom.",
          },
          {
            title: "Local teams",
            description:
              "In each centre, a local lead and up to three collaborators collect the data. [Find out how to take part](healthcareProfessionals)",
          },
        ],
      },
      leadsHeading: "Joint leads",
      membersHeading: "Members",
      roles: { jointLead: "Joint lead", patientRepresentative: "Patient representative" },
    },
    healthcareProfessionals: {
      seo: {
        title: "Join PATHOS | Information for Clinicians and Centres",
        description:
          "How centres join PATHOS: eligibility and exclusion criteria, 30-day data collection in REDCap, local team roles, antibiotic classification and approvals.",
      },
      eyebrow: "Healthcare professionals",
      title: "Information for healthcare professionals",
      lead: "PATHOS is recruiting hospitals worldwide that manage adults with rib fractures. Each centre collects routine data on consecutive eligible patients over a 30-day window in 2027.",
      sections: [
        {
          heading: "Which centres can take part",
          paragraphs: [
            "Centres are recruited through existing trauma networks to represent countries from different continents, World Bank income levels and healthcare systems. In each country we aim to include different types of hospital, including **at least one major trauma centre**.",
            "In the United Kingdom, the study is delivered by [TERN](tern) (Trainee Emergency Research Network). TERN provides a network of centres and collaborators who have already worked together on previous TERN research projects, and runs the study across the participating UK centres.",
            "Centres must be able to collect demographics, medical history, imaging findings and antibiotic prescriptions for both emergency department and ward care. **Electronic health records are preferred**; paper or hybrid records are accepted if data completeness and quality can be ensured.",
          ],
        },
        {
          heading: "Local study team",
          paragraphs: [],
          items: [
            "**One local lead and up to three collaborators** responsible for data collection and entry.",
            "In selected centres, an **independent data validator** reviews case ascertainment for 10% of reported cases.",
            "The local lead completes a **centre survey** on hospital setting, infrastructure and capacity.",
            "**A pilot phase** in several centres will confirm feasibility; pilot data are not included in the final dataset.",
          ],
        },
        {
          heading: "Patient eligibility",
          paragraphs: [
            "Include **all adults (18 years or over)** attending the emergency department with **one or more radiologically confirmed rib fractures** who are either discharged home or admitted to any ward, including intensive care. Exclude patients with:",
          ],
          items: [
            "Old or pathological rib fractures",
            "Rib fractures caused by cardiopulmonary resuscitation",
            "Rib fractures from penetrating trauma",
            "More than 30% of required data points missing",
          ],
        },
        {
          heading: "Data collection",
          paragraphs: [
            "Each centre chooses one or more **30-day periods between 1 April and 31 December 2027** and includes all eligible patients. Patients are followed until discharge from the emergency department or, if admitted, up to day 30 of hospital stay or death.",
            "Data come **only from patient records** and are entered into a secure REDCap database managed by the study team, or recorded on paper forms and uploaded later. Patients are identified by a unique alphanumeric code. All data must be submitted **within 30 days of the end** of the centre's collection period.",
            "Injuries are assessed with the best available imaging (CT, then x-ray, then ultrasound). Antibiotics given for other indications, such as open fractures or contaminated wounds, are recorded, and **patients who need a chest drain are analysed separately**.",
          ],
        },
        {
          heading: "Classifying antibiotic use",
          paragraphs: [
            "When no other indication is documented, antibiotics are presumed to be given for the chest injury and **classified as prophylactic or therapeutic** using the information available at the first dose. Treatment is considered therapeutic when **pneumonia criteria are met**:",
          ],
          items: [
            "**Radiological (at least one):** new consolidation on chest x-ray, CT findings or lung ultrasound features consistent with pneumonia.",
            "**Clinical (at least two):** fever ≥ 38 °C, productive cough with purulent sputum, worsening respiratory symptoms, crackles or rales.",
            "**Microbiological (at least one):** positive respiratory or blood cultures.",
          ],
        },
        {
          heading: "Approvals and data access",
          paragraphs: [
            "**The study does not change clinical care** and uses routine records only. The protocol is submitted to the ethics committee of the sponsor, Fondazione IRCCS Policlinico San Matteo. Every other centre obtains the approvals required by its hospital and national regulations, including the consent approach, before uploading data.",
            "The study will be **pre-registered on ClinicalTrials.gov** and reported following the STROBE guidelines. Collaborators can access their own centre's data throughout the study, and all results will be **published in open-access journals**.",
          ],
        },
      ],
      dataCollectionCta: "Go to REDCap",
    },
    patientsPublic: {
      seo: {
        title: "PATHOS for Patients | Broken Ribs and Antibiotics",
        description:
          "Plain-language information about PATHOS: why antibiotics after broken ribs are being studied, why your care does not change and how your data are protected.",
      },
      eyebrow: "Patients & public",
      title: "Information for patients and the public",
      lead: "Broken ribs after a chest injury are common and can lead to a chest infection (pneumonia). PATHOS looks at how doctors around the world decide whether to give antibiotics to prevent it.",
      sections: [
        {
          heading: "What is this study about?",
          paragraphs: [
            "When ribs are broken, pain can make it hard to breathe deeply and cough. This can let mucus build up in the lungs and **lead to pneumonia**, especially in older people and those with lung conditions.",
            "Some doctors give antibiotics early to try to prevent pneumonia, while others do not. For patients who do not need a chest tube, **there is currently no research showing which approach is best**. PATHOS will collect information on what doctors do today in hospitals around the world.",
          ],
        },
        {
          heading: "Will taking part change my care?",
          paragraphs: [
            "No. PATHOS is an observational study: your doctors will **treat you exactly as they normally would**. The research team does not take part in your care and will not contact you during or after your hospital stay. **There is no clinical risk to you**.",
          ],
        },
        {
          heading: "What information is collected?",
          paragraphs: [
            "Trained members of the hospital team collect a limited set of information **from your medical records**, such as your age, medical history, injuries, any antibiotics given and how you recovered in hospital.",
          ],
          items: [
            "Information that could identify you is **only seen by the local hospital team**.",
            "Each patient is given **a unique code instead of their name**.",
            "**Data are anonymised** when uploaded to a secure research database (REDCap).",
            "**Only named researchers** can access the combined dataset.",
          ],
        },
        {
          heading: "Do I need to give consent?",
          paragraphs: [
            "The study only uses information already recorded in routine care and does not change treatment. How consent is handled is **decided by the ethics committees**: in Italy by the committee of the sponsor, Fondazione IRCCS Policlinico San Matteo in Pavia, and in other countries according to each hospital's local rules and approvals.",
          ],
        },
        {
          heading: "Patient involvement",
          paragraphs: [
            "**A patient representative from the PPI Rib Fracture Group** in Swansea sits on the study steering committee and has helped design and write the study. Patients will stay involved in running the study, interpreting the findings and sharing the results.",
          ],
        },
        {
          heading: "What happens with the results?",
          paragraphs: [
            "The results will be published in open-access journals, **free for anyone to read**. They will help plan a **future clinical trial** to find out whether antibiotics really help people with broken ribs.",
          ],
        },
      ],
    },
    studyProgress: {
      seo: {
        title: "PATHOS Study Progress | Timeline and Recruitment",
        description:
          "PATHOS timeline and recruitment: pre-registration, pilot phase and data collection from 1 April to 31 December 2027, targeting 150 centres and 3,000 patients.",
      },
      eyebrow: "Progress",
      title: "Study progress",
      lead: "PATHOS has not started recruiting yet. Data collection will take place between 1 April and 31 December 2027.",
      sections: [
        {
          heading: "Target sample",
          paragraphs: [
            "We expect around 20 patients per centre across 150 centres, for a total of about 3,000 patients. Assuming that 20% receive prophylactic antibiotics, this sample estimates that proportion with a 95% confidence interval margin of error of ±1.43 percentage points.",
            "Centres will be grouped by the Human Development Index of their country to compare antibiotic use across settings.",
          ],
        },
      ],
      metricsHeading: "Recruitment at a glance",
      lastUpdated: "Last updated",
      ofTarget: "of target",
      metrics: {
        centres: "Participating centres",
        patients: "Patients enrolled",
      },
      metricsPending: "Recruitment figures will appear here once data collection starts in April 2027.",
      phases: {
        heading: "Where we are",
        intro: "The main steps of PATHOS, from the protocol to the publication of the results.",
        status: { done: "Completed", current: "In progress", upcoming: "Upcoming" },
        items: {
          protocol: {
            title: "Study protocol",
            description: "Protocol developed by the international, multidisciplinary steering committee.",
          },
          ethics: {
            title: "Ethics approval",
            description:
              "Protocol submitted to the ethics committee of the sponsor, Fondazione IRCCS Policlinico San Matteo; each centre then obtains its local approvals.",
          },
          registration: { title: "Registration", description: "Pre-registration of the study on ClinicalTrials.gov." },
          pilot: { title: "Pilot phase", description: "Pilot in several centres worldwide to confirm feasibility." },
          dataCollection: {
            title: "Data collection",
            description: "1 April – 31 December 2027: one or more 30-day periods per centre.",
          },
          analysis: {
            title: "Analysis and results",
            description:
              "Data submitted within 30 days of each centre's period, then analysis and open-access publication.",
          },
        },
      },
    },
  },
  notFound: {
    seo: {
      title: "Page not found | PATHOS Study",
      description: "The page you are looking for does not exist or has been moved.",
    },
    title: "Page not found",
    lead: "The page you are looking for does not exist or has been moved.",
    cta: "Back to home",
  },
};
