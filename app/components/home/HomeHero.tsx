import { HeroLogo } from "~/components/layout/Logo";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { Container } from "~/components/ui/Container";
import { getPagePath } from "~/config/pages";
import { STUDY } from "~/config/study";
import { useI18n } from "~/i18n";

import { AcronymName } from "./AcronymName";

export function HomeHero() {
  const { t, localize } = useI18n();
  const { hero } = t.pages.home;

  return (
    <>
      {/* Title banner: logo slot + acronym, in the spirit of a study "masthead". */}
      <div className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-brand-900 text-white">
        <BannerPattern />
        <Container className="relative grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[auto_1fr] md:gap-14">
          <HeroLogo className="mx-auto w-40 sm:w-52 md:mx-0 lg:w-60" />

          <div className="text-center md:text-left">
            <p className="text-sm font-semibold tracking-[0.2em] text-brand-200 uppercase">{hero.eyebrow}</p>
            <h1 className="mt-4">
              <span className="block text-6xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
                {STUDY.acronym}
              </span>
              <span className="mt-4 block text-xl font-light text-balance text-brand-100 sm:text-2xl lg:text-3xl">
                <AcronymName expansion={STUDY.expansion} />
              </span>
            </h1>
            <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-brand-300 md:mx-0" aria-hidden="true" />
          </div>
        </Container>
      </div>

      {/* Introduction */}
      <div className="border-b border-border">
        <Container className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{hero.title}</p>
            <p className="mt-6 text-lg text-pretty text-fg-muted">{hero.lead}</p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href={localize(getPagePath("healthcareProfessionals"))}>{hero.primaryCta}</ButtonLink>
              <ButtonLink href={localize(getPagePath("about"))} variant="secondary">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-6 border-t border-border pt-8 text-center">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-fg-muted">{fact.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-brand-700 tabular-nums sm:text-3xl dark:text-brand-300">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </>
  );
}

function BannerPattern() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full [mask-image:radial-gradient(80%_80%_at_80%_10%,white,transparent)] stroke-white/10"
    >
      <defs>
        <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-grid)" strokeWidth="0" />
    </svg>
  );
}
