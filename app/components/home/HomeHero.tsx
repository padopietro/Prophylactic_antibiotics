import type { ComponentType, SVGProps } from "react";

import { HeroLogo } from "~/components/layout/Logo";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { Container } from "~/components/ui/Container";
import { GlobeBackdrop, Swoosh } from "~/components/ui/decor";
import { CalendarIcon, HospitalIcon, UsersIcon } from "~/components/ui/icons";
import { getPagePath } from "~/config/pages";
import { STUDY } from "~/config/study";
import { useI18n } from "~/i18n";

import { AcronymName } from "./AcronymName";

/** Icons for the three key figures, in dictionary order (centres, patients, follow-up window). */
const FACT_ICONS: ReadonlyArray<ComponentType<SVGProps<SVGSVGElement>>> = [HospitalIcon, UsersIcon, CalendarIcon];

export function HomeHero() {
  const { t, localize } = useI18n();
  const { hero } = t.pages.home;

  return (
    <>
      {/* Masthead: logo + acronym on the navy of the logo wordmark. */}
      <div className="relative overflow-hidden bg-brand-900 bg-[radial-gradient(110%_130%_at_85%_0%,var(--color-brand-700),transparent_60%)] text-white">
        <GlobeBackdrop className="-top-24 -right-40 size-[38rem] text-white/[0.07] sm:-right-24 lg:-top-32 lg:right-0 lg:size-[44rem]" />
        <Container className="relative grid items-center gap-10 py-16 sm:py-24 md:grid-cols-[auto_1fr] md:gap-16">
          <HeroLogo className="mx-auto w-44 sm:w-56 md:mx-0 lg:w-64" />

          <div className="text-center md:text-left">
            <p className="text-xs font-semibold tracking-[0.25em] text-balance text-accent-300 uppercase sm:text-sm">
              {hero.eyebrow}
            </p>
            <h1 className="mt-5">
              <span className="block font-serif text-7xl font-medium tracking-[0.08em] sm:text-8xl lg:text-9xl">
                {STUDY.acronym}
              </span>
              <Swoosh className="mx-auto mt-2 h-4 w-64 sm:w-80 md:mx-0 lg:w-[28rem]" />
              <span className="mt-4 block font-sans text-lg font-light text-balance text-brand-100 sm:text-2xl">
                <AcronymName expansion={STUDY.expansion} />
              </span>
            </h1>
          </div>
        </Container>
      </div>

      {/* Introduction */}
      <div className="relative">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-3xl font-semibold tracking-tight text-balance text-brand-900 sm:text-4xl dark:text-white">
              {hero.title}
            </p>
            <Swoosh className="mx-auto mt-5" />
            <p className="mt-5 text-lg text-pretty text-fg-muted">{hero.lead}</p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href={localize(getPagePath("healthcareProfessionals"))}>{hero.primaryCta}</ButtonLink>
              <ButtonLink href={localize(getPagePath("about"))} variant="secondary">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          <dl className="mx-auto mt-16 grid max-w-4xl gap-4 sm:grid-cols-3">
            {hero.facts.map((fact, index) => {
              const Icon = FACT_ICONS[index] ?? HospitalIcon;
              return (
                <div
                  key={fact.label}
                  className="flex flex-col-reverse items-center rounded-2xl border-2 border-accent-300 bg-surface-raised px-6 py-7 text-center shadow-sm dark:border-accent-700"
                >
                  <dt className="mt-1 text-sm tracking-wide text-fg-muted">{fact.label}</dt>
                  <dd className="flex flex-col items-center font-serif text-4xl font-semibold text-brand-800 tabular-nums sm:text-5xl dark:text-white">
                    <Icon className="mb-3 size-7 text-accent-600 dark:text-accent-300" strokeWidth={1.6} />
                    {fact.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Container>
      </div>
    </>
  );
}
