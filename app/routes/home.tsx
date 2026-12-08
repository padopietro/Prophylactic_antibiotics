import type { Route } from "./+types/home";
import { HomeHero } from "~/components/home/HomeHero";
import { InstitutionsSection } from "~/components/home/InstitutionsSection";
import { QuickLinksSection } from "~/components/home/QuickLinksSection";
import { QuoteSection } from "~/components/home/QuoteSection";
import { StudyDesignSection } from "~/components/home/StudyDesignSection";
import { pageMeta } from "~/seo/meta";

export const meta: Route.MetaFunction = ({ location }) => pageMeta("home", location.pathname);

export default function Home() {
  return (
    <>
      <HomeHero />
      <QuickLinksSection />
      <StudyDesignSection />
      <QuoteSection />
      <InstitutionsSection />
    </>
  );
}
