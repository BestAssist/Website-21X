"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import Badge from "@/components/_ui/badge";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { ImageWithAltContent, ProblemContent } from "@/sanity/home-types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DASHBOARD_DEFAULT_ALT =
  "Structurely dashboard with lead metrics, activity chart, and pipeline overview";

export const DEFAULT_PROBLEM_CONTENT: ProblemContent = {
  badge: "Seamless AI tools that convert",
  headline: [
    {
      text: "Get more qualified appointments. ",
      highlight: false,
      lineBreakAfter: true,
    },
    {
      text: "Grow your revenue.",
      highlight: true,
      lineBreakAfter: false,
    },
  ],
  desktopLayers: [
    {
      url: "/assets/home/dashboard/dashboard1.png",
      lqip: null,
      alt: DASHBOARD_DEFAULT_ALT,
      width: 2256,
      height: 960,
    },
    {
      url: "/assets/home/dashboard/dashboard2.png",
      lqip: null,
      alt: DASHBOARD_DEFAULT_ALT,
      width: 2256,
      height: 960,
    },
    {
      url: "/assets/home/dashboard/dashboard3.png",
      lqip: null,
      alt: DASHBOARD_DEFAULT_ALT,
      width: 2256,
      height: 960,
    },
  ],
  mobileImage: {
    url: "/assets/home/dashboard/dash-mobile.png",
    lqip: null,
    alt: "Structurely dashboard mobile view with lead metrics and activity overview",
    width: 342,
    height: 217.74,
  },
};

function DashboardLayerImage({
  layer,
  className,
}: {
  layer: ImageWithAltContent;
  className: string;
}) {
  return (
    <Image
      src={layer.url}
      alt={layer.alt || DASHBOARD_DEFAULT_ALT}
      width={layer.width || 2256}
      height={layer.height || 960}
      className={className}
      sizes="(max-width: 768px) 100vw, min(1024px, 100vw)"
    />
  );
}

function ProblemDashboardStack({ layers }: { layers: ImageWithAltContent[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const l1 = layer1Ref.current;
      const l2 = layer2Ref.current;
      const l3 = layer3Ref.current;
      if (!wrap || !l1 || !l2 || !l3) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          return;
        }

        const scroll = {
          trigger: wrap,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.15,
          invalidateOnRefresh: true,
        } as const;

        gsap.to(l1, { y: -52, ease: "none", scrollTrigger: { ...scroll } });
        gsap.to(l2, { y: -160, ease: "none", scrollTrigger: { ...scroll } });
        gsap.to(l3, { y: 64, ease: "none", scrollTrigger: { ...scroll } });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: wrapRef },
  );

  const [front, mid, back] = layers;

  return (
    <div
      ref={wrapRef}
      className="relative z-0 hidden overflow-hidden border-t border-[#E5E7EB] md:block"
    >
      <div ref={layer1Ref} className="will-change-transform">
        <DashboardLayerImage
          layer={front}
          className="h-auto w-full max-w-5xl"
        />
      </div>
      <div className="absolute top-0 left-1/2 w-full max-w-5xl -translate-x-1/2">
        <div ref={layer2Ref} className="will-change-transform">
          <DashboardLayerImage layer={mid} className="h-auto w-full" />
        </div>
      </div>
      <div className="absolute top-0 left-1/2 -z-10 w-full max-w-5xl -translate-x-1/2">
        <div ref={layer3Ref} className="will-change-transform">
          <DashboardLayerImage layer={back} className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
}

function OverviewProblemSection({
  content,
}: {
  content?: ProblemContent | null;
}) {
  const c = content ?? DEFAULT_PROBLEM_CONTENT;
  const desktopLayers =
    c.desktopLayers && c.desktopLayers.length === 3
      ? c.desktopLayers
      : DEFAULT_PROBLEM_CONTENT.desktopLayers;
  const mobile = c.mobileImage ?? DEFAULT_PROBLEM_CONTENT.mobileImage;

  return (
    <section id="overview-problem" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB] md:space-y-[64px]">
          <div className="flex flex-col items-center">
            <div className="md:pt-section-md flex w-full flex-col items-center gap-3 px-3 py-8 md:gap-4 md:px-6">
              <div className="flex flex-col items-center gap-4">
                {c.badge ? <Badge text={c.badge} /> : null}
                <h2 data-reveal="words" className="max-w-[11em] text-center">
                  <RichHeading parts={c.headline} />
                </h2>
              </div>
            </div>
          </div>

          <Image
            src={mobile.url}
            alt={mobile.alt}
            width={mobile.width || 342}
            height={mobile.height || 218}
            className="h-auto w-full border-t border-[#E5E7EB] p-4 md:hidden"
          />
          <ProblemDashboardStack layers={desktopLayers} />
        </div>
      </div>
    </section>
  );
}

export default OverviewProblemSection;
