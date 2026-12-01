import { Gallery } from "@/components/gallery";
import Link from "next/link";
export const metadata = { title: "Identity gallery", description: "A visual collection of selected logos and identity variations from Wessel Studios projects.", alternates: { canonical: "/work/gallery" } };
const galleryIds = ["runtime-lockup", "runtime-mark", "runtime-stacked", "runtime-cover", "runtime-substack-welcome", "gems-lockup", "gems-mark", "true-logo", "cp-after", "jj-selected"];
export default function GalleryPage() {
  return <main id="main" className="section index-page"><p className="eyebrow">Identity gallery</p><h1>Marks with<br />character.</h1><p className="index-intro">Selected logos and identity variations. Select a piece for a closer look and the story behind it.</p><Gallery ids={galleryIds} mosaic /><section className="brand-section"><p className="eyebrow">Our own identity, in detail</p><h2>Inside Wessel Studios.</h2><p>Explore the principles, typography, color, geometry, and downloadable assets that make up our living brand system.</p><Link href="/brand" className="text-link">Open the interactive brand guide ↗</Link></section></main>;
}
