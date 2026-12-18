import { CtaLink } from "@/components/CtaLink";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { home } from "@/content/home";
import { val } from "@/lib/placeholder";

/** Building blocks for the buyer pages (/software, /firms), in the /price-audits layout. */

export function DoorPage({
  headline,
  intro,
  cta,
  children,
}: {
  headline: { text: string; accent: string };
  intro: string;
  cta: string;
  children: React.ReactNode;
}) {
  return (
    <div id="top">
      <Nav />
      <main className="px-5 pt-10 pb-24 md:px-[72px] md:pt-16 md:pb-[120px]">
        <article className="max-w-[820px]">
          <h1 className="font-display text-[clamp(44px,6vw,84px)] leading-[1] font-extrabold tracking-[-0.045em] text-spruce">
            {headline.text}{" "}
            <span className="font-accent text-[1.1em] font-normal italic tracking-[-0.02em] text-evergreen">
              {headline.accent}
            </span>
          </h1>
          <p className="mt-8 max-w-[720px] text-[19px] leading-[30px] md:text-xl md:leading-[32px]">{intro}</p>
          {children}
          <div className="mt-16">
            <CtaLink href={val(home.site.bookingUrl)} tone="spruce" size="lg">
              {cta}
            </CtaLink>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export function PageSection({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="font-display text-[28px] leading-tight font-extrabold tracking-[-0.03em] text-spruce md:text-[32px]">
        {heading}
      </h2>
      {children}
    </section>
  );
}

type Lead = { lead: string; text: string };

/** "Lead: text" with the lead in bold, as one sentence for screen readers. */
export function LeadText({ lead, text }: Lead) {
  return (
    <>
      <strong className="font-semibold text-spruce">{lead}</strong> {text}
    </>
  );
}

/** Ordered lists carry their own leads ("Week 1:"), so they show no numbers of their own. */
export function LeadList({ items, ordered = false }: { items: readonly Lead[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`mt-5 flex flex-col gap-3 text-[17px] leading-7 ${ordered ? "list-none" : "list-disc pl-6 marker:text-evergreen"}`}
    >
      {items.map((it) => (
        <li key={it.lead}>
          <LeadText {...it} />
        </li>
      ))}
    </Tag>
  );
}

export function LeadParagraph({ className = "", ...lead }: Lead & { className?: string }) {
  return (
    <p className={`text-[17px] leading-7 ${className}`}>
      <LeadText {...lead} />
    </p>
  );
}
