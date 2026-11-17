"use client";

import { useEffect, useState } from "react";
import { useAiChatWidgetStore } from "@/stores/ai-chat-widget-store";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { LiveDemoPhoneRow } from "@/components/home/live-demo-phone-row";
import { AiCallForm } from "@/components/_common/ai-call-form";
import { getIndustryHref, INDUSTRIES } from "@/data/industries";

/** The industry pages, at the top level since the URL change ("/private-aviation"). */
const INDUSTRY_HREFS = INDUSTRIES.map(({ slug }) => getIndustryHref(slug));

/**
 * "Try our AI now": the visitor enters a phone number and gets a live AI call.
 * New homepage: it rises in once the visitor has scrolled past the hero (the hero already offers a live call)
 * and hides again back at the top, and while the footer is on screen so it never covers the footer links.
 * Closing it keeps it closed for the visit. Not shown on news pages, nor on Try the AI, whose own form is the same thing
 * (on phones the box covered that form; Corey, 11/13).
 */
function useFooterInView(active: boolean) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!active || !footer) return;
    const observer = new IntersectionObserver((entries) => setInView(entries[entries.length - 1].isIntersecting));
    observer.observe(footer);
    return () => {
      observer.disconnect();
      setInView(false);
    };
  }, [active]);
  return inView;
}

export default function AiChatWidget() {
  const pathname = usePathname();
  const isOpen = useAiChatWidgetStore((state) => state.isOpen);
  const isHomeHeroInView = useAiChatWidgetStore((state) => state.isHomeHeroInView);
  const closeWidget = useAiChatWidgetStore((state) => state.closeWidget);

  // The homepage and the industry pages open on a full-screen video hero: the widget waits until it is passed.
  const isHome = pathname === "/" || pathname.startsWith("/industries/") || INDUSTRY_HREFS.includes(pathname);
  const footerInView = useFooterInView(isHome);

  const isNewsPage = pathname === "/news" || pathname.startsWith("/news/");
  const hidden = isNewsPage || pathname === "/try";
  const visible = hidden ? false : isHome ? isOpen && !isHomeHeroInView && !footerInView : isOpen;

  return (
    <>
      {/* The hidden HubSpot call form stays on the page, so a number entered in any phone field (hero, cards, closing
          call to action) is sent even while this box is hidden. */}
      {hidden ? null : <AiCallForm />}
      <AnimatePresence>
        {visible ? (
          <motion.div
            key="ai-chat-widget"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 md:left-auto md:w-[408px] md:px-6 md:pb-6"
          >
            <div className="bg-primary border-primary flex flex-col gap-3.5 rounded-2xl border p-4 shadow-[0_24px_48px_-20px_rgba(29,36,56,0.3)]">
              <div className="flex items-center justify-between">
                <span className="bg-brand-soft flex size-10 items-center justify-center rounded-xl" aria-hidden>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M20 2v4M22 4h-4M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM6 20a2 2 0 1 1-4 0 2 2 0 0 1 4 0"
                      stroke="#009B49"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <button
                  type="button"
                  onClick={closeWidget}
                  className="text-tertiary hover:text-primary cursor-pointer rounded-full p-1 transition-[color,transform,scale] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110"
                  aria-label="Close"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-body-xs text-brand font-semibold tracking-[0.06em] uppercase">Try our AI now</p>
                <p className="text-body-sm text-secondary">
                  Automate your sales with AI calling, texting, appointment setting, &amp; live phone transfers.
                </p>
              </div>
              <div className="-mx-1.5 -my-3">
                <LiveDemoPhoneRow trackInView={false} tone="brand" />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
