import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

const origin = "https://www.jacob-mccarthy.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin },
    ...projects.map((project) => ({ url: `${origin}/projects/${project.slug}` }))
  ];
}
