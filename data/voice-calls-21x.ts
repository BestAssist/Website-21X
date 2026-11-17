/**
 * The featured voice demo on each industry page: one recorded AI call per industry (Khalid, 11/15), shown above the
 * conversation cards. Keyed by the industry (data/industries-21x.ts slug). An industry without an entry shows no demo.
 *
 * sample: true marks a placeholder: a made-up call (made-up businesses, computer voices) that is only there so the
 * player can be built and reviewed. Samples never show on the live site (LIVE_HOSTS); on localhost and staging they
 * show with a "Sample audio" tag.
 *
 * To use the real recording: save it as public/audio/voice-demos/<page address>.mp3 (the same name replaces the
 * sample), write what happens in the call in `title` and `text`, and set the last argument to false (not a sample).
 */
export type VoiceCall = { src: string; sample?: boolean };
export type VoiceDemo = VoiceCall & { title: string; text: string };

/** The live site, where sample recordings are never shown. */
export const LIVE_HOSTS: readonly string[] = ["21xai.com", "www.21xai.com"];

/**
 * false = no voice demos anywhere. Off since Khalid's 11/17 5:24 pm message: the examples are just Voice, RCS and SMS,
 * each with its 9:16 video, so the Voice card carries the voice example. true brings the featured demo back.
 */
export const SHOW_VOICE_DEMOS = false;

const demo = (file: string, title: string, text: string, sample = true): VoiceDemo => ({
  src: `/audio/voice-demos/${file}`,
  title,
  text,
  sample,
});

export const VOICE_DEMOS: Record<string, VoiceDemo> = {
  sports: demo(
    "sports.mp3",
    "Season ticket renewal",
    "21X calls a member before renewal day, keeps their seats and sets up a payment plan on the call.",
  ),
  aviation: demo(
    "private-aviation.mp3",
    "Charter request",
    "A client calls for a jet to Aspen. 21X offers the aircraft, sends the quote and holds the trip.",
  ),
  mortgage: demo(
    "mortgage-and-real-estate.mp3",
    "Refinance check-in",
    "21X calls a homeowner when rates move and books a call with their loan officer.",
  ),
  universities: demo(
    "private-and-public-education.mp3",
    "Student-services request",
    "A student calls for a transcript. 21X sends the request link and books a financial aid advisor.",
  ),
  // The Insurance conversations section is hidden for now (industries-21x.ts, conversations.hidden), so this one
  // shows once that section comes back.
  insurance: demo(
    "insurance.mp3",
    "Claim after a storm",
    "A homeowner reports storm damage. 21X takes the claim details and books the inspection.",
  ),
};

export const getVoiceDemo = (industry: string): VoiceDemo | undefined =>
  SHOW_VOICE_DEMOS ? VOICE_DEMOS[industry] : undefined;
