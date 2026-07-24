import type { MetadataRoute } from "next";
import { branches } from "@/data/ecosystem";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aquaticnature.in";

  const staticPages = [
    "",
    "/about",
    "/ecosystem",
    "/projects",
    "/gallery",
    "/careers",
    "/contact",
  ];

  const staticRoutes = staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const branchRoutes = branches.map((branch) => ({
    url: `${baseUrl}/ecosystem/${branch.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...branchRoutes];
}
