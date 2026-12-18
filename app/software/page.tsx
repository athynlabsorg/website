import type { Metadata } from "next";
import { DoorPage, LeadList, LeadParagraph, PageSection } from "@/components/DoorPage";
import { software as c } from "@/content/software";

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.intro,
  alternates: { canonical: "/software" },
};

export default function Software() {
  return (
    <DoorPage headline={c.headline} intro={c.intro} cta={c.cta}>
      <PageSection heading={c.test.heading}>
        <LeadList items={c.test.items} />
        <p className="mt-5 text-[17px] leading-7">{c.test.frameworks}</p>
      </PageSection>

      <PageSection heading={c.packages.heading}>
        {/* Below md the comparison table becomes one card per package (a 4-column table can't fit 390px). */}
        <ul className="mt-6 flex flex-col gap-5 md:hidden">
          {c.packages.columns.map((col, i) => (
            <li key={col} className="rounded-xl border-2 border-spruce bg-snow p-6 shadow-offset-sm">
              <h3 className="font-display text-[24px] font-extrabold tracking-[-0.02em] text-spruce">{col}</h3>
              <dl className="mt-3 flex flex-col gap-1 text-[16px] leading-6">
                {c.packages.rows.flatMap((row) =>
                  "values" in row
                    ? [
                        <div key={row.label} className="flex gap-2">
                          <dt className="text-lichen">{row.label}</dt>
                          <dd className="font-semibold text-spruce">{row.values[i]}</dd>
                        </div>,
                      ]
                    : [],
                )}
              </dl>
              <ul className="mt-4 flex flex-col gap-2 border-t border-line pt-4 text-[16px] leading-6">
                {c.packages.rows.flatMap((row) =>
                  "included" in row && row.included[i]
                    ? [
                        <li key={row.label} className="flex gap-2.5">
                          <span aria-hidden="true" className="font-bold text-evergreen">
                            ✓
                          </span>
                          {row.label}
                        </li>,
                      ]
                    : [],
                )}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-6 hidden overflow-hidden rounded-xl border-2 border-spruce shadow-offset-sm md:block">
          <table className="w-full border-collapse bg-snow text-left text-[16px] leading-6">
            <thead>
              <tr className="bg-mist">
                <td className="w-[40%] p-4" />
                {c.packages.columns.map((col) => (
                  <th key={col} scope="col" className="p-4 font-display text-[20px] font-extrabold tracking-[-0.02em] text-spruce">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.packages.rows.map((row) => (
                <tr key={row.label} className="border-t border-line">
                  <th scope="row" className="p-4 font-medium text-spruce">
                    {row.label}
                  </th>
                  {"values" in row
                    ? row.values.map((v, i) => (
                        <td key={i} className="p-4 font-semibold text-spruce">
                          {v}
                        </td>
                      ))
                    : row.included.map((yes, i) => (
                        <td key={i} className="p-4">
                          {yes ? (
                            <span className="text-[20px] font-bold text-evergreen">
                              <span aria-hidden="true">✓</span>
                              <span className="sr-only">Included</span>
                            </span>
                          ) : (
                            <span className="sr-only">Not included</span>
                          )}
                        </td>
                      ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <section className="mt-14 rounded-xl border-2 border-spruce bg-mist p-7">
        <h2 className="font-display text-[28px] leading-tight font-extrabold tracking-[-0.03em] text-spruce">
          {c.e23.heading}
        </h2>
        <p className="mt-3 text-[17px] leading-7">{c.e23.body}</p>
      </section>

      <div className="mt-12 flex flex-col gap-4">
        {c.notes.map((n) => (
          <LeadParagraph key={n.lead} {...n} />
        ))}
      </div>
    </DoorPage>
  );
}
