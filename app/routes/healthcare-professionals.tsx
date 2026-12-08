import type { Route } from "./+types/healthcare-professionals";
import { ContentPage } from "~/components/page/ContentPage";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { ClipboardIcon, DatabaseIcon, HospitalIcon, PillIcon, ShieldIcon, UsersIcon } from "~/components/ui/icons";
import { EXTERNAL_LINKS } from "~/config/site";
import { useI18n } from "~/i18n";
import { isPlaceholderLink } from "~/lib/url";
import { pageMeta } from "~/seo/meta";

export const meta: Route.MetaFunction = ({ location }) => pageMeta("healthcareProfessionals", location.pathname);

/** Icons for: centres, local team, eligibility, data collection, antibiotic classification, approvals. */
const SECTION_ICONS = [HospitalIcon, UsersIcon, ClipboardIcon, DatabaseIcon, PillIcon, ShieldIcon];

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
