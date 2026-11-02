"use client";

import Button from "@/components/_ui/button";
import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import type {
  SiteHeaderContent,
  SiteNavLink,
} from "@/sanity/site-header-types";

/**
 * Hardcoded defaults that mirror the original (pre-CMS) values. They are used
 * whenever the `siteHeader` Sanity singleton has not been seeded yet, or
 * Sanity is unreachable. Keep this file and `seed-site-header.ts` in sync.
 */
const DEFAULT_NAV_LINKS: SiteNavLink[] = [
  { label: "Home", href: "/", external: false },
  { label: "How It Works", href: "/how-it-works", external: false },
  { label: "Use Cases", href: "/use-cases", external: false },
  { label: "Pricing", href: "/pricing", external: false },
];

const DEFAULT_COMPANY_LINKS: SiteNavLink[] = [
  { label: "About", href: "/about", external: false },
  { label: "News", href: "/news", external: false },
];

const DEFAULT_CONTACT_SALES_LINK: SiteNavLink = {
  label: "Contact Sales",
  href: "/contact",
  external: false,
};

const DEFAULT_LOGIN_LINK: SiteNavLink = {
  label: "Login",
  href: "https://accounts.structurely.com/?_gl=1*cux1k0*_gcl_au*OTkyNzI4NzUxLjE3NzY3NzUzMjcuMTk3NjM1ODE2My4xNzc2ODgyMjMxLjE3NzY4ODIyNDE.#/login",
  external: true,
};

const DEFAULT_TRY_AI_CTA: SiteNavLink = {
  label: "Try the AI",
  href: "/try",
  external: false,
};

const DEFAULT_LOGO_SRC = "/assets/common/heading-logo.svg";
const DEFAULT_LOGO_ALT = "Structurely";
const DEFAULT_LOGO_HREF = "/";

const mobileMenuShadow = {
  boxShadow:
    "0px 24px 24px -12px #3333330D, 0px 12px 12px -6px #3333330D, 0px 6px 6px -3px #3333330D, 0px 3px 3px -1.5px #3333330D, 0px 1px 1px -0.5px #3333330D, 0px 0px 0px 1px #00000014",
};

type ResolvedHeader = {
  logoSrc: string;
  logoAlt: string;
  logoHref: string;
  navLinks: SiteNavLink[];
  companyLabel: string;
  companyLinks: SiteNavLink[];
  contactSalesLink: SiteNavLink;
  loginLink: SiteNavLink;
  tryAiCta: SiteNavLink;
};

function resolveHeader(
  content: SiteHeaderContent | null | undefined,
): ResolvedHeader {
  const navLinks =
    content?.navLinks && content.navLinks.length > 0
      ? content.navLinks
      : DEFAULT_NAV_LINKS;

  const companyLinks =
    content?.companyMenu?.links && content.companyMenu.links.length > 0
      ? content.companyMenu.links
      : DEFAULT_COMPANY_LINKS;

  return {
    logoSrc: content?.logo?.url || DEFAULT_LOGO_SRC,
    logoAlt: content?.logo?.alt || DEFAULT_LOGO_ALT,
    logoHref: content?.logoHref?.trim() || DEFAULT_LOGO_HREF,
    navLinks,
    companyLabel: content?.companyMenu?.label || "Company",
    companyLinks,
    contactSalesLink: content?.contactSalesLink ?? DEFAULT_CONTACT_SALES_LINK,
    loginLink: content?.loginLink ?? DEFAULT_LOGIN_LINK,
    tryAiCta: content?.tryAiCta ?? DEFAULT_TRY_AI_CTA,
  };
}

function isCompanyHrefActive(href: string, pathname: string): boolean {
  if (href === "/news") {
    return pathname === "/news" || pathname.startsWith("/news/");
  }
  return href === pathname;
}

export default function HeaderContent({
  content,
}: {
  content?: SiteHeaderContent | null;
}) {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const resolved = resolveHeader(content);

  const isCompanyActive = resolved.companyLinks.some((l) =>
    isCompanyHrefActive(l.href, pathname),
  );

  const handleMenuToggle = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAFAFA]">
      <div className="px-global border-b border-[#E5E7EB]">
        <div className="max-w-global mx-auto flex items-center gap-8 py-[20px]">
          {/* Logo */}
          <HeaderLogoLink
            href={resolved.logoHref}
            className="flex-shrink-0"
            onClick={() => {
              if (resolved.logoHref === "/") handleHomeClick();
            }}
          >
            <Image
              src={resolved.logoSrc}
              alt={resolved.logoAlt}
              width={115}
              height={24}
              className="h-auto w-[115px] lg:hidden"
            />
            <Image
              src={resolved.logoSrc}
              alt={resolved.logoAlt}
              width={115}
              height={24}
              className="hidden lg:block"
            />
          </HeaderLogoLink>

          {/* Desktop Nav */}
          <nav className="hidden flex-1 items-center justify-center gap-2 lg:flex">
            {resolved.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={link.href === "/" ? handleHomeClick : undefined}
                  className="px-[10px] py-1 text-[14px] leading-[20px] tracking-[-0.084px] transition-colors"
                  style={{ color: isActive ? "#202020" : "#646464" }}
                >
                  {link.label}
                </Link>
              );
            })}

            <div
              className="group relative py-2"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className="flex cursor-pointer items-center gap-1 py-1 pl-[10px] text-[14px] leading-[20px] tracking-[-0.084px] transition-colors"
                style={{
                  color:
                    isCompanyActive || dropdownOpen ? "#202020" : "#646464",
                }}
              >
                {resolved.companyLabel}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M4 6L8 10L12 6"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute top-full left-0 z-50 min-w-[152px] pt-2">
                  <div className="overflow-hidden rounded-[10px] border border-[#E4E4E7] bg-white shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)]">
                    {resolved.companyLinks.map((link, index) => (
                      <Link
                        key={`${link.label}-${link.href}`}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        onClick={() => setDropdownOpen(false)}
                        className={`block px-4 py-3 text-[14px] leading-[20px] tracking-[-0.084px] text-[#202020] transition-colors hover:bg-[#F7F7F8] ${
                          index !== resolved.companyLinks.length - 1
                            ? "border-b border-[#E4E4E7]"
                            : ""
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href={resolved.contactSalesLink.href}
              target={resolved.contactSalesLink.external ? "_blank" : undefined}
              rel={
                resolved.contactSalesLink.external
                  ? "noopener noreferrer"
                  : undefined
              }
              className="px-[10px] py-1 text-[14px] leading-[20px] tracking-[-0.084px] transition-colors"
              style={{
                color:
                  pathname === resolved.contactSalesLink.href
                    ? "#202020"
                    : "#646464",
              }}
            >
              {resolved.contactSalesLink.label}
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden flex-shrink-0 items-center gap-3 lg:flex">
            <Link
              href={resolved.loginLink.href}
              target={resolved.loginLink.external ? "_blank" : undefined}
              rel={
                resolved.loginLink.external ? "noopener noreferrer" : undefined
              }
              className="px-[10px] py-[4px] text-center align-middle text-[14px] leading-[20px] font-medium tracking-[-0.6%] text-[#646464]"
            >
              {resolved.loginLink.label}
            </Link>
            <Link
              href={resolved.tryAiCta.href}
              target={resolved.tryAiCta.external ? "_blank" : undefined}
              rel={
                resolved.tryAiCta.external ? "noopener noreferrer" : undefined
              }
            >
              <Button
                size="sm"
                className="tracking-0 text-[14px]! leading-[20px]"
              >
                {resolved.tryAiCta.label}
              </Button>
            </Link>
          </div>

          {/* Mobile Right: CTA + Hamburger */}
          <div className="flex flex-1 items-center justify-end gap-3 lg:hidden">
            <Link
              href={resolved.tryAiCta.href}
              target={resolved.tryAiCta.external ? "_blank" : undefined}
              rel={
                resolved.tryAiCta.external ? "noopener noreferrer" : undefined
              }
            >
              <Button
                variant="outline"
                size="md"
                className="max-w-[139px] text-center"
              >
                {resolved.tryAiCta.label}
              </Button>
            </Link>
            <MobileMenuButton
              isMenuOpen={mobileMenuOpen}
              onToggle={handleMenuToggle}
            />
          </div>
        </div>
      </div>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        resolved={resolved}
      />
    </header>
  );
}

function MobileMenuButton({
  isMenuOpen,
  onToggle,
}: {
  isMenuOpen: boolean;
  onToggle: () => void;
}) {
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuTL = useRef<ReturnType<typeof gsap.timeline> | null>(null);

  useGSAP(
    () => {
      if (!line1Ref.current || !line2Ref.current) return;

      menuTL.current = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.inOut" },
      });

      menuTL.current
        .to(line1Ref.current, { y: 0, duration: 0.18 })
        .to(line2Ref.current, { y: 0, duration: 0.18 }, "<")
        .to(line1Ref.current, { y: 0, rotation: 225, duration: 0.4 })
        .to(line2Ref.current, { y: 0, rotation: -45, duration: 0.28 }, "<");
    },
    { scope: containerRef },
  );

  useGSAP(
    () => {
      if (!menuTL.current) return;
      if (isMenuOpen) {
        menuTL.current.play();
      } else {
        menuTL.current.reverse();
      }
    },
    { dependencies: [isMenuOpen] },
  );

  return (
    <button
      type="button"
      onClick={onToggle}
      className="relative flex h-[40px] w-[40px] flex-shrink-0 items-center justify-center rounded-[12px] bg-white"
      style={mobileMenuShadow}
      aria-label={isMenuOpen ? "Close menu" : "Open menu"}
    >
      <div
        ref={containerRef}
        className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2.5"
      >
        <Image
          src="/assets/common/menu-bar.svg"
          alt="Menu"
          width={24}
          height={24}
        />
      </div>
    </button>
  );
}

function MobileMenu({
  isOpen,
  onClose,
  resolved,
}: {
  isOpen: boolean;
  onClose: () => void;
  resolved: ResolvedHeader;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className={cn(
        "fixed inset-0 z-[60] flex flex-col border-b bg-[#FAFAFA] transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] lg:hidden",
        !isOpen && "-translate-y-full",
      )}
    >
      {/* Overlay Header */}
      <div className="flex flex-col gap-5 border-b border-[#E5E7EB] px-6 py-6">
        <div className="flex items-center justify-between">
          <HeaderLogoLink
            href={resolved.logoHref}
            onClick={() => {
              if (resolved.logoHref === "/")
                window.scrollTo({ top: 0, behavior: "instant" });
              onClose();
            }}
          >
            <Image
              src={resolved.logoSrc}
              alt={resolved.logoAlt}
              width={115}
              height={24}
              className="h-auto w-[115px] lg:hidden"
            />
            <Image
              src={resolved.logoSrc}
              className="hidden h-[24px] w-[115px] lg:block"
              alt={resolved.logoAlt}
              width={115}
              height={24}
            />
          </HeaderLogoLink>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[12px] bg-white"
            style={mobileMenuShadow}
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.4585 6.45801L13.5418 13.5413M13.5418 6.45801L6.4585 13.5413"
                stroke="#646464"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            href={resolved.tryAiCta.href}
            target={resolved.tryAiCta.external ? "_blank" : undefined}
            rel={
              resolved.tryAiCta.external ? "noopener noreferrer" : undefined
            }
          >
            <Button
              variant="outline"
              size="md"
              className="flex w-full justify-center rounded-[10px] border-[#006FFF] text-center text-[#006FFF]"
            >
              {resolved.tryAiCta.label}
            </Button>
          </Link>
          <Link
            href={resolved.loginLink.href}
            target={resolved.loginLink.external ? "_blank" : undefined}
            rel={
              resolved.loginLink.external ? "noopener noreferrer" : undefined
            }
          >
            <Button
              variant="secondary"
              size="md"
              className="flex max-h-[39px] w-full justify-center rounded-[10px] border text-center shadow-none"
            >
              {resolved.loginLink.label}
            </Button>
          </Link>
        </div>
      </div>

      {/* Nav Links with reveal animation */}
      <nav className="flex flex-col divide-y divide-[#E5E7EB]">
        {resolved.navLinks.map((link) => (
          <div key={`${link.label}-${link.href}`} className="overflow-hidden">
            <div className="nav-reveal">
              <Link
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={() => {
                  if (link.href === "/")
                    window.scrollTo({ top: 0, behavior: "instant" });
                  onClose();
                }}
                className="flex items-center justify-between px-6 py-4 text-[16px] leading-[24px] tracking-[-0.176px] text-[#202020]"
              >
                {link.label}
                <ChevronArrow />
              </Link>
            </div>
          </div>
        ))}
        <div className="hidden px-6 py-3 md:block">
          <p className="text-[12px] font-medium tracking-[-0.02em] text-[#646464]">
            {resolved.companyLabel}
          </p>
        </div>
        {resolved.companyLinks.map((link) => (
          <div key={`${link.label}-${link.href}`} className="overflow-hidden">
            <div className="nav-reveal">
              <Link
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={onClose}
                className="flex items-center justify-between px-6 py-4 text-[16px] leading-[24px] tracking-[-0.176px] text-[#202020]"
              >
                {link.label}
                <ChevronArrow />
              </Link>
            </div>
          </div>
        ))}
        <div className="overflow-hidden">
          <div className="nav-reveal">
            <Link
              href={resolved.contactSalesLink.href}
              target={
                resolved.contactSalesLink.external ? "_blank" : undefined
              }
              rel={
                resolved.contactSalesLink.external
                  ? "noopener noreferrer"
                  : undefined
              }
              onClick={onClose}
              className="flex items-center justify-between px-6 py-4 text-[16px] leading-[24px] tracking-[-0.176px] text-[#202020]"
            >
              {resolved.contactSalesLink.label}
              <ChevronArrow />
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}

function HeaderLogoLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const external =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:");
  if (external) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

function ChevronArrow() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.6665 4.79199L16.8748 10.0003L11.6665 15.2087"
        stroke="#646464"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.25 10H3.125"
        stroke="#646464"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
