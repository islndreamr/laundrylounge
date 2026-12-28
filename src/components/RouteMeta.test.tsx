import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, Link } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import RouteMeta from "./RouteMeta";
import { GALLERY_DESCRIPTION, GALLERY_TITLE, HOME_DESCRIPTION, HOME_TITLE, PRIVACY_TITLE, TERMS_TITLE } from "@/lib/routeMeta";

function seedHead() {
  document.head.innerHTML = `
    <title>${HOME_TITLE}</title>
    <link rel="canonical" href="https://laundryloungemeridian.com/" />
    <meta property="og:url" content="https://laundryloungemeridian.com/" />
    <meta name="description" content="${HOME_DESCRIPTION}" />
    <meta property="og:title" content="${HOME_TITLE}" />
    <meta property="og:description" content="${HOME_DESCRIPTION}" />
    <meta name="twitter:title" content="${HOME_TITLE}" />
    <meta name="twitter:description" content="${HOME_DESCRIPTION}" />
  `;
}

function TestApp() {
  return (
    <>
      <RouteMeta />
      <nav>
        <Link to="/">Home</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/gallery">Gallery</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Home page</h1>} />
        <Route path="/privacy" element={<h1>Privacy page</h1>} />
        <Route path="/terms" element={<h1>Terms page</h1>} />
        <Route path="/gallery" element={<h1>Gallery page</h1>} />
      </Routes>
    </>
  );
}

describe("RouteMeta", () => {
  beforeEach(() => {
    seedHead();
  });

  it("updates title and canonical tags when navigating between routes", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <TestApp />
      </MemoryRouter>,
    );

    expect(document.title).toBe(HOME_TITLE);

    fireEvent.click(screen.getByRole("link", { name: "Privacy" }));
    expect(screen.getByRole("heading", { name: "Privacy page" })).toBeInTheDocument();
    expect(document.title).toBe(PRIVACY_TITLE);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://laundryloungemeridian.com/privacy",
    );
    expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://laundryloungemeridian.com/privacy",
    );
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute("content", PRIVACY_TITLE);
    expect(document.querySelector('meta[name="twitter:title"]')).toHaveAttribute("content", PRIVACY_TITLE);

    fireEvent.click(screen.getByRole("link", { name: "Terms" }));
    expect(document.title).toBe(TERMS_TITLE);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://laundryloungemeridian.com/terms",
    );
    expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://laundryloungemeridian.com/terms",
    );

    fireEvent.click(screen.getByRole("link", { name: "Gallery" }));
    expect(screen.getByRole("heading", { name: "Gallery page" })).toBeInTheDocument();
    expect(document.title).toBe(GALLERY_TITLE);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://laundryloungemeridian.com/gallery",
    );
    expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://laundryloungemeridian.com/gallery",
    );
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute("content", GALLERY_TITLE);
    expect(document.querySelector('meta[name="twitter:title"]')).toHaveAttribute("content", GALLERY_TITLE);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      GALLERY_DESCRIPTION,
    );

    fireEvent.click(screen.getByRole("link", { name: "Home" }));
    expect(document.title).toBe(HOME_TITLE);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://laundryloungemeridian.com/",
    );
    expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://laundryloungemeridian.com/",
    );
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute("content", HOME_TITLE);
    expect(document.querySelector('meta[name="twitter:title"]')).toHaveAttribute("content", HOME_TITLE);
  });
});
