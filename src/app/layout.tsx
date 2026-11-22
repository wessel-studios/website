import type { Metadata } from "next";
import { Archivo_Black, Manrope } from "next/font/google";
import { Header, Footer } from "@/components/site";
import { Motion } from "@/components/motion";
import "./globals.css";
import "./journeys.css";
import "./brand.css";
import "./opacity.css";
import "./project-tools.css";
import "./gallery-mosaic.css";
import "./profile-links.css";
import "./project-metrics.css";
import "./project-dates.css";
import "./truebadore.css";
const archivo = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  metadataBase: new URL("https://www.wesselstudios.com"),
  title: { default: "Wessel Studios. Imagine. Build. Grow.", template: "%s. Wessel Studios" },
  description: "Strategy, design, engineering, and marketing. Original ventures and thoughtful collaborations by Ryan Wessel and Hannah Sawhney.",
  openGraph: { siteName: "Wessel Studios", type: "website", images: ["/opengraph-image"] },
  robots: process.env.INDEX_SITE === "true" && process.env.VERCEL_ENV === "production" ? { index: true, follow: true } : { index: false, follow: false },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${archivo.variable} ${manrope.variable}`}><body><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /><Motion /></body></html>;
}
