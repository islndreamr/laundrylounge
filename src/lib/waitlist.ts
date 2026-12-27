export const WAITLIST_WEBHOOK_URL =
  "https://services.leadconnectorhq.com/hooks/h4yRRMT0uWkBPoYLhCu9/webhook-trigger/4bef1d3c-03ab-5b40-afac-2deb18c7df41";

export const DEFAULT_WAITLIST_SOURCE = "laundryloungemeridian.com waitlist";

/** Keep utm_source to simple URL-safe characters before sending it to the CRM. */
export function sanitizeUtmSource(value: string | null | undefined): string | null {
  if (!value) return null;
  const sanitized = value.trim().replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 80);
  return sanitized.length > 0 ? sanitized : null;
}

export function getWaitlistSource(
  search: string = typeof window !== "undefined" ? window.location.search : "",
): string {
  const query = search.startsWith("?") ? search.slice(1) : search;
  const utmSource = sanitizeUtmSource(new URLSearchParams(query).get("utm_source"));
  return utmSource ? `${DEFAULT_WAITLIST_SOURCE} (${utmSource})` : DEFAULT_WAITLIST_SOURCE;
}

export async function submitWaitlistEmail(email: string, search?: string): Promise<boolean> {
  const response = await fetch(WAITLIST_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.trim(),
      source: getWaitlistSource(search),
    }),
  });

  return response.ok;
}
