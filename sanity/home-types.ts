/**
 * Strict TypeScript types for the home-page GROQ projection.
 *
 * Keep these in sync with `homePageQuery` in `sanity/queries.ts` and the matching
 * Studio schema in `studio-structurely/schemaTypes/sections/*`. We hand-roll the
 * types instead of pulling in `sanity-codegen` because the home page is the only
 * page on this projection today.
 */

export type RichHeadingPart = {
  text: string;
  highlight: boolean;
  lineBreakAfter: boolean;
};

export type SeoContent = {
  title: string;
  description: string;
};

export type LinkButtonContent = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

/**
 * Image projected by GROQ as `{ url, lqip, width, height, alt }`.
 * `url` and `lqip` come from `image.asset->url` / `image.asset->metadata.lqip`.
 * `width`/`height` are the editor-provided intrinsic-size hints (NOT the raw
 * Sanity asset dimensions).
 */
export type ImageWithAltContent = {
  url: string;
  lqip: string | null;
  alt: string;
  width: number | null;
  height: number | null;
};

export type MediaUrlContent = {
  src: string;
};

/**
 * Video asset projected from the `videoAsset` Sanity object.
 * One of `uploadUrl` or `externalUrl` will be populated based on `sourceType`.
 * Use `resolveVideoAssetUrl()` (in `sanity/home.ts`) to get the final src string.
 */
export type VideoAssetContent = {
  sourceType: "upload" | "external";
  uploadUrl: string | null;
  externalUrl: string | null;
};

/**
 * Discriminated asset projected from the `riveOrImage` Sanity object.
 * - `mediaType: 'rive'` → `riveUrl` is populated (Sanity-hosted .riv URL).
 * - `mediaType: 'image'` → `image` is populated.
 */
export type RiveOrImageContent = {
  mediaType: "rive" | "image";
  riveUrl: string | null;
  image: ImageWithAltContent | null;
};

export type IconChipKey =
  | "powerAutoDialer"
  | "qualifyingConversations"
  | "appointmentSetting"
  | "localPhoneNumbers"
  | "qualifiedLiveTransfers"
  | "followupSalesAssistant"
  | "taskCreationNotifications"
  | "dripFollowupCampaigns";

export type IconChipContent = {
  label: string;
  color: string;
  iconKey: IconChipKey;
};

// ─── per-section content shapes ────────────────────────────────────────────

export type HeroContent = {
  headline: RichHeadingPart[];
  subheading: string;
};

export type LiveDemoContent = {
  prefix: string;
  middle: string;
  suffix: string;
  helperText: string;
};

export type HeroAnimationContent = {
  asset: RiveOrImageContent;
};

export type TrustedLogosContent = {
  lead: string;
  accent: string;
  logos: ImageWithAltContent[];
};

export type AutomateVideoContent = {
  badge: string;
  headline: RichHeadingPart[];
  videoSrc: VideoAssetContent;
  videoPoster: VideoAssetContent;
  videoTitle: string;
};

export type StatItemContent = {
  end: number;
  suffix: string;
  decimals: number;
  label: string;
  highlight: boolean;
  snap: number | null;
};

export type StatsContent = {
  stats: StatItemContent[];
};

export type ProblemContent = {
  badge: string;
  headline: RichHeadingPart[];
  desktopLayers: ImageWithAltContent[];
  mobileImage: ImageWithAltContent;
};

export type CrmLogoItem = {
  image: ImageWithAltContent;
  smWidth: number;
  smHeight: number;
  hasShadow: boolean;
};

export type CrmLogosContent = {
  badge: string;
  headline: RichHeadingPart[];
  logos: CrmLogoItem[];
};

export type AiFeatureCardContent = {
  statText: string;
  heading: string;
  description: string;
  imageAlt: string;
  riveSrc: MediaUrlContent;
};

export type AiFeaturesContent = {
  cards: AiFeatureCardContent[];
};

export type HowItWorksFeatureContent = {
  title: string;
  description: string;
  pillLabels: string[];
  iconImage: ImageWithAltContent;
  iconWidth: number;
  iconHeight: number;
};

export type HowItWorksContent = {
  headline: string;
  features: HowItWorksFeatureContent[];
  riveSrc: MediaUrlContent;
};

export type SmartOutreachContent = {
  badge: string;
  headline: RichHeadingPart[];
  rowOneChips: IconChipContent[];
  rowTwoChips: IconChipContent[];
};

export type IndustryChatMessage = {
  text: string;
  fromUser: boolean;
};

export type IndustryItemContent = {
  title: string;
  description: string;
  riveState: number;
  chat: {
    sender: string;
    subtitle: string;
    time: string;
    messages: IndustryChatMessage[];
  };
};

export type IndustrySelectorContent = {
  riveSrc: MediaUrlContent;
  handIcon: ImageWithAltContent;
  prevAriaLabel: string;
  nextAriaLabel: string;
  loadingLabel: string;
  industries: IndustryItemContent[];
};

export type UseCasesContent = {
  headline: string;
  industrySelector: IndustrySelectorContent;
};

// ─── full home-page document ──────────────────────────────────────────────

export type HomePageData = {
  seo: SeoContent;
  hero: HeroContent | null;
  liveDemo: LiveDemoContent | null;
  heroAnimation: HeroAnimationContent | null;
  trustedLogos: TrustedLogosContent | null;
  automateVideo: AutomateVideoContent | null;
  stats: StatsContent | null;
  problem: ProblemContent | null;
  crmLogos: CrmLogosContent | null;
  aiFeatures: AiFeaturesContent | null;
  howItWorks: HowItWorksContent | null;
  smartOutreach: SmartOutreachContent | null;
  useCases: UseCasesContent | null;
};
