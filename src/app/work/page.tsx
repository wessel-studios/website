import Link from "next/link";
import { ProjectCard } from "@/components/site";
import { getProjects } from "@/content/projects";
export const metadata = { title: "Selected work", description: "Selected work from employed roles and Wessel Studios projects, reflecting our collective capabilities in strategy, design, development, and marketing.", alternates: { canonical: "/work" } };
export default function Work() {
  return <main id="main" className="section index-page"><p className="eyebrow">Selected work</p><h1>Good ideas.<br />Thoughtful execution.</h1><div className="index-intro"><p>Selected work from our employed roles and Wessel Studios projects. Together, these experiences reflect our collective capabilities in strategy, design, development, and marketing.</p><Link className="text-link" href="/work/gallery">Identity & creative gallery ↗</Link></div><div className="project-grid">{getProjects("work").map(p => <ProjectCard key={p.slug} project={p} />)}</div></main>;
}
