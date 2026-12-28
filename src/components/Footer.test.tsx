import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Footer from "./Footer";

describe("Footer", () => {
  it("links Privacy, Terms, Instagram, and Facebook", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    expect(screen.getByRole("link", { name: "Gallery" })).toHaveAttribute("href", "/gallery");

    const instagram = screen.getByRole("link", { name: "The Laundry Lounge on Instagram" });
    expect(instagram).toHaveAttribute("href", "https://www.instagram.com/laundryloungemeridian/");
    expect(instagram).toHaveAttribute("target", "_blank");
    expect(instagram).toHaveAttribute("rel", "noopener noreferrer");

    const facebook = screen.getByRole("link", { name: "The Laundry Lounge on Facebook" });
    expect(facebook).toHaveAttribute(
      "href",
      "https://www.facebook.com/profile.php?id=61593857374204",
    );
    expect(facebook).toHaveAttribute("target", "_blank");
    expect(facebook).toHaveAttribute("rel", "noopener noreferrer");
  });
});
