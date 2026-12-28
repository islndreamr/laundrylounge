export const SITE_ORIGIN = "https://laundryloungemeridian.com";

export const HOME_TITLE = "The Laundry Lounge | Laundromat on Fairview Ave, Meridian, ID";
export const PRIVACY_TITLE = "Privacy Policy | The Laundry Lounge";
export const TERMS_TITLE = "Terms of Use | The Laundry Lounge";

export type RouteMetaValues = {
  title: string;
  canonical: string;
  ogUrl: string;
};

export const ROUTE_META: Record<"/" | "/privacy" | "/terms", RouteMetaValues> = {
  "/": {
    title: HOME_TITLE,
    canonical: `${SITE_ORIGIN}/`,
    ogUrl: `${SITE_ORIGIN}/`,
  },
  "/privacy": {
    title: PRIVACY_TITLE,
    canonical: `${SITE_ORIGIN}/privacy`,
    ogUrl: `${SITE_ORIGIN}/privacy`,
  },
  "/terms": {
    title: TERMS_TITLE,
    canonical: `${SITE_ORIGIN}/terms`,
    ogUrl: `${SITE_ORIGIN}/terms`,
  },
};

export function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function getRouteMeta(pathname: string): RouteMetaValues {
  const normalized = normalizePathname(pathname);
  if (normalized === "/privacy" || normalized === "/terms") {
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

  setMetaContent('meta[property="og:url"]', meta.ogUrl);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[name="twitter:title"]', meta.title);
}

export function applyStaticRouteMeta(html: string, pathname: "/privacy" | "/terms"): string {
  const meta = ROUTE_META[pathname];
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${meta.canonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${meta.ogUrl}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${meta.title}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${meta.title}" />`)
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
}
