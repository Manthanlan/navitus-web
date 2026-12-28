import type { NextConfig } from "next";

/**
 * Legacy `.html` URLs from the old static site and their new App Router routes.
 * `index.html` maps to the root route; every other page keeps its slug.
 */
const legacyRedirects: ReadonlyArray<{ source: string; destination: string }> = [
  { source: "/index.html", destination: "/" },
  { source: "/company-profile.html", destination: "/company-profile" },
  { source: "/our-team.html", destination: "/our-team" },
  { source: "/certification.html", destination: "/certification" },
  { source: "/why-us.html", destination: "/why-us" },
  { source: "/our-quality.html", destination: "/our-quality" },
  { source: "/our-product.html", destination: "/our-product" },
  { source: "/career.html", destination: "/career" },
  { source: "/contact-us.html", destination: "/contact-us" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return legacyRedirects.map(({ source, destination }) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
