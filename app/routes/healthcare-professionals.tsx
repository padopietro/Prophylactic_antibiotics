import type { Route } from "./+types/healthcare-professionals";
import { ContentPage } from "~/components/page/ContentPage";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { EXTERNAL_LINKS } from "~/config/site";
import { useI18n } from "~/i18n";
import { isPlaceholderLink } from "~/lib/url";
import { pageMeta } from "~/seo/meta";

export const meta: Route.MetaFunction = ({ location }) => pageMeta("healthcareProfessionals", location.pathname);

/** Icons for: centres, local team, eligibility, data collection, antibiotic classification, approvals. */
const SECTION_ICONS = [
  "icons/hcp/centres.webp",
  "icons/hcp/team.webp",
  "icons/hcp/eligibility.webp",
  "icons/hcp/data-collection.webp",
  "icons/hcp/antibiotic-use.webp",
  "icons/hcp/approvals.webp",
];

export default function HealthcareProfessionals() {
  const { t } = useI18n();
  const copy = t.pages.healthcareProfessionals;

  return (
    <ContentPage
      copy={copy}
      sectionIcons={SECTION_ICONS}
      heroActions={
        !isPlaceholderLink(EXTERNAL_LINKS.dataCollection) && (
          <ButtonLink href={EXTERNAL_LINKS.dataCollection} variant="onDark">
            {copy.dataCollectionCta}
          </ButtonLink>
        )
      }
    />
  );
}
