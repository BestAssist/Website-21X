/**
 * Site footer — async server component.
 *
 * Fetches the `siteFooter` Sanity singleton (revalidated every 60s). When the
 * singleton is absent (not seeded yet, or Sanity is unreachable) it falls
 * back to the hardcoded defaults below, which mirror the original copy.
 */

import Image from "next/image";
import Link from "next/link";
import { getSiteFooter } from "@/sanity/site-footer";
import type {
  SiteFooterContactBlock,
  SiteFooterContent,
} from "@/sanity/site-footer-types";
import type { SiteNavLink } from "@/sanity/site-header-types";

const DEFAULT_CONTACT_BLOCKS: SiteFooterContactBlock[] = [
  {
    title: "Headquarters",
    body: "2655 N Airport Rd #60439\nFt. Myers, FL 33907",
    href: null,
  },
  {
    title: "Sales",
    body: "sales@structurely.com",
    href: "mailto:sales@structurely.com",
  },
  {
    title: "Support",
    body: "help@structurely.com",
    href: "mailto:help@structurely.com",
  },
];

const DEFAULT_PRIMARY_NAV_LINKS: SiteNavLink[] = [
  { label: "How it works", href: "/how-it-works", external: false },
  { label: "Use cases", href: "/use-cases", external: false },
  { label: "Pricing", href: "/pricing", external: false },
  { label: "News", href: "/news", external: false },
  { label: "About", href: "/about", external: false },
  { label: "Contact sales", href: "/contact", external: false },
];

const DEFAULT_ACCOUNT_LINKS: SiteNavLink[] = [
  { label: "Login", href: "https://accounts.structurely.com/", external: true },
  { label: "Privacy policy", href: "/privacy-policy", external: false },
  { label: "Terms of use", href: "/terms-of-use", external: false },
];

const DEFAULT_LOGO_SRC = "/assets/common/heading-logo.svg";
const DEFAULT_LOGO_ALT = "Structurely";
const DEFAULT_COPYRIGHT = "© 2026 Structurely. All rights reserved.";
const DEFAULT_LOGO_HREF = "/";

const linkClassName =
  "py-[6px] text-[14px] leading-[20px] font-medium tracking-[-0.084px] text-[#646464] transition-colors hover:text-[#202020]";

type ResolvedFooter = {
  logoSrc: string;
  logoAlt: string;
  logoHref: string;
  contactBlocks: SiteFooterContactBlock[];
  primaryNavLinks: SiteNavLink[];
  accountLinks: SiteNavLink[];
  copyright: string;
};

function resolveFooter(
  content: SiteFooterContent | null | undefined,
): ResolvedFooter {
  return {
    logoSrc: content?.logo?.url || DEFAULT_LOGO_SRC,
    logoAlt: content?.logo?.alt || DEFAULT_LOGO_ALT,
    logoHref: content?.logoHref || DEFAULT_LOGO_HREF,
    contactBlocks:
      content?.contactBlocks && content.contactBlocks.length > 0
        ? content.contactBlocks
        : DEFAULT_CONTACT_BLOCKS,
    primaryNavLinks:
      content?.primaryNavLinks && content.primaryNavLinks.length > 0
        ? content.primaryNavLinks
        : DEFAULT_PRIMARY_NAV_LINKS,
    accountLinks:
      content?.accountLinks && content.accountLinks.length > 0
        ? content.accountLinks
        : DEFAULT_ACCOUNT_LINKS,
    copyright: content?.copyright || DEFAULT_COPYRIGHT,
  };
}

/** Render a multi-line `body` string, preserving editor-supplied line breaks. */
function MultilineBody({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, idx) => (
        <span key={idx}>
          {line}
          {idx < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </>
  );
}

function ContactBlock({ block }: { block: SiteFooterContactBlock }) {
  const isExternalEmail = block.href?.startsWith("mailto:") ?? false;
  const isExternalUrl =
    block.href?.startsWith("http://") || block.href?.startsWith("https://");

  return (
    <div className="flex flex-col gap-1">
      <span className="text-[14px] leading-[20px] font-semibold text-[#202020]">
        {block.title}
      </span>
      {block.href ? (
        isExternalEmail || isExternalUrl ? (
          <a
            href={block.href}
            target={isExternalUrl ? "_blank" : undefined}
            rel={isExternalUrl ? "noopener noreferrer" : undefined}
            className="w-fit max-w-full break-all text-[14px] leading-[20px] font-medium tracking-[-0.084px] text-[#646464] transition-colors hover:text-[#202020]"
          >
            <MultilineBody text={block.body} />
          </a>
        ) : (
          <Link
            href={block.href}
            className="w-fit max-w-full break-all text-[14px] leading-[20px] font-medium tracking-[-0.084px] text-[#646464] transition-colors hover:text-[#202020]"
          >
            <MultilineBody text={block.body} />
          </Link>
        )
      ) : (
        <span className="text-[14px] leading-[20px] font-medium tracking-[-0.084px] wrap-break-word text-[#646464]">
          <MultilineBody text={block.body} />
        </span>
      )}
    </div>
  );
}

function FooterLink({ link }: { link: SiteNavLink }) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={linkClassName}>
      {link.label}
    </Link>
  );
}

export default async function FooterSection() {
  const content = await getSiteFooter();
  const resolved = resolveFooter(content);

  return (
    <footer id="footer" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-t border-[#E5E7EB] bg-[#F8F8F8]">
          <div className="flex flex-col gap-10 px-6 py-10 sm:px-8 md:px-12 lg:gap-12 lg:py-16">
            <Link
              href={resolved.logoHref}
              className="flex w-fit items-center gap-3 self-start transition-opacity hover:opacity-90"
            >
              <Image
                src={resolved.logoSrc}
                alt={resolved.logoAlt}
                width={115}
                height={24}
                className="h-auto w-[115px]"
              />
            </Link>

            <div className="flex w-full min-w-0 flex-col gap-10 md:flex-row md:justify-between md:gap-12">
              <div className="flex min-w-0 flex-col gap-8">
                {resolved.contactBlocks.map((block, idx) => (
                  <ContactBlock key={`${block.title}-${idx}`} block={block} />
                ))}
              </div>

              <div className="grid w-full min-w-0 grid-cols-2 gap-x-6 gap-y-1 sm:gap-x-10 md:flex md:w-auto md:shrink-0 md:gap-8">
                <nav
                  aria-label="Primary"
                  className="flex min-w-0 flex-col gap-1 md:w-[140px]"
                >
                  {resolved.primaryNavLinks.map((link) => (
                    <FooterLink
                      key={`${link.label}-${link.href}`}
                      link={link}
                    />
                  ))}
                </nav>

                <nav
                  aria-label="Account and legal"
                  className="flex min-w-0 flex-col gap-1 md:w-[140px]"
                >
                  {resolved.accountLinks.map((link) => (
                    <FooterLink
                      key={`${link.label}-${link.href}`}
                      link={link}
                    />
                  ))}
                </nav>
              </div>
            </div>
          </div>

          <div className="border-t border-[#E5E7EB] px-6 py-5 sm:px-8 md:px-12">
            <span className="block text-center text-[12px] leading-[16px] font-medium text-[#646464] sm:text-left">
              {resolved.copyright}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
