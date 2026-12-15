/**
 * Copy for /price-audits (approved by Fodilu on 2026-12-14; handoff: athynlabs/handoffs/2026-12-14-price-audits-page.md).
 * Every sentence must stay true. No em dashes. Change prices only when mapwatch's pricing changes.
 */
export const priceAudits = {
  title: "Amazon price audits for natural-care brands",
  intro:
    "When third-party sellers advertise your products below your MAP, your retailers notice before you do. I check where your products are listed below your MAP or your own price, and send you the sellers, prices and links.",
  sections: [
    {
      heading: "What you get each month",
      items: [
        "Every seller advertising below your MAP on Amazon, Google Shopping, Walmart and eBay, with a link to each listing.",
        "How many days each seller stayed below.",
        "Notices drafted in your own policy’s format, ready for you to send.",
        "A re-check after your cure period, so you can see who fixed their price.",
      ],
    },
    {
      heading: "How I check",
      items: [
        "Only public pages, logged out. No accounts, no purchases, no access to your seller account.",
        "Each listing is matched to your product by name and size, by hand. Multi-packs and bundles are left out.",
        "Prices change daily, so every finding has the date and time it was seen. If I get one wrong, tell me and I’ll correct it.",
      ],
    },
    {
      heading: "What it costs",
      items: [
        "A one-time audit of your current listings: free.",
        "First month: $250 USD.",
        "After that: $500 USD a month, billed monthly. Cancel any time.",
      ],
    },
  ],
  limits: {
    heading: "What I don’t do",
    body: "I’m not a law firm and I don’t contact sellers for you. You decide what to enforce. If you don’t have a MAP policy yet, your lawyer is the right person to write one; I can show you what it would cover.",
  },
  who: {
    heading: "Who’s doing this",
    body: "I’m Fodilu Akorede, a software engineer in Toronto. Athyn Labs is my studio. You deal with me directly.",
  },
  cta: {
    heading: "Get a free audit",
    lead: "Email",
    email: "fodilu@athynlabs.com",
    tail: "with your brand name. I’ll send it within a few days.",
  },
  address: "Athyn Labs, Unit 107-66 Forest Manor Rd, North York, ON, Canada",
} as const;
