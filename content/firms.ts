/**
 * Copy for /firms (approved by Fodilu on 2026-12-18; source: athynlabs/brand/positioning/2026-12-18-site-copy.md).
 * Word for word. The [LATER] "how Paraf works" page is left out until it exists. No Paraf usage numbers until real.
 */
export const firms = {
  meta: { title: "AI for professional firms | Athyn Labs" },
  headline: { text: "AI for the paperwork that", accent: "runs your firm." },
  intro:
    "Intake forms, government portals, client files, chart notes. Your team spends hours a day on them, and one mistake costs a client. We put AI on one workflow at a time, with a person approving every step before anything is sent.",
  workflows: {
    heading: "Good first workflows",
    items: [
      { lead: "Client intake:", text: "collect documents, check what’s missing, chase it." },
      { lead: "Form filling:", text: "draft government and insurer forms from the client file, for your review before submission." },
      { lead: "Document prep:", text: "letters, summaries and checklists drafted from your own templates." },
      { lead: "Notes:", text: "draft records from a meeting or visit for the professional to review and sign." },
    ],
  },
  sprint: {
    heading: "How it works: a 4-week sprint",
    steps: [
      { lead: "Week 1:", text: "we map one workflow with your team and agree what “done” means." },
      { lead: "Weeks 2–3:", text: "we build it, live in a test space your team can try." },
      { lead: "Week 4:", text: "we test it on real cases, train your team and hand it over." },
    ],
    price: { lead: "Price:", text: "CA$7,500 for one workflow." },
  },
  privacy: {
    heading: "Your clients’ privacy",
    body: "A person approves every output. Before we build, we agree with you what data the workflow keeps and for how long, and we write it into the scope.",
  },
  proof: {
    lead: "Proof:",
    text: "Paraf, our clinical notes product, drafts notes during the visit while the clinician stays in control.",
  },
  cta: "Book a call about your workflow",
} as const;
