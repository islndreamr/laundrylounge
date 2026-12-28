import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FollowTheBuildSection from "./FollowTheBuildSection";

describe("FollowTheBuildSection", () => {
  it("shows the live build update, milestones, and Instagram link", () => {
    render(<FollowTheBuildSection />);

    expect(screen.getByRole("heading", { name: "Follow the Build" })).toBeInTheDocument();
    expect(screen.getByText("Building now on Fairview Ave, Meridian")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The walls are framed." })).toBeInTheDocument();
    expect(screen.getByText("Underground plumbing")).toBeInTheDocument();
    expect(screen.getAllByText("Epoxy floors").length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: "Earlier on the build" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Coming Next" })).toBeInTheDocument();

    const instagram = screen.getByRole("link", {
      name: "Follow live updates on @laundryloungemeridian",
    });
    expect(instagram).toHaveAttribute("href", "https://www.instagram.com/laundryloungemeridian/");
    expect(instagram).toHaveAttribute("target", "_blank");
    expect(instagram).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getByRole("link", { name: "See all build photos" })).toHaveAttribute(
      "href",
      "/gallery",
    );
  });
});
