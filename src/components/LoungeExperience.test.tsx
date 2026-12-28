import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LoungeExperience from "./LoungeExperience";

describe("LoungeExperience", () => {
  it("describes the Wi-Fi lounge photo accurately", () => {
    render(<LoungeExperience />);

    expect(
      screen.getByAltText("Smiling woman in a sweater working on a laptop with coffee in the lounge"),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Your Office Away From Home" })).toBeInTheDocument();
  });
});
