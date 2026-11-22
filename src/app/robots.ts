import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", ...(process.env.INDEX_SITE === "true" && process.env.VERCEL_ENV === "production" ? { allow: "/" } : { disallow: "/" }) }, sitemap: "https://www.wesselstudios.com/sitemap.xml" }; }
