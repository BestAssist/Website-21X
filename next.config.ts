import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: "/blog", destination: "/news", permanent: true },
      // How it Works is now the Product page (Khalid, 11/09).
      { source: "/how-it-works", destination: "/product", permanent: true },
      {
        source: "/blog/:slug",
        destination: "/news/general/:slug",
        permanent: true,
      },
      {
        source: "/news/:slug",
        destination: "/news/general/:slug",
        permanent: true,
      },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-of-use", permanent: true },
      // Industry pages under their full names (Khalid, 11/14); data/industries.ts holds the same list.
      { source: "/industries/aviation", destination: "/industries/private-aviation", permanent: true },
      { source: "/industries/mortgage", destination: "/industries/mortgage-and-real-estate", permanent: true },
      { source: "/industries/universities", destination: "/industries/private-and-public-education", permanent: true },
      // Short addresses for the three renamed pages. Temporary (307) on purpose: browsers don't remember them, so
      // these addresses can still become the main ones later without a redirect loop. /private-aviation and /mortgage
      // were old Structurely pages (Sanity, old design); these take their place.
      { source: "/private-aviation", destination: "/industries/private-aviation", permanent: false },
      { source: "/mortgage", destination: "/industries/mortgage-and-real-estate", permanent: false },
      { source: "/mortgage-and-real-estate", destination: "/industries/mortgage-and-real-estate", permanent: false },
      { source: "/private-and-public-education", destination: "/industries/private-and-public-education", permanent: false },
    ];
  },
  images: {
    unoptimized: true,
    domains: ["api.builder.io", "cdn.sanity.io"],
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: "@svgr/webpack",
          options: {
            icon: true,
          },
        },
      ],
    });
    return config;
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
