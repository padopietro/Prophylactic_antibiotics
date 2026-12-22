import { SmartLink } from "~/components/ui/SmartLink";
import type { CommitteeMember } from "~/config/committee";
import { useI18n } from "~/i18n";
import { cn } from "~/lib/cn";

/** First letter of the first and last name, e.g. "Santi Di Pietro" → "SP". */
function initials(name: string): string {
  const words = name.split(" ");
  return `${words[0][0]}${words[words.length - 1][0]}`;
}

/** Portrait (or initials until a photo is available), name, role and affiliations. */
export function MemberCard({ member, featured = false }: { member: CommitteeMember; featured?: boolean }) {
  const { t, locale } = useI18n();
  const regionNames = new Intl.DisplayNames([locale], { type: "region" });
  const portrait = cn(
    "rounded-full ring-2 ring-accent-300 ring-offset-4 ring-offset-surface-raised dark:ring-accent-700",
    featured ? "size-40" : "size-32",
  );

  return (
    <li className="reveal flex flex-col items-center rounded-2xl border border-border bg-surface-raised px-5 py-8 text-center">
      {member.photo ? (
        <img
          src={`${import.meta.env.BASE_URL}${member.photo}`}
          alt={member.name}
          width={320}
          height={320}
          loading="lazy"
          className={cn(portrait, "object-cover")}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            portrait,
            "grid place-items-center bg-gradient-to-br from-brand-800 to-accent-700 font-serif font-medium tracking-wide text-white",
            featured ? "text-5xl" : "text-4xl",
          )}
        >
          {initials(member.name)}
        </span>
      )}

      <h3 className={cn("mt-6 font-semibold text-brand-900 dark:text-white", featured ? "text-2xl" : "text-xl")}>
        {member.href ? (
          <SmartLink href={member.href} className="hover:text-accent-700 dark:hover:text-accent-200">
            {member.name}
          </SmartLink>
        ) : (
          member.name
        )}
      </h3>
      {member.role && (
        <p className="mt-2 rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-800 dark:bg-accent-900/40 dark:text-accent-200">
          {t.pages.steeringCommittee.roles[member.role]}
        </p>
      )}
      <ul className="mt-4 space-y-3 text-sm text-pretty text-fg-muted">
        {member.affiliations.map(({ department, institution, country }) => (
          <li key={institution}>
            <span className="block font-medium text-fg">{institution}</span>
            {department && <span className="block">{department}</span>}
            <span className="block text-accent-700 dark:text-accent-300">{regionNames.of(country) ?? country}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}
