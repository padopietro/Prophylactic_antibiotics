import type { ReactNode } from "react";
import { Link } from "react-router";

import { Container } from "~/components/ui/Container";
import { GlobeBackdrop, Swoosh } from "~/components/ui/decor";
import { useI18n } from "~/i18n";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
}

/** Header of an inner page: visible breadcrumb, eyebrow, the page's single <h1> and lead. */
export function PageHero({ eyebrow, title, lead, children }: PageHeroProps) {
  const { t, localize } = useI18n();

  return (
    <div className="relative overflow-hidden bg-brand-900 bg-[radial-gradient(110%_140%_at_90%_0%,var(--color-brand-700),transparent_60%)] text-white">
      <GlobeBackdrop className="-top-40 -right-48 size-[34rem] text-white/[0.07] sm:-right-16" />
      <Container className="relative py-16 sm:py-20">
        <nav aria-label={t.common.breadcrumb} className="mb-6 text-sm text-brand-200">
          <ol className="flex items-center gap-2">
            <li>
              <Link to={localize("/")} className="hover:text-white">
                {t.nav.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-accent-300">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{title}</h1>
        <Swoosh className="mt-5 -ml-6 w-64 sm:w-80" />
        <p className="mt-5 max-w-2xl text-lg text-pretty text-brand-100">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </div>
  );
}
