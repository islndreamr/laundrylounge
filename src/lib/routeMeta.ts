export const SITE_ORIGIN = "https://laundryloungemeridian.com";

export const HOME_TITLE = "The Laundry Lounge | Laundromat on Fairview Ave, Meridian, ID";
export const PRIVACY_TITLE = "Privacy Policy | The Laundry Lounge";
export const TERMS_TITLE = "Terms of Use | The Laundry Lounge";
export const GALLERY_TITLE = "Construction Gallery | The Laundry Lounge";

export const HOME_DESCRIPTION =
  "The Laundry Lounge is being built at 2263 E Fairview Ave, Meridian, ID 83642. Speed Queen machines, free Wi-Fi, a coffee bar, and lounge seating. Join the waitlist for opening updates.";
export const GALLERY_DESCRIPTION =
  "Real construction progress photos from The Laundry Lounge build at 2263 E Fairview Ave, Meridian, ID 83642.";

export type RouteMetaValues = {
  title: string;
  description: string;
  canonical: string;
  ogUrl: string;
};

export const ROUTE_META: Record<"/" | "/privacy" | "/terms" | "/gallery", RouteMetaValues> = {
  "/": {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonical: `${SITE_ORIGIN}/`,
    ogUrl: `${SITE_ORIGIN}/`,
  },
  "/privacy": {
    title: PRIVACY_TITLE,
    description: HOME_DESCRIPTION,
    canonical: `${SITE_ORIGIN}/privacy`,
    ogUrl: `${SITE_ORIGIN}/privacy`,
  },
  "/terms": {
    title: TERMS_TITLE,
    description: HOME_DESCRIPTION,
    canonical: `${SITE_ORIGIN}/terms`,
    ogUrl: `${SITE_ORIGIN}/terms`,
  },
  "/gallery": {
    title: GALLERY_TITLE,
    description: GALLERY_DESCRIPTION,
    canonical: `${SITE_ORIGIN}/gallery`,
    ogUrl: `${SITE_ORIGIN}/gallery`,
  },
};

export function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function getRouteMeta(pathname: string): RouteMetaValues {
  const normalized = normalizePathname(pathname);
  if (normalized === "/privacy" || normalized === "/terms" || normalized === "/gallery") {
    return ROUTE_META[normalized];
  }
  return ROUTE_META["/"];
}

function setMetaContent(selector: string, value: string) {
  const element = document.querySelector(selector);
  if (element) {
    element.setAttribute("content", value);
  }
}

export function applyRouteMeta(pathname: string) {
  const meta = getRouteMeta(pathname);
  document.title = meta.title;

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute("href", meta.canonical);
  }

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:url"]', meta.ogUrl);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);
}

export function applyStaticRouteMeta(
  html: string,
  pathname: "/privacy" | "/terms" | "/gallery",
): string {
  const meta = ROUTE_META[pathname];
  let nextHtml = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${meta.canonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${meta.ogUrl}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${meta.title}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${meta.title}" />`)
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");

  if (pathname === "/gallery") {
    nextHtml = nextHtml
      .replace(
        /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${meta.description}" />`,
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${meta.description}" />`,
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${meta.description}" />`,
      );
  }

  return nextHtml;
}
