import type { Route } from "./+types/steering-committee";
import { MemberCard } from "~/components/committee/MemberCard";
import { TopicList } from "~/components/committee/TopicList";
import { PageHero } from "~/components/page/PageHero";
import { Section } from "~/components/ui/Section";
import { COMMITTEE } from "~/config/committee";
import { useI18n } from "~/i18n";
import { pageMeta } from "~/seo/meta";

export const meta: Route.MetaFunction = ({ location }) => pageMeta("steeringCommittee", location.pathname);

const LEADS = COMMITTEE.filter((member) => member.role === "jointLead");
const MEMBERS = COMMITTEE.filter((member) => member.role !== "jointLead");

export default function SteeringCommittee() {
  const { t } = useI18n();
  const copy = t.pages.steeringCommittee;

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <Section heading={copy.about.heading} intro={copy.about.intro} tone="muted">
        <TopicList items={copy.about.tasks} />
      </Section>
      <Section heading={copy.leadsHeading}>
        <ul className="grid gap-6 sm:grid-cols-2">
          {LEADS.map((member) => (
            <MemberCard key={member.name} member={member} featured />
          ))}
        </ul>
      </Section>
      <Section heading={copy.membersHeading} tone="muted">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MEMBERS.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </ul>
      </Section>
      <Section heading={copy.network.heading}>
        <TopicList items={copy.network.items} />
      </Section>
    </>
  );
}
