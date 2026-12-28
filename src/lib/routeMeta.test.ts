import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, beforeEach } from "vitest";
import {
  GALLERY_DESCRIPTION,
  GALLERY_TITLE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  PRIVACY_TITLE,
  TERMS_TITLE,
  applyRouteMeta,
  applyStaticRouteMeta,
  getRouteMeta,
} from "./routeMeta";

const repoRoot = path.resolve(__dirname, "../..");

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

describe("route metadata", () => {
  beforeEach(() => {
    seedHead();
  });

  it("returns the homepage, privacy, terms, and gallery canonical values", () => {
    expect(getRouteMeta("/")).toEqual({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      canonical: "https://laundryloungemeridian.com/",
      ogUrl: "https://laundryloungemeridian.com/",
    });
    expect(getRouteMeta("/privacy")).toEqual({
      title: PRIVACY_TITLE,
      description: HOME_DESCRIPTION,
      canonical: "https://laundryloungemeridian.com/privacy",
      ogUrl: "https://laundryloungemeridian.com/privacy",
    });
    expect(getRouteMeta("/terms/")).toEqual({
      title: TERMS_TITLE,
      description: HOME_DESCRIPTION,
      canonical: "https://laundryloungemeridian.com/terms",
      ogUrl: "https://laundryloungemeridian.com/terms",
    });
    expect(getRouteMeta("/gallery")).toEqual({
      title: GALLERY_TITLE,
      description: GALLERY_DESCRIPTION,
      canonical: "https://laundryloungemeridian.com/gallery",
      ogUrl: "https://laundryloungemeridian.com/gallery",
    });
  });

  it("updates document title, canonical, og:url, og:title, and twitter:title", () => {
    applyRouteMeta("/privacy");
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

    applyRouteMeta("/gallery");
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
    expect(document.querySelector('meta[property="og:description"]')).toHaveAttribute(
      "content",
      GALLERY_DESCRIPTION,
    );
    expect(document.querySelector('meta[name="twitter:description"]')).toHaveAttribute(
      "content",
      GALLERY_DESCRIPTION,
    );

    applyRouteMeta("/");
    expect(document.title).toBe(HOME_TITLE);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://laundryloungemeridian.com/",
    );
    expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://laundryloungemeridian.com/",
    );
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      HOME_DESCRIPTION,
    );
  });

  it("rewrites static HTML for crawlers and removes homepage JSON-LD", () => {
    const homepageHtml = readFileSync(path.join(repoRoot, "index.html"), "utf8");
    const privacyHtml = applyStaticRouteMeta(homepageHtml, "/privacy");
    const termsHtml = applyStaticRouteMeta(homepageHtml, "/terms");

    expect(privacyHtml).toContain(`<title>${PRIVACY_TITLE}</title>`);
    expect(privacyHtml).toContain('href="https://laundryloungemeridian.com/privacy"');
    expect(privacyHtml).toContain('content="https://laundryloungemeridian.com/privacy"');
    expect(privacyHtml).toContain(`content="${PRIVACY_TITLE}"`);
    expect(privacyHtml).not.toContain("application/ld+json");
    expect(privacyHtml).not.toContain("LocalBusiness");

    expect(termsHtml).toContain(`<title>${TERMS_TITLE}</title>`);
    expect(termsHtml).toContain('href="https://laundryloungemeridian.com/terms"');
    expect(termsHtml).toContain('content="https://laundryloungemeridian.com/terms"');
    expect(termsHtml).not.toContain("application/ld+json");

    const galleryHtml = applyStaticRouteMeta(homepageHtml, "/gallery");
    expect(galleryHtml).toContain(`<title>${GALLERY_TITLE}</title>`);
    expect(galleryHtml).toContain('href="https://laundryloungemeridian.com/gallery"');
    expect(galleryHtml).toContain('content="https://laundryloungemeridian.com/gallery"');
    expect(galleryHtml).toContain(`content="${GALLERY_TITLE}"`);
    expect(galleryHtml).toContain(`content="${GALLERY_DESCRIPTION}"`);
    expect(galleryHtml).not.toContain("application/ld+json");
    expect(galleryHtml).not.toContain("LocalBusiness");
  });
});

describe("homepage SEO sources", () => {
  it("includes the required title, description, Open Graph, Twitter, and JSON-LD tags", () => {
    const html = readFileSync(path.join(repoRoot, "index.html"), "utf8");
    expect(html).toContain(`<title>${HOME_TITLE}</title>`);
    expect(html).toContain(
      'content="The Laundry Lounge is being built at 2263 E Fairview Ave, Meridian, ID 83642. Speed Queen machines, free Wi-Fi, a coffee bar, and lounge seating. Join the waitlist for opening updates."',
    );
    expect(html).toContain('<link rel="canonical" href="https://laundryloungemeridian.com/" />');
    expect(html).toContain('<meta property="og:type" content="website" />');
    expect(html).toContain('<meta property="og:site_name" content="The Laundry Lounge" />');
    expect(html).toContain('<meta property="og:image" content="https://laundryloungemeridian.com/og-image.jpg" />');
    expect(html).toContain('<meta property="og:image:width" content="1200" />');
    expect(html).toContain('<meta property="og:image:height" content="630" />');
    expect(html).toContain('<meta property="og:image:alt" content="The Laundry Lounge logo" />');
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />');
    expect(html).toContain('<meta name="twitter:image" content="https://laundryloungemeridian.com/og-image.jpg" />');
    expect(html).toContain('<meta name="twitter:image:alt" content="The Laundry Lounge logo" />');

    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(jsonLdMatch).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdMatch![1]);
    expect(jsonLd).toEqual({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "The Laundry Lounge",
      url: "https://laundryloungemeridian.com/",
      image: "https://laundryloungemeridian.com/og-image.jpg",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2263 E Fairview Ave",
        addressLocality: "Meridian",
        addressRegion: "ID",
        postalCode: "83642",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.instagram.com/laundryloungemeridian/",
        "https://www.facebook.com/profile.php?id=61593857374204",
      ],
    });
    expect(JSON.stringify(jsonLd)).not.toMatch(/telephone|openingHours|openingDate/i);
  });

  it("publishes sitemap.xml and robots.txt with the sitemap URL", () => {
    const sitemap = readFileSync(path.join(repoRoot, "public/sitemap.xml"), "utf8");
    const robots = readFileSync(path.join(repoRoot, "public/robots.txt"), "utf8");
    expect(sitemap).toContain("<loc>https://laundryloungemeridian.com/</loc>");
    expect(sitemap).toContain("<loc>https://laundryloungemeridian.com/privacy</loc>");
    expect(sitemap).toContain("<loc>https://laundryloungemeridian.com/terms</loc>");
    expect(sitemap).toContain("<loc>https://laundryloungemeridian.com/gallery</loc>");
    expect(robots).toContain("User-agent: Googlebot");
    expect(robots).toContain("User-agent: facebookexternalhit");
    expect(robots).toContain("Sitemap: https://laundryloungemeridian.com/sitemap.xml");
  });
});
