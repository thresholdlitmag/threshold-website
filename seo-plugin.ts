/**
 * Build step for search engines and link previews.
 *
 * The site is one React app, and on its own GitHub Pages only has a page
 * at "/". Every other address — /gallery, /gallery/w4 — used to be
 * answered by 404.html, which loads the app but tells the visitor's
 * browser, and Google, "not found". Google doesn't list pages that say
 * that.
 *
 * So after each build this writes a copy of index.html for every page in
 * src/data/seo.ts (dist/gallery/index.html, dist/gallery/w4/index.html,
 * …), each with that page's own title, description and preview image.
 * It also writes sitemap.xml, which lists every page for Google,
 * robots.txt, which points Google at the sitemap, and 404.html — what
 * GitHub serves for an address that isn't a page — marked so search
 * engines leave it out.
 *
 * The page content itself is still drawn by React in the browser, which
 * Google runs. This only makes sure every address answers properly and
 * describes itself.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { CONTACT_EMAIL } from "./src/data/site";
import {
  SCHOOL,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  allPages,
  canonicalUrl as pageUrl,
  type PageMeta,
} from "./src/data/seo";

/**
 * JSON for a <script> tag. A "<" is escaped so text in a title or name
 * can never close the tag early.
 */
function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Sets the content of an existing `<meta name|property="key">` tag. */
function setMeta(html: string, attr: string, key: string, value: string) {
  const tag = new RegExp(
    `(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`,
  );
  if (!tag.test(html)) {
    throw new Error(`seo-plugin: index.html has no <meta ${attr}="${key}">`);
  }
  return html.replace(tag, `$1${escapeHtml(value)}$2`);
}

/** index.html, rewritten to describe one page. */
function renderPage(template: string, page: PageMeta): string {
  const title = escapeHtml(page.title);
  const url = pageUrl(page.path);
  const image = absoluteUrl(page.image);

  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);

  const extra = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ];

  if (page.structuredData) {
    extra.push(
      `<script type="application/ld+json">${jsonLd(page.structuredData)}</script>`,
    );
  }

  // Tells Google who publishes the site — the name, logo, contact
  // details and social accounts it can show beside the search result,
  // and the school it belongs to, so searches for TJ, TJHSST or Thomas
  // Jefferson connect to it. Home page only.
  if (page.path === "/") {
    const organization = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      alternateName: [
        "Threshold",
        "Threshold Literary Magazine",
        "Threshold TJHSST",
        "TJ Threshold",
      ],
      description:
        "The student literary and arts magazine of Thomas Jefferson High School for Science and Technology (TJHSST), publishing poetry, prose, visual art, and music since 1986.",
      url: pageUrl("/"),
      logo: absoluteUrl("/favicon-192.png"),
      foundingDate: "1986",
      email: CONTACT_EMAIL,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "general inquiries and submissions",
        email: CONTACT_EMAIL,
        url: pageUrl("/contact"),
      },
      parentOrganization: {
        "@type": "HighSchool",
        name: SCHOOL.name,
        alternateName: SCHOOL.alternateNames,
        url: SCHOOL.url,
        address: {
          "@type": "PostalAddress",
          streetAddress: SCHOOL.address.street,
          addressLocality: SCHOOL.address.city,
          addressRegion: SCHOOL.address.region,
          postalCode: SCHOOL.address.postalCode,
          addressCountry: SCHOOL.address.country,
        },
      },
      sameAs: [
        "https://www.instagram.com/threshlitmag",
        "https://www.facebook.com/p/Threshold-Literary-and-Arts-Magazine-100049047613023/",
      ],
    };
    extra.push(
      `<script type="application/ld+json">${jsonLd(organization)}</script>`,
    );
  }

  return html.replace("</head>", `    ${extra.join("\n    ")}\n  </head>`);
}

function sitemap(pages: PageMeta[]): string {
  const urls = pages
    .map((page) => `  <url><loc>${pageUrl(page.path)}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const ROBOTS = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

export default function seoPlugin(): Plugin {
  let config: ResolvedConfig;

  return {
    name: "threshold-seo",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle() {
      const outDir = resolve(config.root, config.build.outDir);
      // Read before the loop below overwrites index.html with the home
      // page's version.
      const template = readFileSync(join(outDir, "index.html"), "utf-8");
      const pages = allPages();

      for (const page of pages) {
        const dir = page.path === "/" ? outDir : join(outDir, page.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "index.html"), renderPage(template, page));
      }

      // From the untouched template, not the home page, so a wrong
      // address doesn't claim to be the home page.
      writeFileSync(
        join(outDir, "404.html"),
        template.replace(
          "</head>",
          `    <meta name="robots" content="noindex" />\n  </head>`,
        ),
      );
      writeFileSync(join(outDir, "sitemap.xml"), sitemap(pages));
      writeFileSync(join(outDir, "robots.txt"), ROBOTS);
    },
  };
}
