import { Link } from "react-router";

import { Container } from "~/components/ui/Container";
import { MailIcon, PhoneIcon } from "~/components/ui/icons";
import { PAGES } from "~/config/pages";
import { CONTACT, SITE, SOCIAL_LINKS } from "~/config/site";
import { useI18n } from "~/i18n";

import { Logo } from "./Logo";

const headingClass = "font-sans text-xs font-semibold tracking-[0.2em] text-accent-300 uppercase";
const linkClass = "text-brand-100 transition-colors hover:text-white";

export function SiteFooter() {
  const { t, localize } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-950 text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="flex items-center gap-3 font-serif text-xl font-semibold">
            <Logo className="size-10 rounded-lg bg-white p-0.5" />
            {SITE.name}
          </p>
          <p className="mt-4 max-w-sm text-sm text-brand-200">{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footer.navigationHeading}>
          <h2 className={headingClass}>{t.footer.navigationHeading}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {PAGES.map((page) => (
              <li key={page.id}>
                <Link to={localize(page.path)} className={linkClass}>
                  {t.nav[page.id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>{t.footer.contactHeading}</h2>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p className="text-brand-200">
              {CONTACT.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <a href={`mailto:${CONTACT.email}`} className={`flex items-center gap-2 ${linkClass}`}>
              <MailIcon className="size-4" />
              {CONTACT.email}
            </a>
            {CONTACT.phone && (
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className={`flex items-center gap-2 ${linkClass}`}>
                <PhoneIcon className="size-4" />
                {CONTACT.phone}
              </a>
            )}
          </address>

          {SOCIAL_LINKS.length > 0 && (
            <>
              <h2 className={`${headingClass} mt-8`}>{t.footer.followHeading}</h2>
              <ul className="mt-4 flex gap-4 text-sm">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.href}>
                    <a href={social.href} rel="noopener noreferrer me" className={linkClass}>
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-brand-200 sm:flex-row sm:justify-between">
        <p>
          © {year} {SITE.name}. {t.footer.rights}
        </p>
        <a href="#top" className={linkClass}>
          {t.common.backToTop} ↑
        </a>
      </Container>
    </footer>
  );
}
