import Badge from "@/components/_ui/badge";
import { BrandVideoPlayer } from "@/components/_ui/brand-video-player";
import { RichHeading } from "@/components/_ui/rich-heading";
import { resolveVideoAssetUrl } from "@/sanity/home";
import type { AutomateVideoContent } from "@/sanity/home-types";

/**
 * Hardcoded fallback used when the component is rendered without a `content`
 * prop OR when the editor hasn't supplied a video yet. The defaults still
 * point at `/public/videos/...` so the home page is visually unchanged on
 * day one of the migration; once an editor uploads a video (or pastes an
 * external URL) in Studio, the Sanity value takes over.
 */
export const DEFAULT_AUTOMATE_VIDEO_CONTENT: AutomateVideoContent = {
  badge: "Automate your sales process",
  headline: [
    { text: "Focus on the ", highlight: false, lineBreakAfter: false },
    { text: "most valuable", highlight: true, lineBreakAfter: false },
    { text: " opportunities.", highlight: false, lineBreakAfter: false },
  ],
  videoSrc: {
    sourceType: "external",
    uploadUrl: null,
    externalUrl: "/videos/promo.mp4",
  },
  videoPoster: {
    sourceType: "external",
    uploadUrl: null,
    externalUrl: "/videos/promo.gif",
  },
  videoTitle: "Promo video: automate your sales process",
};

const FALLBACK_VIDEO_SRC = "/videos/promo.mp4";
const FALLBACK_POSTER_SRC = "/videos/promo.gif";

function AutomateVideoSection({
  content,
}: {
  content?: AutomateVideoContent | null;
}) {
  const c = content ?? DEFAULT_AUTOMATE_VIDEO_CONTENT;
  const videoSrc = resolveVideoAssetUrl(c.videoSrc) ?? FALLBACK_VIDEO_SRC;
  const posterSrc = resolveVideoAssetUrl(c.videoPoster) ?? FALLBACK_POSTER_SRC;

  return (
    <section id="automate-video" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="flex flex-col items-center border-b border-[#E5E7EB] px-4 py-8 md:px-24 md:py-16">
            <div className="flex w-full max-w-[40.375em] flex-col items-center gap-4">
              {c.badge ? <Badge text={c.badge} /> : null}
              <h2 data-reveal="words" className="max-w-[11.5em] text-center">
                <RichHeading parts={c.headline} />
              </h2>
            </div>
          </div>
          <div className="bg-white">
            <BrandVideoPlayer
              src={videoSrc}
              poster={posterSrc}
              title={c.videoTitle}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AutomateVideoSection;
