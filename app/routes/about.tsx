import type { Route } from "./+types/about";
import { ContentPage } from "~/components/page/ContentPage";
import { useI18n } from "~/i18n";
import { pageMeta } from "~/seo/meta";

export const meta: Route.MetaFunction = ({ location }) => pageMeta("about", location.pathname);

/** Illustrated icons, in section order: global burden, pneumonia, evidence gap, aims, steering committee, future trial. */
const SECTION_ICONS = [
  "icons/about/global-burden.webp",
  "icons/about/pneumonia.webp",
  "icons/about/evidence-gap.webp",
  "icons/about/aims.webp",
  "icons/about/steering-committee.webp",
  "icons/about/randomised-trial.webp",
];

export default function About() {
  const { t } = useI18n();
  return <ContentPage copy={t.pages.about} sectionIcons={SECTION_ICONS} />;
}
