/**
 * What search engines and link previews see for each page.
 *
 * One source for two readers:
 *   • the build (see seo-plugin.ts at the project root) writes a real
 *     HTML file for every page below, with its own title, description
 *     and preview image baked in, plus sitemap.xml and robots.txt — so a
 *     search engine gets a proper page at every address instead of
 *     GitHub's "404 not found";
 *   • the running site (see components/Layout) updates the tab title as
 *     you move between pages.
 *
 * Every work in data/works.ts gets an entry automatically. To change how
 * a page is described in search results, edit its line in PAGES.
 */
import { TEAM } from "./team";
import { Work, WORKS, isVisual, typeLabel } from "./works";

/** The live address. Change this if the domain ever changes. */
export const SITE_URL = "https://thresholdlitmag.org";

export const SITE_NAME = "Threshold Literary & Arts Magazine";

/**
 * The school, spelled every way people search for it. Used in page
 * descriptions and in the publisher details Google reads (seo-plugin.ts).
 */
export const SCHOOL = {
  name: "Thomas Jefferson High School for Science and Technology",
  alternateNames: ["TJHSST", "TJ", "Thomas Jefferson High School"],
  url: "https://tjhsst.fcps.edu",
  address: {
    street: "6560 Braddock Road",
    city: "Alexandria",
    region: "VA",
    postalCode: "22312",
    country: "US",
  },
} as const;

/** Shown in a link preview when a page has no picture of its own. */
const DEFAULT_IMAGE = "/apple-touch-icon.png";

export interface PageMeta {
  /** Path on the site, e.g. "/gallery" or "/gallery/w4". */
  path: string;
  /** Browser tab and search result headline. */
  title: string;
  /** The line or two under the headline in search results. */
  description: string;
  /** Preview image, as a site path ("/art/x.jpg") or full URL. */
  image: string;
  /**
   * Facts for search engines, in schema.org terms — who made a piece,
   * who holds which role. Written into the page as JSON-LD.
   */
  structuredData?: Record<string, unknown>;
}

/**
 * A page's address as GitHub Pages serves it. Each page is a folder with
 * an index.html, served at the address with a trailing slash, so that's
 * the address search engines are given.
 */
export function canonicalUrl(path: string): string {
  return SITE_URL + (path === "/" ? "/" : `${path}/`);
}

/** Threshold itself, as the publisher a page belongs to. */
const PUBLISHER = {
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL + "/",
};

/** "A, B, and C". */
function listNames(names: string[]): string {
  return names.length < 3
    ? names.join(" and ")
    : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

/*
  Search results cut a description off at roughly 155 characters, so
  each one says the useful part first.
*/
const PAGES: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Threshold Literary and Arts Magazine",
    description:
      "Threshold is the literary and arts magazine of Thomas Jefferson High School for Science and Technology (TJHSST) — student poetry, prose, art, and music since 1986.",
  },
  "/gallery": {
    title: "Gallery | Threshold",
    description:
      "Poetry, prose, visual art, and music by TJHSST students — read the work published in Threshold, Thomas Jefferson High School's literary magazine.",
  },
  "/shadwell": {
    title: "Shadwell Competition | Threshold",
    description:
      "Shadwell is Threshold's annual writing and arts competition for TJHSST students, judged by outside judges. See the theme, how to enter, and past winners.",
  },
  "/submit": {
    title: "Submit Your Work | Threshold",
    description:
      "TJHSST students: send Threshold your poetry, prose, art, or music. What we publish, how to submit, and this year's deadline.",
  },
  "/events": {
    title: "Events | Threshold",
    description:
      "Upcoming Threshold events, meetings, and workshops at TJHSST, plus the latest from our Instagram and Facebook.",
  },
  "/masthead": {
    title: "Masthead | Threshold",
    // Every director by name, so a search for one of them finds the page.
    // Built from data/team.ts — it updates when the team does.
    description: `Threshold's directors at TJHSST: ${listNames(
      TEAM.map((member) => member.name),
    )}.`,
  },
  "/e-design": {
    title: "E-Design Tutorials | Threshold",
    description:
      "Video tutorials for laying out Threshold spreads in E-Design.",
  },
  "/contact": {
    title: "Contact | Threshold",
    description:
      "Contact Threshold, TJHSST's literary and arts magazine: email thresholdlitmag@gmail.com, message us here, or find us on Instagram @threshlitmag.",
  },
};

/** Excerpt text without formatting tags or the " / " line markers. */
function plainExcerpt(excerpt: string): string {
  return excerpt
    .replace(/\[\/?(?:i|b|em|strong|h|br|left|center|right)\]/g, "")
    .split(" / ")
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Cuts at a word boundary near `max` characters. */
function clip(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]+$/, "") + "…";
}

function workMeta(id: string): PageMeta | undefined {
  const work = WORKS.find((w) => w.id === id);
  if (!work) return undefined;

  const kind = typeLabel(work).toLowerCase();
  const excerpt = work.excerpt ? plainExcerpt(work.excerpt) : "";
  // Short, so the piece's own words get most of the ~155 characters a
  // search result shows.
  const intro = `${work.title}, ${kind} by ${work.author} in Threshold.`;

  const path = `/gallery/${work.id}`;
  const image = isVisual(work) && work.imageUrl ? work.imageUrl : undefined;

  return {
    path,
    title: `${work.title} by ${work.author} | Threshold`,
    description: clip(excerpt ? `${intro} ${excerpt}` : intro),
    image: image ?? DEFAULT_IMAGE,
    structuredData: {
      "@context": "https://schema.org",
      "@type": schemaType(work),
      name: work.title,
      url: canonicalUrl(path),
      genre: typeLabel(work),
      // The author as a person, which is what lets a search for their
      // name connect to this page.
      author: { "@type": "Person", name: work.author },
      isPartOf: {
        "@type": "PublicationVolume",
        name: work.volume,
        isPartOf: { "@type": "Periodical", name: SITE_NAME },
      },
      publisher: PUBLISHER,
      ...(image && { image: absoluteUrl(image) }),
      ...(work.medium && { artMedium: work.medium }),
    },
  };
}

/** The closest schema.org type for a work. */
function schemaType(work: Work): string {
  if (work.type === "art") return "VisualArtwork";
  if (work.type === "music") return "MusicComposition";
  return "CreativeWork";
}

/** The masthead, as a list of people and their roles at Threshold. */
function mastheadData(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL + "/",
    member: TEAM.map((member) => ({
      "@type": "OrganizationRole",
      roleName: member.role,
      member: {
        "@type": "Person",
        name: member.name,
        jobTitle: `${member.role}, Threshold`,
        image: absoluteUrl(member.image),
      },
    })),
  };
}

/** Metadata for a path, or undefined for an address that isn't a page. */
export function pageMeta(pathname: string): PageMeta | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";

  const page = PAGES[path];
  if (page) {
    return {
      path,
      ...page,
      image: DEFAULT_IMAGE,
      ...(path === "/masthead" && { structuredData: mastheadData() }),
    };
  }

  const work = /^\/gallery\/([^/]+)$/.exec(path);
  return work ? workMeta(work[1]) : undefined;
}

/** Every page on the site: the fixed pages, then one per work. */
export function allPages(): PageMeta[] {
  return [
    ...Object.keys(PAGES),
    ...WORKS.map((work) => `/gallery/${work.id}`),
  ].map((path) => pageMeta(path)!);
}

/** A site path or full URL, as a full URL. */
export function absoluteUrl(pathOrUrl: string): string {
  return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : SITE_URL + pathOrUrl;
}
