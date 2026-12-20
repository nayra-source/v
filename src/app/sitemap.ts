import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const now = new Date();

  return [
    { url: `${baseUrl}/`, lastModified: now, priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: now, priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, priority: 0.6 },
    { url: `${baseUrl}/license`, lastModified: now, priority: 0.4 },
  ];
}
