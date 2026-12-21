import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", ...(process.env.INDEX_SITE === "true" && (process.env.VERCEL_ENV === "production" || process.env.CLOUDFLARE_STATIC_EXPORT === "true") ? { allow: "/" } : { disallow: "/" }) }, sitemap: "https://www.wesselstudios.com/sitemap.xml" }; }
