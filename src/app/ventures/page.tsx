import { ProjectCard } from "@/components/site";
import { getProjects } from "@/content/projects";
export const metadata = { title: "Our ventures", description: "Original publications, brands, and entrepreneurial explorations from Wessel Studios.", alternates: { canonical: "/ventures" } };
export default function Ventures() {
  return <main id="main" className="section index-page"><p className="eyebrow">Our ventures</p><h1>Built from<br />our own curiosity.</h1><p className="index-intro">A home for the ideas we choose to pursue. Our ongoing publication is a place to imagine, build, and learn.</p><div className="venture-list">{getProjects("ventures").map(p => <ProjectCard key={p.slug} project={p} wide />)}</div></main>;
}
