import { Gallery } from "@/components/gallery";
import Link from "next/link";
export const metadata = { title: "Creative gallery", description: "Selected logos, brand artwork, and App Store creative from Wessel Studios ventures and projects.", alternates: { canonical: "/work/gallery" } };
const galleryIds = ["cascade-header", "cascade-search", "cascade-growth", "cascade-guesses", "cascade-icon", "runtime-lockup", "runtime-mark", "runtime-stacked", "runtime-cover", "runtime-substack-welcome", "gems-lockup", "gems-mark", "true-logo", "cp-after", "jj-selected"];
export default function GalleryPage() {
  return <main id="main" className="section index-page"><p className="eyebrow">Creative gallery</p><h1>Ideas with<br />character.</h1><p className="index-intro">Selected logos, brand artwork, and App Store creative. Select a piece for a closer look and the story behind it.</p><Gallery ids={galleryIds} mosaic /><section className="brand-section"><p className="eyebrow">Our own identity, in detail</p><h2>Inside Wessel Studios.</h2><p>Explore the principles, typography, color, geometry, and downloadable assets that make up our living brand system.</p><Link href="/brand" className="text-link">Open the interactive brand guide ↗</Link></section></main>;
}
