import type { NextConfig } from "next";

/**
 * The industry pages live at the top level (21xai.com/private-aviation). The page files stay in
 * app/industries/[slug]: each top-level address is served from there, and the /industries/ addresses
 * redirect to the top-level ones. data/industries.ts (getIndustryHref) builds the same links.
 */
const INDUSTRY_PAGE_PATHS = [
  "sports",
  "private-aviation",
  "mortgage-and-real-estate",
  "private-and-public-education",
  "insurance",
];

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return {
      // Before the page files, so the Sanity pages route (app/[slug]) never takes these addresses.
      beforeFiles: INDUSTRY_PAGE_PATHS.map((path) => ({
        source: `/${path}`,
        destination: `/industries/${path}`,
      })),
    };
  },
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
      // Industry pages under their full names (Khalid, 11/14), at the top level; data/industries.ts holds the same list.
      { source: "/industries/aviation", destination: "/private-aviation", permanent: true },
      { source: "/industries/mortgage", destination: "/mortgage-and-real-estate", permanent: true },
      { source: "/industries/universities", destination: "/private-and-public-education", permanent: true },
      // The old Structurely Mortgage page (Sanity, old design); the old /private-aviation page is replaced by the new one.
      { source: "/mortgage", destination: "/mortgage-and-real-estate", permanent: true },
      ...INDUSTRY_PAGE_PATHS.map((path) => ({
        source: `/industries/${path}`,
        destination: `/${path}`,
        permanent: true,
      })),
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
