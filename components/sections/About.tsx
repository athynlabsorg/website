import { ContentText } from "@/components/ContentText";
import { Summit } from "@/components/art/Summit";
import { home } from "@/content/home";
import { linkProps } from "@/lib/links";
import { val } from "@/lib/placeholder";

export function About() {
  const { about, site } = home;
  const linkedin = site.linkedin ? val(site.linkedin) : null;
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="flex flex-col gap-12 px-5 py-24 md:px-[72px] lg:flex-row lg:items-center lg:gap-24 lg:py-[140px]"
    >
      {/* No photo by choice (brand first): a summit drawn in the lab map's contour style instead. */}
      <div className="relative aspect-[4/5] w-full max-w-[440px] shrink-0 overflow-hidden rounded-xl border-2 border-spruce bg-evergreen shadow-offset-lg [--tw-shadow-color:var(--color-alpenglow)] lg:w-[440px]">
        <Summit className="absolute inset-0 h-full w-full" />
      </div>

      <div className="flex flex-col gap-7">
        <h2
          id="about-heading"
          className="font-display text-[clamp(40px,4.2vw,60px)] leading-[1.03] font-extrabold tracking-[-0.04em]"
        >
          {about.heading}{" "}
          <span className="font-accent text-[1.13em] font-normal italic tracking-[-0.02em] text-evergreen">{about.accent}</span>
        </h2>
        <p className="max-w-[620px] text-[19px] leading-[30px]">
          <ContentText f={about.bio} />
        </p>
        {linkedin && (
          <a
            href={linkedin}
            {...linkProps(linkedin)}
            className="self-start text-[17px] font-semibold text-evergreen underline underline-offset-4"
          >
            {about.linkedinLabel}
          </a>
        )}
      </div>
    </section>
  );
}
