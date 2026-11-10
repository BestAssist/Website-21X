import { headers } from "next/headers";

const DEFAULT_SITE_URL = "https://www.structurely.com";

const ALLOWED_HOSTS = [
  "www.structurely.com",
  "www.21xai.com",
  "21xai.com",
  "staging.structurely.com",
] as const;

type AllowedHost = (typeof ALLOWED_HOSTS)[number];

export type SiteUrl = `https://${AllowedHost}`;

const ALLOWED_HOSTS_SET: ReadonlySet<string> = new Set(ALLOWED_HOSTS);

const DISALLOWED_HOST_CHARACTERS = /[@/\\\s]/;

function isAllowedHost(value: string): value is AllowedHost {
  return ALLOWED_HOSTS_SET.has(value);
}

function normalizeHostHeader(value: string | null): AllowedHost | null {
  if (value === null) {
    return null;
  }

  const candidate = value.split(",")[0]?.trim().toLowerCase() ?? "";
  if (candidate.length === 0) {
    return null;
  }

  if (
    DISALLOWED_HOST_CHARACTERS.test(candidate) ||
    candidate.includes("http:") ||
    candidate.includes("https:")
  ) {
    return null;
  }

  const portSeparator = candidate.indexOf(":");
  const host =
    portSeparator === -1 ? candidate : candidate.slice(0, portSeparator);
  if (portSeparator !== -1 && candidate.slice(portSeparator + 1) !== "443") {
    return null;
  }

  if (host.length === 0 || host.endsWith(".")) {
    return null;
  }

  return isAllowedHost(host) ? host : null;
}

/** Allowlisted HTTPS origin from request host headers. Never returns http or a non-allowlisted host. */
export function resolveSiteUrl(
  forwardedHost: string | null,
  host: string | null,
): SiteUrl {
  const allowedHost =
    normalizeHostHeader(forwardedHost) ?? normalizeHostHeader(host);
  if (allowedHost === null) {
    return DEFAULT_SITE_URL;
  }

  return `https://${allowedHost}`;
}

export async function getRequestSiteUrl(): Promise<SiteUrl> {
  const headerList = await headers();
  return resolveSiteUrl(
    headerList.get("x-forwarded-host"),
    headerList.get("host"),
  );
}
