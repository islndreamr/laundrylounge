import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Gallery from "./Gallery";
import { galleryPhotos } from "@/lib/galleryPhotos";

function renderGallery() {
  return render(
    <MemoryRouter>
      <Gallery />
    </MemoryRouter>,
  );
}

describe("Gallery", () => {
  it("renders the construction gallery heading, photos, and waitlist CTA", () => {
    renderGallery();

    expect(screen.getByRole("heading", { level: 1, name: "Construction Gallery" })).toBeInTheDocument();
    expect(
      screen.getByText(
        "Real progress photos from our build at 2263 E Fairview Ave in Meridian, from the empty dirt floor to framing and plumbing rough-in.",
      ),
    ).toBeInTheDocument();

    expect(galleryPhotos).toHaveLength(7);
    expect(galleryPhotos.map((photo) => photo.file)).toEqual([
      "01-site-prep.jpg",
      "02-trenching.jpg",
      "03-underground-plumbing.jpg",
      "04-slab-pour.jpg",
      "06-concrete-slab.jpg",
      "07-wall-framing.jpg",
      "08-framing-rough-in.jpg",
    ]);
    expect(galleryPhotos.map((photo) => photo.file)).not.toContain("05-open-floor.jpg");

    for (const photo of galleryPhotos) {
      expect(screen.getByRole("heading", { name: photo.title })).toBeInTheDocument();
      expect(screen.getByText(photo.stage)).toBeInTheDocument();
      expect(screen.getByText(photo.caption)).toBeInTheDocument();
      expect(screen.getByAltText(photo.alt)).toBeInTheDocument();
    }

    expect(screen.getByRole("heading", { name: "Want to know when the doors open?" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Join the Waitlist" })[0]).toHaveAttribute(
      "href",
      "/#contact",
    );
    const instagram = screen.getByRole("link", { name: "Follow @laundryloungemeridian" });
    expect(instagram).toHaveAttribute("href", "https://www.instagram.com/laundryloungemeridian/");
    expect(instagram).toHaveAttribute("target", "_blank");
    expect(instagram).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getAllByRole("link", { name: "Gallery" }).every((link) => link.getAttribute("href") === "/gallery")).toBe(true);
    expect(document.body.textContent).not.toMatch(/—/);
  });

  it("opens an accessible lightbox with previous, next, close, and Escape", () => {
    renderGallery();

    fireEvent.click(screen.getByRole("button", { name: "View larger photo: The empty space, ready to dig" }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent("The empty space, ready to dig");
    expect(screen.getByRole("button", { name: "Previous" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Close" }).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("dialog")).toHaveTextContent("Digging out the floor");

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByRole("dialog")).toHaveTextContent("The empty space, ready to dig");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "View larger photo: The empty space, ready to dig" }));
    fireEvent.click(screen.getAllByRole("button", { name: "Close" }).at(-1)!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
