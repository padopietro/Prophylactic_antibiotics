import { Container } from "~/components/ui/Container";
import { GlobeBackdrop, Swoosh } from "~/components/ui/decor";
import { useI18n } from "~/i18n";

export function QuoteSection() {
  const { t } = useI18n();
  const { quote } = t.pages.home;

  return (
    <section className="relative overflow-hidden bg-brand-900 py-20 text-white sm:py-28">
      <GlobeBackdrop className="top-1/2 left-1/2 size-[44rem] -translate-1/2 text-white/[0.05]" />
      <Container className="relative">
        <figure className="reveal mx-auto max-w-3xl text-center">
          <span aria-hidden="true" className="block font-serif text-7xl leading-none text-accent-400">
            “
          </span>
          <blockquote className="mt-2 font-serif text-2xl font-normal tracking-tight text-balance italic sm:text-3xl">
            <p>{quote.text}</p>
          </blockquote>
          <Swoosh className="mx-auto mt-8" />
          <figcaption className="mt-5 text-brand-100">
            <span className="font-semibold text-white">{quote.author}</span> · {quote.role}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
