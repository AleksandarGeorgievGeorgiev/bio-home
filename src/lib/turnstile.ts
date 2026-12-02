/** Cloudflare Turnstile – защита на формата за запитване срещу ботове. */

/** Публичен ключ на widget-а за biohomebg.com (не е тайна). */
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGcxKoSQ8E94dGat";

/** Действие, с което се маркира widget-ът; сървърът изисква същото. */
export const TURNSTILE_ACTION = "quote";

/** Официални тестови ключове на Cloudflare (винаги минават) – само за локална разработка. */
export const TURNSTILE_TEST_SITE_KEY = "1x00000000000000000000AA";
export const TURNSTILE_TEST_SECRET = "1x0000000000000000000000000000000AA";

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TOKEN_LENGTH = 2048;

interface SiteverifyResponse {
  success: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
}

export interface VerifyOptions {
  token: unknown;
  secret: string | undefined;
  /** Разрешени домейни, разделени със запетая (TURNSTILE_HOSTNAMES). */
  hostnames: string | undefined;
  ip: string | null;
  dev: boolean;
}

/**
 * Проверява токена при Cloudflare. При липсваща настройка или грешка в
 * производствена среда отказва (fail closed).
 */
export async function verifyTurnstile({ token, secret, hostnames, ip, dev }: VerifyOptions): Promise<boolean> {
  const key = secret || (dev ? TURNSTILE_TEST_SECRET : "");
  if (!key) {
    console.error("TURNSTILE_SECRET не е зададен – запитването е отказано.");
    return false;
  }
  if (typeof token !== "string" || !token || token.length > MAX_TOKEN_LENGTH) return false;

  const allowed = (hostnames ?? "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  // Тестовите ключове връщат hostname „example.com“, затова в разработка не се проверява.
  if (!dev && allowed.length === 0) {
    console.error("TURNSTILE_HOSTNAMES не е зададен – запитването е отказано.");
    return false;
  }

  const body = new URLSearchParams({ secret: key, response: token });
  if (ip) body.set("remoteip", ip);

  let data: SiteverifyResponse;
  try {
    const res = await fetch(SITEVERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`siteverify HTTP ${res.status}`);
    data = (await res.json()) as SiteverifyResponse;
  } catch (err) {
    console.error("Turnstile siteverify неуспешен", err);
    return false;
  }

  if (!data.success) {
    console.warn("Turnstile отказ", data["error-codes"]);
    return false;
  }
  if (dev) return true;
  if (data.action !== TURNSTILE_ACTION) {
    console.warn("Turnstile: неочаквано действие", data.action);
    return false;
  }
  if (!data.hostname || !allowed.includes(data.hostname.toLowerCase())) {
    console.warn("Turnstile: неразрешен домейн", data.hostname);
    return false;
  }
  return true;
}
