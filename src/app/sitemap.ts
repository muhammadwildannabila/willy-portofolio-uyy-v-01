// =============================================================
// src/app/sitemap.ts
// Dynamic Sitemap for SEO Optimization
// =============================================================

import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const siteUrl = "https://your-portfolio.vercel.app";
// Setelah deployment, ganti dengan domain asli:
// const siteUrl = "https://wildannabila.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  // Dynamic Project Pages
  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...routes, ...projectRoutes];
}