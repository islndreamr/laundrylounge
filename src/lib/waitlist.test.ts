import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_WAITLIST_SOURCE,
  WAITLIST_WEBHOOK_URL,
  getWaitlistSource,
  sanitizeUtmSource,
  submitWaitlistEmail,
} from "./waitlist";

describe("sanitizeUtmSource", () => {
  it("keeps simple characters and strips the rest", () => {
    expect(sanitizeUtmSource(" facebook ads! ")).toBe("facebookads");
    expect(sanitizeUtmSource("ig_story-1.2")).toBe("ig_story-1.2");
    expect(sanitizeUtmSource("???")).toBeNull();
    expect(sanitizeUtmSource(null)).toBeNull();
  });
});

describe("getWaitlistSource", () => {
  it("uses the default source when utm_source is absent", () => {
    expect(getWaitlistSource("")).toBe(DEFAULT_WAITLIST_SOURCE);
    expect(getWaitlistSource("?foo=bar")).toBe(DEFAULT_WAITLIST_SOURCE);
  });

  it("appends a sanitized utm_source when present", () => {
    expect(getWaitlistSource("?utm_source=instagram")).toBe(
      "laundryloungemeridian.com waitlist (instagram)",
    );
    expect(getWaitlistSource("utm_source=face book")).toBe(
      "laundryloungemeridian.com waitlist (facebook)",
    );
  });
});

describe("submitWaitlistEmail", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("POSTs trimmed email and source as JSON", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitWaitlistEmail("  hello@example.com  ", "?utm_source=google")).resolves.toBe(true);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(WAITLIST_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "hello@example.com",
        source: "laundryloungemeridian.com waitlist (google)",
      }),
    });
  });

  it("returns false when the webhook responds non-OK", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(submitWaitlistEmail("hello@example.com")).resolves.toBe(false);
  });
});
