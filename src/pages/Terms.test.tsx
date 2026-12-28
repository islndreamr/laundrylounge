import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Terms from "./Terms";

describe("Terms", () => {
  it("renders the pre-launch terms and confirmed contact details", () => {
    render(
      <MemoryRouter>
        <Terms />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Terms of Use" })).toBeInTheDocument();
    expect(screen.getByText("Effective date: December 27, 2026")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to home/ })).toHaveAttribute("href", "/");
    expect(
      screen.getByText(/laundryloungemeridian.com shares information about The Laundry Lounge/),
    ).toBeInTheDocument();
    expect(screen.getByText(/Joining the waitlist is optional and email-only/)).toBeInTheDocument();
    expect(screen.getByText(/governed by Idaho law/)).toBeInTheDocument();
    expect(screen.getByText(/2263 E Fairview Ave/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "megan@mywealthmedia.com" })).toHaveAttribute(
      "href",
      "mailto:megan@mywealthmedia.com",
    );
    expect(screen.getByText("© 2026 The Laundry Lounge | Meridian, Idaho")).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/—/);
  });
});
