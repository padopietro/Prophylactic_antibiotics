import type { Route } from "./+types/patients-public";
import { ContentPage } from "~/components/page/ContentPage";
import { useI18n } from "~/i18n";
import { pageMeta } from "~/seo/meta";

export const meta: Route.MetaFunction = ({ location }) => pageMeta("patientsPublic", location.pathname);

/** Icons for: about the study, care unchanged, data collected, consent, patient involvement, results. */
const SECTION_ICONS = [
  "icons/patients/about.webp",
  "icons/patients/care.webp",
  "icons/patients/information.webp",
  "icons/patients/consent.webp",
  "icons/patients/involvement.webp",
  "icons/patients/results.webp",
];

export default function PatientsPublic() {
  const { t } = useI18n();
  return <ContentPage copy={t.pages.patientsPublic} sectionIcons={SECTION_ICONS} />;
}
