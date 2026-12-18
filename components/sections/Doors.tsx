import { ServiceIcon } from "@/components/art/ServiceIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { home } from "@/content/home";
import { linkProps } from "@/lib/links";
import { val } from "@/lib/placeholder";

/** "Who we work with": one door card per buyer, each leading to its own page, plus the public sector line. */
export function Doors() {
  const { doors, site } = home;
  const booking = val(site.bookingUrl);
  return (
    <section id="work-with" aria-labelledby="work-with-heading" className="px-5 pt-10 pb-24 md:px-[72px] md:pb-36">
      <SectionHeading id="work-with-heading" text={doors.heading} accent={doors.accent} className="max-w-[760px]" />
      <ul className="mt-14 grid gap-8 lg:mt-[72px] lg:grid-cols-2">
        {doors.cards.map((card) => {
          const dark = card.tone === "evergreen";
          return (
            <li
              key={card.title}
              className={`flex flex-col gap-16 rounded-xl border-2 border-spruce p-8 shadow-offset-sm md:p-10 ${dark ? "bg-evergreen" : "bg-snow"}`}
            >
              <ServiceIcon name={card.icon} />
              <div className="flex flex-1 flex-col gap-3">
                <h3
                  className={`font-display text-[clamp(28px,2.8vw,40px)] leading-[1.06] font-extrabold tracking-[-0.03em] ${dark ? "text-snow" : "text-spruce"}`}
                >
                  {card.title}
                </h3>
                <p className={`max-w-[540px] text-[17px] leading-[26px] ${dark ? "text-mint-text" : "text-spruce"}`}>{card.body}</p>
                <a
                  href={card.link.href}
                  className={`mt-auto self-start pt-4 text-[17px] font-semibold underline underline-offset-4 ${dark ? "text-alpenglow" : "text-evergreen"}`}
                >
                  {card.link.label}
                </a>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-10 text-lg leading-7 text-lichen">
        {doors.publicSector.text}{" "}
        <a href={booking} {...linkProps(booking)} className="font-semibold text-evergreen underline underline-offset-4">
          {doors.publicSector.link}
        </a>
      </p>
    </section>
  );
}
