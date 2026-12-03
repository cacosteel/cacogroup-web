// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const publishedPaths = new Set(["/", "/about/", "/services/", "/contact/"]);

export default defineConfig({
  site: "https://www.cacogroup.com",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
        return publishedPaths.has(normalizedPath);
      },
    }),
  ],
  redirects: {
    "/aboutus": "/about/",
    "/legal": "/terms/",
  },
});
