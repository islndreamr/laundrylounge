import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Privacy from "./Privacy";

describe("Privacy", () => {
  it("renders the email-only policy and confirmed contact email", () => {
    render(
      <MemoryRouter>
        <Privacy />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByText("Effective date: December 27, 2026")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Cookies and tracking" })).toBeInTheDocument();
    expect(
      screen.getByText(/does not set advertising or analytics tracking cookies on load/),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Changes to this policy" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to home/ })).toHaveAttribute("href", "/");
    expect(screen.getByText(/The waitlist collects email only, and we never text you from it/)).toBeInTheDocument();
    expect(screen.getByText(/We do not use your email for SMS or text messages/)).toBeInTheDocument();
    expect(screen.getByText(/2263 E Fairview Ave/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "megan@mywealthmedia.com" })).toHaveAttribute(
      "href",
      "mailto:megan@mywealthmedia.com",
    );
    expect(screen.queryByText(/CONTACT EMAIL/)).not.toBeInTheDocument();
    expect(screen.queryByText(/CONFIRM BEFORE PUBLISH/)).not.toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/—/);
  });
});
