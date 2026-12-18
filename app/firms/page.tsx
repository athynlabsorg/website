import type { Metadata } from "next";
import { DoorPage, LeadList, LeadParagraph, PageSection } from "@/components/DoorPage";
import { firms as c } from "@/content/firms";

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.intro,
  alternates: { canonical: "/firms" },
};

export default function Firms() {
  return (
    <DoorPage headline={c.headline} intro={c.intro} cta={c.cta}>
      <PageSection heading={c.workflows.heading}>
        <LeadList items={c.workflows.items} />
      </PageSection>

      <PageSection heading={c.sprint.heading}>
        <LeadList items={c.sprint.steps} ordered />
        <LeadParagraph {...c.sprint.price} className="mt-6 text-[19px]" />
      </PageSection>

      <section className="mt-14 rounded-xl border-2 border-spruce bg-mist p-7">
        <h2 className="font-display text-[28px] leading-tight font-extrabold tracking-[-0.03em] text-spruce">
          {c.privacy.heading}
        </h2>
        <p className="mt-3 text-[17px] leading-7">{c.privacy.body}</p>
      </section>

      <LeadParagraph {...c.proof} className="mt-12" />
    </DoorPage>
  );
}
