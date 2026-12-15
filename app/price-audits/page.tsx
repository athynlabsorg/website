import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { priceAudits as c } from "@/content/price-audits";

export const metadata: Metadata = {
  title: "Amazon price audits | Athyn Labs",
  description: c.intro,
  alternates: { canonical: "/price-audits" },
};

export default function PriceAudits() {
  return (
    <div id="top">
      <Nav />
      <main className="px-5 pt-10 pb-24 md:px-[72px] md:pt-16 md:pb-[120px]">
        <article className="max-w-[760px]">
          <h1 className="font-display text-[clamp(40px,5vw,64px)] leading-[1.02] font-extrabold tracking-[-0.04em] text-spruce">
            {c.title}
          </h1>
          <p className="mt-6 text-[19px] leading-[30px]">{c.intro}</p>

          {c.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="font-display text-[28px] leading-tight font-extrabold tracking-[-0.03em] text-spruce">
                {s.heading}
              </h2>
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-6 text-[17px] leading-7 marker:text-evergreen">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </section>
          ))}

          {[c.limits, c.who].map((b) => (
            <section key={b.heading} className="mt-12">
              <h2 className="font-display text-[28px] leading-tight font-extrabold tracking-[-0.03em] text-spruce">
                {b.heading}
              </h2>
              <p className="mt-4 text-[17px] leading-7">{b.body}</p>
            </section>
          ))}

          <section className="mt-14 rounded-xl border-2 border-spruce bg-mist p-7">
            <h2 className="font-display text-[28px] leading-tight font-extrabold tracking-[-0.03em] text-spruce">
              {c.cta.heading}
            </h2>
            <p className="mt-3 text-[17px] leading-7">
              {c.cta.lead}{" "}
              <a href={`mailto:${c.cta.email}`} className="font-medium text-evergreen underline underline-offset-4">
                {c.cta.email}
              </a>{" "}
              {c.cta.tail}
            </p>
          </section>

          <p className="mt-10 text-[15px] text-lichen">{c.address}</p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
