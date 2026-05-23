// =============================================================
// src/app/robots.ts
// Robots Configuration for Search Engines
// =============================================================

import type { MetadataRoute } from "next";

const siteUrl = "https://your-portfolio.vercel.app";
// Setelah deployment, ganti dengan domain asli:
// const siteUrl = "https://wildannabila.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}