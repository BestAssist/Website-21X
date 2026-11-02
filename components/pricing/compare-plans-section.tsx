import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/_ui/table";
import type { ComparePlansContent } from "@/sanity/pricing-types";

export const DEFAULT_COMPARE_PLANS_CONTENT: ComparePlansContent = {
  headline: "Compare plans",
  columnHeaders: ["Feature", "Team\n$499/mo", "Company\n$999/mo"],
  rows: [
    { label: "Platform Fee", values: ["$499/mo", "$999/mo"] },
    { label: "Action Credit Rate", values: ["$0.08/credit", "$0.06/credit"] },
    { label: "Leads Per Month", values: ["No cap", "No cap"] },
    { label: "Agents Built For You", values: ["4 agents", "Custom"] },
    { label: "Unlimited Self-Built Agents", values: ["check", "check"] },
    { label: "Local Area Code Numbers", values: ["check", "check"] },
    { label: "SMS, Email & Voice", values: ["check", "check"] },
    { label: "Multi-agent Workflows", values: ["check", "check"] },
    { label: "Live Transfer Optimization", values: ["check", "check"] },
    { label: "Dedicated Success Manager", values: ["dash", "check"] },
    { label: "Custom Agent Configurations", values: ["dash", "check"] },
    { label: "Volume Credit Discounts", values: ["dash", "check"] },
    { label: "Onboarding (one-time)", values: ["$2,000", "$2,500"] },
  ],
};

function CheckIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.75 13.062L9.9 16.2495L17.25 7.74951"
        stroke="#006FFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DashIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.48 }}
    >
      <g opacity="0.48">
        <path
          d="M5 12H19"
          stroke="#646464"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function CellContent({ value }: { value: string }) {
  if (value === "check") {
    return (
      <div className="flex justify-center">
        <CheckIcon />
      </div>
    );
  }
  if (value === "dash") {
    return (
      <div className="flex justify-center">
        <DashIcon />
      </div>
    );
  }
  return (
    <div className="flex justify-center">
      <span className="text-[14px] leading-[20px] font-medium tracking-[-0.01em] text-[#202020]">
        {value}
      </span>
    </div>
  );
}

/** Splits a header on the first newline into `{ label, sublabel }`. */
function splitHeader(raw: string): { label: string; sublabel: string } {
  const [label, ...rest] = raw.split("\n");
  return { label: label ?? "", sublabel: rest.join(" ").trim() };
}

export default function ComparePlansSection({
  content,
}: {
  content?: ComparePlansContent | null;
}) {
  const c = content ?? DEFAULT_COMPARE_PLANS_CONTENT;
  const headline = c.headline || DEFAULT_COMPARE_PLANS_CONTENT.headline;
  const columnHeaders =
    c.columnHeaders && c.columnHeaders.length > 0
      ? c.columnHeaders
      : DEFAULT_COMPARE_PLANS_CONTENT.columnHeaders;
  const rows =
    c.rows && c.rows.length > 0
      ? c.rows
      : DEFAULT_COMPARE_PLANS_CONTENT.rows;

  const [featureHeader, teamHeaderRaw, companyHeaderRaw] = columnHeaders;
  const teamHeader = splitHeader(teamHeaderRaw ?? "");
  const companyHeader = splitHeader(companyHeaderRaw ?? "");

  return (
    <section id="compare-plans" className="relative z-0 hidden">
      <div className="px-global">
        <div className="max-w-global mx-auto flex flex-col items-center gap-3 border-x border-[#E5E7EB] px-3 py-6 md:px-0 md:py-16">
          <h2
            data-reveal="words"
            className="text-center text-[28px] leading-[36px] font-medium tracking-[-0.02em] md:text-[48px] md:leading-[54px] md:tracking-[-0.03em]"
          >
            {headline}
          </h2>
        </div>
      </div>

      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-t border-[#E5E7EB]">
          <Table containerClassName="max-md:[&::-webkit-scrollbar]:hidden max-md:[scrollbar-width:none]">
            <TableHeader>
              <TableRow className="border-b-0 hover:bg-transparent">
                <TableHead className="w-[320px] min-w-[200px] border-r border-b border-[#E5E7EB] bg-[#FAFAFA] px-4 py-4 align-middle text-[14px] leading-[20px] font-medium tracking-[-0.01em] text-[#202020]">
                  {featureHeader || "Feature"}
                </TableHead>
                <TableHead className="min-w-[160px] flex-1 border border-[#E5E7EB] bg-[rgba(0,111,255,0.08)] py-4 text-center align-middle">
                  <div className="text-[14px] leading-[20px] font-medium tracking-[-0.01em] text-[#202020]">
                    {teamHeader.label}
                  </div>
                  {teamHeader.sublabel ? (
                    <div className="text-[12px] leading-[24px] font-medium tracking-[-0.005em] text-[#006FFF]">
                      {teamHeader.sublabel}
                    </div>
                  ) : null}
                </TableHead>
                <TableHead className="min-w-[160px] flex-1 border-b border-[#E5E7EB] bg-[#FAFAFA] py-4 text-center align-middle">
                  <div className="text-[14px] leading-[20px] font-medium tracking-[-0.01em] text-[#202020]">
                    {companyHeader.label}
                  </div>
                  {companyHeader.sublabel ? (
                    <div className="text-[12px] leading-[24px] font-medium tracking-[-0.005em] text-[#646464]">
                      {companyHeader.sublabel}
                    </div>
                  ) : null}
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {rows.map((row, i) => (
                <TableRow
                  key={`${i}-${row.label}`}
                  className="border-b border-[#E5E7EB] bg-white hover:bg-white"
                >
                  <TableCell className="w-[320px] min-w-[200px] border-r border-[#E5E7EB] px-4 py-6 align-middle text-[14px] leading-[20px] font-medium tracking-[-0.01em] text-[#202020]">
                    {row.label}
                  </TableCell>
                  <TableCell className="min-w-[160px] flex-1 border-r border-[#E5E7EB] bg-[rgba(0,111,255,0.04)] py-6 align-middle">
                    <CellContent value={row.values[0] ?? ""} />
                  </TableCell>
                  <TableCell className="min-w-[160px] flex-1 py-6 align-middle">
                    <CellContent value={row.values[1] ?? ""} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
