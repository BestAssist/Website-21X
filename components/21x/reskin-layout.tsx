import type { ReactNode } from "react";
import "./reskin.css";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import ClosingCtaSection from "./home/cta-section";
import ReskinMotion from "./reskin-motion";

/** The closing call to action: true for the homepage one, or a page's own title and line. */
type ClosingCta = boolean | { title: ReactNode; subtitle: ReactNode };

/*
 * The 21X header and footer for the older pages. `display: contents` keeps the sticky header a
 * direct child of the page, while `design-21x` gives it the same type and colors as the homepage.
 */
export function ReskinHeader() {
  return (
    <div className="design-21x contents">
      <SiteHeader />
    </div>
  );
}

export function ReskinFooter({
  closingCta = false,
}: {
  closingCta?: ClosingCta;
}) {
  return (
    <div className="design-21x contents">
      {closingCta === true ? <ClosingCtaSection /> : null}
      {typeof closingCta === "object" ? (
        <ClosingCtaSection
          title={closingCta.title}
          subtitle={closingCta.subtitle}
        />
      ) : null}
      <SiteFooter />
    </div>
  );
}

/**
 * An older page (Product, Pricing, About, Contact Sales, Try the AI) in the 21X look until its full
 * redesign: the 21X header, the page's own sections restyled by reskin.css, then the 21X closing
 * call to action (where the page had one) and footer.
 */
export default function ReskinLayout({
  children,
  closingCta = false,
}: {
  children: ReactNode;
  closingCta?: ClosingCta;
}) {
  return (
    <main className="max-w-full overflow-x-clip">
      <ReskinHeader />
      <div className="reskin-21x">{children}</div>
      <ReskinMotion />
      <ReskinFooter closingCta={closingCta} />
    </main>
  );
}
