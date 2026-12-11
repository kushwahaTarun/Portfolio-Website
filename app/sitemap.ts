import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/projects";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/projects",
    "/services",
    "/web-developer-kanpur",
    "/web-application-development",
    "/now",
    "/uses",
    "/contact",
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  // Omit lastModified until we have reliable content update dates for each page.
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).href }));
}
