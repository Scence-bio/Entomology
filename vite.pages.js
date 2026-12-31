import { PAGES, describe, head, pathOf } from "./src/pages.js";
import { SITE_URL } from "./src/catalog.js";

const headOf = (page) => {
  const { photo } = describe(page);
  const preload = photo ? `\n    <link rel="preload" as="image" href="${photo}" fetchpriority="high" data-page />` : "";
  return head(page) + preload;
};

/**
 * Writes one HTML file per page, because GitHub Pages answers /ch5 with ch5.html. Without it a chapter would have the
 * title and the preview of the front page, and the status "not found".
 */
export function pages() {
  return {
    name: "entomo-pages",
    transformIndexHtml: {
      order: "post",
      handler: (html) => html.replace("<!-- page -->", () => headOf("home")),
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const { source } = bundle["index.html"];
        if (!source.includes(headOf("home"))) this.error("index.html has no <!-- page --> in its head");
        const write = (fileName, page) =>
          this.emitFile({ type: "asset", fileName, source: source.replace(headOf("home"), () => headOf(page)) });

        for (const page of PAGES) if (page !== "home") write(`${page}.html`, page);
        write("404.html", "notfound");
        const list = PAGES.map((page) => `  <url><loc>${SITE_URL}${pathOf(page)}</loc></url>`).join("\n");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list}\n</urlset>\n`,
        });
      },
    },
  };
}
