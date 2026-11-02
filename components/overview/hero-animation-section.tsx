"use client";

import Image from "next/image";
import Rive from "@/components/_ui/rive";
import { Fit, Layout } from "@rive-app/react-canvas";
import type {
  HeroAnimationContent,
  ImageWithAltContent,
} from "@/sanity/home-types";

/**
 * Defaults shown when no Sanity content is provided. Preserves the original
 * dual-asset behavior (Rive on desktop, static image on mobile) so the page
 * is visually unchanged on day one of the migration. Once an editor uploads
 * a single asset in Studio, that asset renders across all viewports.
 */
const DEFAULT_DESKTOP_RIVE_SRC = "/rive/home/hero.riv";
const DEFAULT_MOBILE_IMAGE: ImageWithAltContent = {
  url: "/assets/home/hero-mobile.png",
  lqip: null,
  alt: "Structurely AI platform overview",
  width: 1200,
  height: 630,
};

export const DEFAULT_HERO_ANIMATION_CONTENT: HeroAnimationContent | null = null;

function FallbackHeroAnimation() {
  return (
    <>
      <Rive
        src={DEFAULT_DESKTOP_RIVE_SRC}
        className="hidden w-full object-cover md:block"
        layout={new Layout({ fit: Fit.Cover, layoutScaleFactor: 1 })}
      />
      <Image
        src={DEFAULT_MOBILE_IMAGE.url}
        alt={DEFAULT_MOBILE_IMAGE.alt}
        width={DEFAULT_MOBILE_IMAGE.width || 1200}
        height={DEFAULT_MOBILE_IMAGE.height || 630}
        className="mx-auto w-full max-w-[375px] object-cover px-[12px] pt-[32px] md:hidden"
        priority
      />
    </>
  );
}

function HeroAnimationSection({
  content,
}: {
  content?: HeroAnimationContent | null;
}) {
  const asset = content?.asset;

  let body: React.ReactNode;
  if (!asset || (!asset.riveUrl && !asset.image?.url)) {
    body = <FallbackHeroAnimation />;
  } else if (asset.mediaType === "rive" && asset.riveUrl) {
    body = (
      <Rive
        src={asset.riveUrl}
        className="w-full object-cover"
        layout={new Layout({ fit: Fit.Cover, layoutScaleFactor: 1 })}
      />
    );
  } else if (asset.mediaType === "image" && asset.image?.url) {
    body = (
      <Image
        src={asset.image.url}
        alt={asset.image.alt}
        width={asset.image.width || 1200}
        height={asset.image.height || 630}
        className="mx-auto w-full object-cover"
        priority
      />
    );
  } else {
    body = <FallbackHeroAnimation />;
  }

  return (
    <div className="px-global">
      <section
        id="hero-animation"
        className="max-w-global relative mx-auto flex min-h-[260px] w-full items-stretch justify-center border-x border-[#E5E7EB] md:min-h-[480px]"
      >
        {body}
      </section>
    </div>
  );
}

export default HeroAnimationSection;
