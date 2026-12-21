import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/work/gallery", "/ventures", "/about", "/brand", "/contact", ...projects.map(p => `/${p.kind}/${p.slug}`)].map(path => ({ url: `https://www.wesselstudios.com${path}` }));
}
