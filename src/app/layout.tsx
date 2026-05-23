// =============================================================
// src/app/layout.tsx
// Root Layout for Personal Portfolio Website
// Theme: Aurora Intelligence
// SEO-Optimized Metadata Configuration
// =============================================================

import type { Metadata } from "next";
import "./globals.css";

// =============================================================
// IMPORTANT:
// Replace "https://your-portfolio.vercel.app" with your actual
// deployed domain after publishing to Vercel or custom domain.
// Example:
// - https://wildannabila.vercel.app
// - https://wildannabila.com
// =============================================================

const siteUrl = "https://your-portfolio.vercel.app";

export const metadata: Metadata = {
  // ===========================================================
  // BASIC SEO
  // ===========================================================
  title: "Muhammad Wildan Nabila | Aspiring Data Scientist & AI Engineer",
  description:
    "Portfolio of Muhammad Wildan Nabila, an Informatics student at Universitas Muhammadiyah Malang specializing in Data Science, Machine Learning, Natural Language Processing, and Artificial Intelligence.",

  keywords: [
    "Muhammad Wildan Nabila",
    "Data Scientist",
    "Aspiring Data Scientist",
    "AI Engineer",
    "Machine Learning Engineer",
    "NLP Engineer",
    "Data Analyst",
    "Artificial Intelligence",
    "Machine Learning",
    "Natural Language Processing",
    "Data Science Portfolio",
    "Business Intelligence",
    "Python",
    "Streamlit",
    "Next.js Portfolio",
    "Universitas Muhammadiyah Malang",
  ],

  authors: [
    {
      name: "Muhammad Wildan Nabila",
    },
  ],

  creator: "Muhammad Wildan Nabila",
  publisher: "Muhammad Wildan Nabila",

  // Base URL for metadata and canonical URLs
  metadataBase: new URL(siteUrl),

  // ===========================================================
  // SEARCH ENGINE ROBOTS
  // ===========================================================
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ===========================================================
  // OPEN GRAPH (LinkedIn, WhatsApp, Facebook)
  // ===========================================================
  openGraph: {
    title: "Muhammad Wildan Nabila | Aspiring Data Scientist & AI Engineer",
    description:
      "Premium portfolio showcasing projects in Data Science, Machine Learning, Natural Language Processing, Artificial Intelligence, and Business Intelligence.",
    url: siteUrl,
    siteName: "Muhammad Wildan Nabila Portfolio",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Wildan Nabila Portfolio Website",
      },
    ],
  },

  // ===========================================================
  // TWITTER CARD
  // ===========================================================
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Wildan Nabila | Aspiring Data Scientist & AI Engineer",
    description:
      "Building intelligent solutions with Data Science, Machine Learning, and Artificial Intelligence.",
    images: ["/images/og-image.png"],
  },

  // ===========================================================
  // OPTIONAL CANONICAL URL
  // ===========================================================
  alternates: {
    canonical: siteUrl,
  },

  // ===========================================================
  // APPLICATION INFO
  // ===========================================================
  applicationName: "Muhammad Wildan Nabila Portfolio",

  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}