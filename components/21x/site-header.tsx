"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HEADER_ACTIONS, HEADER_NAV, type NavGroup } from "@/data/navigation-21x";
import { ButtonLink, CONTAINER, GUTTER } from "./ui";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
      className={cn("transition-transform duration-200", open && "rotate-180")}
    >
      <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The Industries panel: three columns of industries, each with its icon and a line, the current page highlighted, and a call to action to the Contact page. */
function IndustriesPanel({ group, onPick }: { group: NavGroup; onPick: () => void }) {
  const pathname = usePathname();
  if (!group.links || !group.panel) return null;
  return (
    <div className="bg-primary border-primary w-[min(880px,calc(100vw-80px))] rounded-3xl border p-4 shadow-[0_24px_48px_-20px_rgba(29,36,56,0.28)]">
      <ul className="grid grid-cols-3 gap-1">
        {group.links.map((link) => {
          // A top-level industry address is served from /industries/..., which is the path the page sees.
          const current = pathname === link.href || pathname === `/industries${link.href}`;
          return (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={onPick}
                aria-current={current ? "page" : undefined}
                className={cn("hover:bg-secondary flex gap-3 rounded-2xl p-3 transition-colors", current && "bg-brand-soft hover:bg-brand-soft")}
              >
                {link.icon ? (
                  <span className="bg-brand-soft flex size-9 shrink-0 items-center justify-center rounded-xl">
                    <Image src={link.icon} alt="" width={18} height={18} />
                  </span>
                ) : null}
                <span className="flex flex-col gap-0.5">
                  <span className="text-body-sm text-primary font-semibold">{link.label}</span>
                  <span className="text-body-xs text-secondary">{link.description}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="border-secondary mt-3 flex items-center justify-between gap-4 border-t px-3 pt-3">
        <p className="text-body-sm text-primary font-medium">{group.panel.note}</p>
        <span onClick={onPick} className="shrink-0">
          <ButtonLink href={group.panel.more.href} className="whitespace-nowrap">
            {group.panel.more.label}
          </ButtonLink>
        </span>
      </div>
    </div>
  );
}

function DesktopMenu({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (!group.links) {
    return (
      <Link href={group.href ?? "/"} className="text-body-sm text-primary font-medium hover:text-brand transition-colors">
        {group.label}
      </Link>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="text-body-sm text-primary hover:text-brand flex cursor-pointer items-center gap-1 font-medium transition-colors"
      >
        {group.label}
        <Chevron open={open} />
      </button>
      <div
        className={cn(
          "absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3 transition-all duration-150",
          open ? "visible opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        {group.panel ? (
          <IndustriesPanel group={group} onPick={() => setOpen(false)} />
        ) : (
          <ul className="bg-primary border-primary shadow-lg min-w-56 rounded-2xl border p-2">
            {group.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-body-sm text-primary hover:bg-secondary block rounded-xl px-3 py-2 font-medium transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="bg-primary border-secondary sticky top-0 z-50 border-b">
      <div className={cn(GUTTER, "py-4 md:py-5")}>
        <div className={cn(CONTAINER, "flex items-center justify-between")}>
          <Link href="/" aria-label="21X home" className="shrink-0">
            <Image
              src="/assets/21x/brand/logo-horizontal.svg"
              alt="21X, formerly Structurely"
              width={196}
              height={32}
              priority
              className="h-7 w-auto lg:h-8"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {HEADER_NAV.map((group) => (
              <DesktopMenu key={group.label} group={group} />
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={HEADER_ACTIONS.signIn.href} className="text-body-sm text-primary hover:text-brand font-medium transition-colors">
              {HEADER_ACTIONS.signIn.label}
            </a>
            <ButtonLink href={HEADER_ACTIONS.talk.href}>{HEADER_ACTIONS.talk.label}</ButtonLink>
          </div>

          <button
            type="button"
            className="-mr-1 cursor-pointer p-1 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" stroke="#1d2438" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <Image src="/assets/21x/icons/menu.svg" alt="" width={24} height={24} />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="bg-primary border-secondary fixed inset-x-0 top-[61px] bottom-0 overflow-y-auto border-t md:top-[69px] lg:hidden">
          <nav aria-label="Mobile" className={cn(GUTTER, "flex flex-col gap-8 py-8")}>
            {HEADER_NAV.map((group) => (
              <div key={group.label} className="flex flex-col gap-3">
                {group.links ? (
                  <>
                    <p className="text-body-xs text-tertiary font-semibold tracking-wide uppercase">{group.label}</p>
                    <ul className="flex flex-col gap-2">
                      {group.links.map((link) => (
                        <li key={link.label}>
                          <Link href={link.href} onClick={() => setMenuOpen(false)} className="text-body-lg text-primary flex items-center gap-3 font-medium">
                            {link.icon ? (
                              <span className="bg-brand-soft flex size-8 shrink-0 items-center justify-center rounded-lg">
                                <Image src={link.icon} alt="" width={16} height={16} />
                              </span>
                            ) : null}
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link href={group.href ?? "/"} onClick={() => setMenuOpen(false)} className="text-body-lg text-primary font-medium">
                    {group.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="border-secondary flex flex-col gap-4 border-t pt-6">
              <ButtonLink href={HEADER_ACTIONS.talk.href} size="lg" className="w-full">
                {HEADER_ACTIONS.talk.label}
              </ButtonLink>
              <a href={HEADER_ACTIONS.signIn.href} className="text-body-md text-primary text-center font-medium">
                {HEADER_ACTIONS.signIn.label}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
