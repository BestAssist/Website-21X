/**
 * Recorded AI voice calls on the industry pages: "Listen to the call" on the Voice conversation cards.
 * Keyed by the industry (data/industries-21x.ts slug), then by the card title (if a card title changes, change it here too).
 *
 * sample: true marks a placeholder: a made-up call (made-up businesses, computer voices) that is only there so the
 * player can be built and reviewed. Samples never show on the live site (LIVE_HOSTS); on localhost and staging they
 * show with a "Sample audio" tag.
 *
 * To use a real recording: put the file in public/audio/calls/ (mp3 or m4a; the same name replaces the sample), point
 * `src` at it and remove `sample: true`. A card without an entry here shows no player.
 */
export type VoiceCall = { src: string; sample?: boolean };

/** The live site, where sample recordings are never shown. */
export const LIVE_HOSTS: readonly string[] = ["21xai.com", "www.21xai.com"];

/** false = no call players anywhere (the cards look as before). */
export const SHOW_VOICE_CALLS = true;

const call = (file: string, sample = true): VoiceCall => ({ src: `/audio/calls/${file}`, sample });

export const VOICE_CALLS: Record<string, Record<string, VoiceCall>> = {
  sports: {
    "Season ticket renewal": call("sports-season-ticket-renewal.mp3"),
  },
  aviation: {
    "Charter request": call("aviation-charter-request.mp3"),
    "Passenger change": call("aviation-passenger-change.mp3"),
  },
  mortgage: {
    "Refinance check-in": call("mortgage-refinance-check-in.mp3"),
  },
  universities: {
    "Student-services request": call("education-student-services-request.mp3"),
  },
  // The Insurance conversation cards are hidden for now (industries-21x.ts, conversations.hidden).
  insurance: {
    "Rental coverage question": call("insurance-rental-coverage-question.mp3"),
    "Claim after a storm": call("insurance-claim-after-a-storm.mp3"),
  },
};

export const getVoiceCall = (industry: string, title: string): VoiceCall | undefined =>
  SHOW_VOICE_CALLS ? VOICE_CALLS[industry]?.[title] : undefined;
