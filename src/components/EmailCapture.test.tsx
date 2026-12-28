import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import EmailCapture from "./EmailCapture";
import { WAITLIST_WEBHOOK_URL } from "@/lib/waitlist";

function renderForm() {
  return render(
    <MemoryRouter>
      <EmailCapture />
    </MemoryRouter>,
  );
}

describe("EmailCapture", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows success only after a successful webhook response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    renderForm();

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "guest@example.com" },
    });
    fireEvent.submit(screen.getByRole("button", { name: "Get Early Access" }).closest("form")!);

    await waitFor(() => {
      expect(screen.getByText("You're on the list! We'll be in touch soon.")).toBeInTheDocument();
    });
    expect(fetch).toHaveBeenCalledWith(
      WAITLIST_WEBHOOK_URL,
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
      }),
    );
  });

  it("keeps the email and shows an error when the request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    renderForm();

    const input = screen.getByLabelText("Email address");
    fireEvent.change(input, { target: { value: "guest@example.com" } });
    fireEvent.submit(screen.getByRole("button", { name: "Get Early Access" }).closest("form")!);

    await waitFor(() => {
      expect(screen.getByText("Sorry, that didn't go through. Please try again.")).toBeInTheDocument();
    });
    expect(input).toHaveValue("guest@example.com");
    expect(screen.queryByText("You're on the list! We'll be in touch soon.")).not.toBeInTheDocument();
  });

  it("disables the button while the request is in flight", async () => {
    let resolveFetch: (value: { ok: boolean }) => void = () => {};
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation(
        () =>
          new Promise((resolve) => {
            resolveFetch = resolve;
          }),
      ),
    );
    renderForm();

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "guest@example.com" },
    });
    fireEvent.submit(screen.getByRole("button", { name: "Get Early Access" }).closest("form")!);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Sending..." })).toBeDisabled();
    });

    resolveFetch({ ok: true });
    await waitFor(() => {
      expect(screen.getByText("You're on the list! We'll be in touch soon.")).toBeInTheDocument();
    });
  });

  it("links the privacy disclosure to /privacy", () => {
    renderForm();
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy");
    expect(
      screen.getByText(/We'll only use your email for Laundry Lounge updates/),
    ).toBeInTheDocument();
  });

  it("exposes a visible email label tied to the waitlist input", () => {
    renderForm();
    const input = screen.getByLabelText("Email address");
    expect(input).toHaveAttribute("id", "waitlist-email");
    expect(input).toHaveAttribute("type", "email");
  });
});
