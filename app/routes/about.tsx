import type { Route } from "./+types/about";
import { ContentPage } from "~/components/page/ContentPage";
import { useI18n } from "~/i18n";
import { pageMeta } from "~/seo/meta";

export const meta: Route.MetaFunction = ({ location }) => pageMeta("about", location.pathname);

/** Illustrated icons, in section order: global burden, pneumonia, evidence gap, aims, steering committee, future trial. */
const SECTION_ICONS = [
  "icons/sections/global-burden.webp",
  "icons/sections/pneumonia.webp",
  "icons/sections/evidence-gap.webp",
  "icons/sections/aims.webp",
  "icons/sections/steering-committee.webp",
  "icons/sections/randomised-trial.webp",
];

export default function About() {
  const { t } = useI18n();
  return <ContentPage copy={t.pages.about} sectionIcons={SECTION_ICONS} />;
}
