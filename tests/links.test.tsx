import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Firms from "@/app/firms/page";
import Software from "@/app/software/page";
import { Contact } from "@/components/sections/Contact";
import { Doors } from "@/components/sections/Doors";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { home } from "@/content/home";
import { linkProps } from "@/lib/links";

const BOOKING = "https://calendar.app.google/Xd3HRD7kNW7jc1oz7";

/** Every <a> pointing at the booking page, as raw tags. */
function bookingLinks(html: string) {
  return html.match(new RegExp(`<a[^>]*href="${BOOKING.replace(/[./]/g, "\\$&")}"[^>]*>`, "g")) ?? [];
}

describe("booking links (handoff 2026-12-18)", () => {
  it("uses the Google Calendar booking page", () => {
    expect(home.site.bookingUrl).toBe(BOOKING);
  });

  it.each([
    ["nav", <Nav key="n" />, 1],
    ["hero", <Hero key="h" />, 1],
    ["doors (public sector line)", <Doors key="d" />, 1],
    ["contact", <Contact key="c" />, 1],
    ["/software", <Software key="s" />, 2],
    ["/firms", <Firms key="f" />, 2],
  ])("%s: every booking link opens in a new tab without opener", (_, el, count) => {
    const links = bookingLinks(renderToStaticMarkup(el));
    expect(links).toHaveLength(count);
    for (const a of links) {
      expect(a).toContain('target="_blank"');
      expect(a).toContain('rel="noopener noreferrer"');
    }
  });

  it("keeps internal links in the same tab", () => {
    expect(linkProps("/software")).toEqual({});
    expect(linkProps("#lab")).toEqual({});
    expect(linkProps("mailto:fodilu@athynlabs.com")).toEqual({});
  });
});
