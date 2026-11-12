import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FOOTER } from "@/data/navigation-21x";
import { Reveal } from "./reveal";
import { CONTAINER, GUTTER } from "./ui";

const LINK = "hover:text-primary transition-colors";

export default function SiteFooter() {
  // Clipped, so the content rising in never makes the page longer than the footer (no white strip below it).
  return (
    <footer
      className={cn(
        "bg-footer overflow-clip pt-16 pb-8 md:pt-[72px] lg:pt-24",
        GUTTER,
      )}
    >
      {/* The footer rises in from the bottom each time a visitor scrolls down to it. */}
      <Reveal
        threshold={0.1}
        className={cn(CONTAINER, "rv rv-rise flex flex-col gap-10 lg:gap-16")}
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-[120px]">
          <div className="flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <Link href="/" aria-label="21X home">
                <Image
                  src="/assets/21x/brand/logo-lockup.svg"
                  alt="21X, formerly Structurely"
                  width={216}
                  height={115}
                  className="h-auto w-[180px] lg:w-[216px]"
                />
              </Link>
              <p className="text-body-md text-secondary">{FOOTER.tagline}</p>
            </div>
            <ul className="text-body-xs text-secondary flex flex-col gap-1.5">
              {FOOTER.contacts.map((contact) => (
                <li key={contact.label}>
                  {"href" in contact ? (
                    <a href={contact.href} className={LINK}>
                      {contact.label}
                    </a>
                  ) : (
                    contact.label
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:flex lg:justify-between">
            {FOOTER.columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <p className="text-body-sm text-primary font-semibold">
                  {column.title}
                </p>
                <ul className="text-body-sm text-secondary flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={LINK}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="text-body-xs text-secondary flex flex-col-reverse gap-4 border-t border-[rgba(29,36,56,0.14)] pt-6 md:flex-row md:items-start md:justify-between">
          <p>© {new Date().getFullYear()} 21X. All rights reserved.</p>
          <ul className="flex flex-wrap gap-6">
            {FOOTER.legal.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </footer>
  );
}
