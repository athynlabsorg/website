/**
 * Copy for /software (approved by Fodilu on 2026-12-18; source: athynlabs/brand/positioning/2026-12-18-site-copy.md).
 * Word for word. Lines marked [LATER] in the source (E-23 guide link, sample report) are left out until they exist.
 */
export const software = {
  meta: { title: "AI agent testing and evidence reports | Athyn Labs" },
  headline: { text: "Your AI agent,", accent: "tested and proven." },
  intro:
    "A big customer’s security team asks you to prove your AI was tested, and the deal stalls. Or your agent does things in production you can’t explain. We test the agent, fix what breaks, and give you evidence your customers will accept.",
  test: {
    heading: "What we test",
    items: [
      { lead: "Tricking it:", text: "can a user make it ignore its rules?" },
      { lead: "Data leaks:", text: "can it reveal another customer’s data?" },
      { lead: "Unsafe actions:", text: "can it issue refunds, delete records or send emails it shouldn’t?" },
      { lead: "Wrong answers:", text: "does it make things up on your real tasks?" },
      { lead: "Cost and speed:", text: "will it stay fast and affordable at scale?" },
    ],
    frameworks:
      "Mapped to frameworks security teams already use: OWASP Top 10 for LLMs and Agents, MITRE ATLAS, CSA AI Controls.",
  },
  packages: {
    heading: "Packages",
    columns: ["Review", "Review + Fix", "Bank-Ready"],
    /** Text rows show a value per package; check rows show which packages include the item. */
    rows: [
      { label: "Price", values: ["US$15k", "US$20k", "US$30k"] },
      { label: "Time", values: ["2–3 weeks", "3–4 weeks", "4–6 weeks"] },
      { label: "Testing and an evidence report", included: [true, true, true] },
      { label: "Fixes and a test suite you keep", included: [false, true, true] },
      { label: "Re-test after fixes", included: [false, true, true] },
      {
        label: "Security questionnaire answers, evidence pack for bank and insurer customers",
        included: [false, false, true],
      },
    ],
  },
  e23: {
    heading: "Selling to Canadian banks or insurers?",
    body: "OSFI’s model-risk guideline (E-23) takes effect on 1 May 2027. Your financial-sector customers will ask for evidence about any AI in your product. Bank-Ready gives you that evidence pack.",
  },
  notes: [
    { lead: "What it isn’t:", text: "a safety certificate, legal advice or a full security test of your whole system." },
    { lead: "Also:", text: "we build AI agents for software teams on contract, using the same build, prove, hand-over method." },
  ],
  cta: "Book a 30-minute call",
} as const;
