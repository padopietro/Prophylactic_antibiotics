import { Section } from "~/components/ui/Section";
import { INSTITUTIONS } from "~/config/site";
import { useI18n } from "~/i18n";
import { cn } from "~/lib/cn";

import { EUROPE_CODES, EUROPE_PINS, type MapPin, WORLD_PINS } from "./map-pins";

type Institution = (typeof INSTITUTIONS)[number];

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

/** Steering-committee institutions: world map of the countries involved, then the institutions grouped by country. */
export function InstitutionsSection() {
  const { t, locale } = useI18n();
  const { institutions } = t.pages.home;

  const regionNames = new Intl.DisplayNames([locale], { type: "region" });
  const countryName = (code: string) => regionNames.of(code) ?? code;

  const byCountry = new Map<string, Institution[]>();
  for (const institution of INSTITUTIONS) {
    byCountry.set(institution.country, [...(byCountry.get(institution.country) ?? []), institution]);
  }
  const groups = [...byCountry]
    .map(([code, members]) => ({ code, name: countryName(code), members }))
    .sort((a, b) => b.members.length - a.members.length || a.name.localeCompare(b.name, locale));

  const counts = new Map(groups.map((group) => [group.code, group.members.length]));
  const pinLabel = (code: string) => `${countryName(code)} · ${counts.get(code) ?? 0}`;

  return (
    <Section heading={institutions.heading} intro={institutions.intro} tone="muted">
      <figure className="reveal overflow-hidden rounded-3xl border border-border bg-surface-raised">
        <div className="px-4 pt-6 sm:px-10 sm:pt-10">
          <div className="relative">
            <img
              src={assetUrl("world-map.svg")}
              alt={institutions.mapAlt}
              width={960}
              height={470}
              loading="lazy"
              className="h-auto w-full"
            />
            {/* European pins overlap at world scale: from `sm` they live in the inset instead. */}
            <Pins
              pins={WORLD_PINS}
              label={pinLabel}
              pinClassName={(pin) => (EUROPE_CODES.includes(pin.code) ? "sm:hidden" : undefined)}
            />

            <div className="absolute bottom-[3%] left-[1%] hidden w-[22%] overflow-hidden rounded-xl border border-accent-300 bg-surface-raised/95 shadow-lg sm:block dark:border-accent-700">
              <div className="relative">
                <img
                  src={assetUrl("europe-map.svg")}
                  alt=""
                  width={400}
                  height={360}
                  loading="lazy"
                  className="h-auto w-full"
                />
                <Pins pins={EUROPE_PINS} label={pinLabel} />
              </div>
              <p className="border-t border-border px-2 py-1 text-center text-[0.6875rem] font-medium tracking-wide text-fg-muted uppercase">
                {institutions.europeLabel}
              </p>
            </div>
          </div>
        </div>

        <figcaption className="mt-6 flex flex-col gap-1 border-t border-border px-6 py-6 sm:flex-row sm:items-center sm:gap-8 sm:px-10">
          <Stat value={groups.length} label={institutions.countriesLabel} />
          <Stat value={INSTITUTIONS.length} label={institutions.institutionsLabel} />
        </figcaption>
      </figure>

      <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {groups.map((group) => (
          <li
            key={group.code}
            className="reveal mb-4 break-inside-avoid rounded-2xl border border-border bg-surface-raised p-5"
          >
            <h3 className="flex items-center justify-between gap-3 text-lg font-semibold text-brand-900 dark:text-white">
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full bg-accent-500 ring-4 ring-accent-100 dark:ring-accent-900/60"
                />
                {group.name}
              </span>
              <span className="rounded-full bg-accent-50 px-2 py-0.5 font-sans text-xs font-semibold text-accent-800 tabular-nums dark:bg-accent-900/40 dark:text-accent-200">
                {group.members.length}
              </span>
            </h3>
            <ul className="mt-3 space-y-2 border-t border-border pt-3">
              {group.members.map((institution) => (
                <li key={institution.name} className="group text-sm text-fg">
                  {institution.logo ? (
                    <img
                      src={assetUrl(institution.logo)}
                      alt={institution.name}
                      loading="lazy"
                      className="max-h-10 w-auto object-contain opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  ) : institution.href ? (
                    <a href={institution.href} rel="noopener noreferrer" className="hover:text-accent-700">
                      {institution.name}
                    </a>
                  ) : (
                    institution.name
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Country pins over a map image, each with a hover/focus tooltip (name · number of institutions). */
function Pins({
  pins,
  label,
  pinClassName,
}: {
  pins: readonly MapPin[];
  label: (code: string) => string;
  pinClassName?: (pin: MapPin) => string | undefined;
}) {
  return (
    <ul className="absolute inset-0">
      {pins.map((pin) => (
        <li
          key={pin.code}
          className={cn("absolute -translate-1/2", pinClassName?.(pin))}
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
        >
          <button
            type="button"
            aria-label={label(pin.code)}
            className="group/pin relative grid size-5 place-items-center rounded-full focus-visible:outline-offset-0"
          >
            <span className="size-2.5 rounded-full border-2 border-white bg-brand-900 shadow transition-transform group-hover/pin:scale-150 group-focus-visible/pin:scale-150 sm:size-3" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded-md bg-brand-950 px-2 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition group-hover/pin:opacity-100 group-focus-visible/pin:opacity-100"
            >
              {label(pin.code)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <span className="flex items-baseline gap-2">
      <span className="font-serif text-4xl font-semibold text-brand-800 tabular-nums dark:text-white">{value}</span>
      <span className="text-sm text-fg-muted">{label}</span>
    </span>
  );
}
