import type { Field } from "@/lib/placeholder";

/**
 * All homepage copy (spec §8.2). `ph(...)` marks placeholder content that must be
 * replaced with real content before launch. The production build refuses it.
 * Copy rules: no em dashes, no "not X, just Y" lines.
 */

type Link = { label: string; href: string };
import type { ServiceIconName } from "@/components/art/ServiceIcon";

export type HomeContent = {
  site: {
    bookingUrl: Field<string>;
    email: Field<string>;
    legalName: Field<string>;
    /** Optional: the footer shows only the links that exist. */
    linkedin?: Field<string>;
    github?: Field<string>;
  };
  nav: { links: Link[]; cta: string };
  hero: {
    line1: string;
    line2: string;
    /** Italic accent after line2, on the same line as the map chip. */
    accent: string;
    intro: string;
    primary: string;
    secondary: Link;
  };
  doors: {
    heading: string;
    accent: string;
    cards: { icon: ServiceIconName; tone: "light" | "evergreen"; title: string; body: string; link: Link }[];
    /** One line under the doors; its link opens the booking page. */
    publicSector: { text: string; link: string };
  };
  process: {
    heading: string;
    accent: string;
    steps: { label: string; title: string; body: string }[];
  };
  about: {
    heading: string;
    accent: string;
    bio: Field<string>;
    /** Text of the link to site.linkedin. */
    linkedinLabel: string;
  };
  // Lab cards sit on an absolutely positioned map: keep name ≤ 14, status ≤ 16, body ≤ 145 characters
  // (lib/copy-budget.ts; enforced by tests/copy-budget.test.ts).
  lab: {
    kicker: string;
    heading: string;
    accent: string;
    /** href: optional page the card links to. */
    products: { name: Field<string>; status: string; body: string; href?: string }[];
  };
  contact: { heading: string; accent: string; button: string; emailLead: string };
  footer: { tagline: string };
};

export const home: HomeContent = {
  site: {
    bookingUrl: "https://calendar.app.google/Xd3HRD7kNW7jc1oz7",
    email: "fodilu@athynlabs.com",
    legalName: "Athyn Labs",
    linkedin: "https://www.linkedin.com/in/fodilu-akorede-a385a8100/",
  },
  nav: {
    links: [
      { label: "Software", href: "/software" },
      { label: "Firms", href: "/firms" },
      { label: "The lab", href: "/#lab" },
      { label: "About", href: "/#about" },
    ],
    cta: "Book a call",
  },
  hero: {
    line1: "AI that",
    line2: "holds",
    accent: "up.",
    intro:
      "Athyn Labs is an applied AI lab in Canada. We build AI systems that run in production, follow the rules of your industry, and come with proof that they work.",
    primary: "Book a call",
    secondary: { label: "See what we’ve built", href: "#lab" },
  },
  doors: {
    heading: "Who we",
    accent: "work with.",
    cards: [
      {
        icon: "agents",
        tone: "light",
        title: "Software companies",
        body: "Your AI agent needs to pass a customer’s security review, or it’s doing things you can’t explain. We test it, fix what breaks, and give you a report security teams accept.",
        link: { label: "For software companies →", href: "/software" },
      },
      {
        icon: "files",
        tone: "evergreen",
        title: "Professional firms",
        body: "Immigration, accounting, legal and clinical work runs on forms and files. We put AI on one workflow at a time, with a person approving every step and your clients’ data handled with care.",
        link: { label: "For firms →", href: "/firms" },
      },
    ],
    publicSector: { text: "Public sector team? We work to fixed scopes and fixed prices.", link: "Get in touch →" },
  },
  process: {
    heading: "How we",
    accent: "work.",
    steps: [
      {
        label: "Step 1",
        title: "Build it",
        body: "Working software every week, live in a test space you can use.",
      },
      {
        label: "Step 2",
        title: "Prove it",
        body: "Every system ships with tests and a plain report: what we tested, what failed, what we fixed.",
      },
      {
        label: "Step 3",
        title: "Hand it over",
        body: "Clear documentation so your team can run it, or we stay on and run it for you.",
      },
    ],
  },
  about: {
    heading: "Who’s",
    accent: "behind it.",
    bio: "Athyn Labs was founded by Fodilu Akorede, a software engineer in Toronto with 10 years of building backend and AI systems, including AI agents in banking and AI for clinics. When you work with us, the people who build your system are on your calls.",
    linkedinLabel: "LinkedIn",
  },
  lab: {
    kicker: "we ship our own products too.",
    heading: "Built in",
    accent: "the lab.",
    products: [
      {
        name: "Paraf",
        status: "on the ascent",
        body: "AI that drafts clinical notes during the visit. The clinician reviews and initials every note before it counts.",
      },
      {
        name: "Agent Review",
        status: "at base camp",
        body: "Testing and evidence reports for AI agents, mapped to the OWASP and MITRE frameworks security teams use.",
      },
      {
        name: "Toren",
        status: "at base camp",
        body: "A live map of your city: what’s happening right now at the places you care about.",
      },
      {
        name: "MAP Watch",
        status: "at base camp",
        body: "Amazon price audits for brands whose products are sold below their minimum advertised price.",
        href: "/price-audits",
      },
    ],
  },
  contact: {
    heading: "Tell us what you’re",
    accent: "building.",
    button: "Book a call",
    emailLead: "or email",
  },
  footer: { tagline: "Applied AI, built in Canada." },
};
