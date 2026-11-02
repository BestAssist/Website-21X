/**
 * Resolves a Sanity-provided Rive URL against files that ship in `public/rive`.
 *
 * Unknown, empty, remote, or path-traversal values fall back to the caller-supplied
 * default so a mistyped Studio path (e.g. `/rive/home/new/foo.riv`) cannot 404
 * the animation. Keep `PUBLIC_RIVE_SRC` in sync when adding files under `public/rive`.
 */

const PUBLIC_RIVE_SRC: ReadonlySet<string> = new Set([
  "/rive/cta.riv",
  "/rive/home/6.riv",
  "/rive/home/7.riv",
  "/rive/home/hero.riv",
  "/rive/home/new/1.riv",
  "/rive/home/new/2.riv",
  "/rive/home/new/3.riv",
  "/rive/home/new/4.riv",
  "/rive/home/new/5.riv",
  "/rive/home/new/6.riv",
  "/rive/home/new/8.riv",
  "/rive/home/new/9.riv",
  "/rive/home/new/10.riv",
  "/rive/home/sturcture-system/1.riv",
  "/rive/home/sturcture-system/2.riv",
  "/rive/home/sturcture-system/3.riv",
  "/rive/home/sturcture-system/4.riv",
  "/rive/how-it-works/2.riv",
  "/rive/how-it-works/6.riv",
]);

function toKnownPublicRiveSrc(
  value: string | null | undefined,
): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    return null;
  }

  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const path = withLeadingSlash.split(/[?#]/, 1)[0];

  if (
    !path.startsWith("/rive/") ||
    path.includes("..") ||
    !path.endsWith(".riv")
  ) {
    return null;
  }

  return PUBLIC_RIVE_SRC.has(path) ? path : null;
}

export function resolveRiveSrc(
  candidate: string | null | undefined,
  fallback: string,
): string {
  return toKnownPublicRiveSrc(candidate) ?? toKnownPublicRiveSrc(fallback) ?? fallback;
}
