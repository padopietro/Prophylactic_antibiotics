import type { Route } from "./+types/about";
import { ContentPage } from "~/components/page/ContentPage";
import { FlaskIcon, GlobeIcon, LungsIcon, SearchIcon, TargetIcon, UsersIcon } from "~/components/ui/icons";
import { useI18n } from "~/i18n";
import { pageMeta } from "~/seo/meta";

export const meta: Route.MetaFunction = ({ location }) => pageMeta("about", location.pathname);

/** Icons for: global burden, pneumonia, evidence gap, aims, steering committee, future trial. */
const SECTION_ICONS = [GlobeIcon, LungsIcon, SearchIcon, TargetIcon, UsersIcon, FlaskIcon];

export default function About() {
  const { t } = useI18n();
  return <ContentPage copy={t.pages.about} sectionIcons={SECTION_ICONS} />;
}
