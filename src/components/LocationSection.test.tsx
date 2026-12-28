import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LocationSection from "./LocationSection";

describe("LocationSection", () => {
  it("shows the Fairview Ave map, address, and directions actions", () => {
    const { container } = render(<LocationSection />);

    expect(container.querySelector("#location")).toBeInTheDocument();
    expect(screen.getByText("FIND US IN MERIDIAN")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Right on Fairview Ave." })).toBeInTheDocument();
    expect(screen.getByText("2263 E Fairview Ave, Meridian, ID 83642")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Building now. Opening day is still ahead. Join the waitlist and we'll let you know when the doors open.",
      ),
    ).toBeInTheDocument();

    const map = screen.getByTitle(
      "Map showing The Laundry Lounge at 2263 E Fairview Ave, Meridian, ID 83642",
    );
    expect(map.tagName).toBe("IFRAME");
    expect(map).toHaveAttribute(
      "src",
      "https://maps.google.com/maps?q=2263+E+Fairview+Ave,+Meridian,+ID+83642&t=&z=15&ie=UTF8&iwloc=&output=embed",
    );
    expect(map).toHaveAttribute("loading", "lazy");
    expect(map).toHaveAttribute("referrerpolicy", "no-referrer-when-downgrade");

    const directions = screen.getByRole("link", { name: "Get Directions" });
    expect(directions).toHaveAttribute(
      "href",
      "https://www.google.com/maps/search/?api=1&query=2263+E+Fairview+Ave,+Meridian,+ID+83642",
    );
    expect(directions).toHaveAttribute("target", "_blank");
    expect(directions).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getByRole("link", { name: "Join the Waitlist" })).toHaveAttribute("href", "#contact");
    expect(document.body.textContent).not.toMatch(/—/);
    expect(document.body.textContent).not.toMatch(/telephone|opening hours|opening date/i);
  });
});
