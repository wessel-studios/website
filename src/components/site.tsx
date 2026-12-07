import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { projectDate, type Project } from "@/content/projects";
import { ProjectTools } from "./project-tools";
export { Arcs } from "./arcs";

export function Wordmark({ large = false }: { large?: boolean }) {
  return <span className={`wordmark ${large ? "wordmark-large" : ""}`} aria-label="Wessel Studios"><span aria-hidden="true">WESSEL</span><span aria-hidden="true">STUDIOS</span></span>;
}
export function Header() {
  return <header className="site-header"><Link href="/" className="home-link" aria-label="Wessel Studios home"><Wordmark /></Link><nav aria-label="Main navigation"><Link href="/ventures">Ventures</Link><Link href="/work">Work</Link><Link href="/about">About</Link><Link href="/contact">Contact <span aria-hidden="true">↗</span></Link></nav></header>;
}
export function Footer() {
  return <footer><div className="footer-top"><div><p className="eyebrow">Have something in mind?</p><Link className="footer-cta" href="/contact">Let’s make it happen. <span aria-hidden="true">↗</span></Link></div><Wordmark /></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Wessel Studios LLC</span><Link href="/brand">Brand guide & assets ↗</Link><a href="mailto:ryan@wesselstudios.com">Say hello ↗</a></div></footer>;
}
export function ProjectArt({ project, detail = false }: { project: Project; detail?: boolean }) {
  if (project.slug === "truebadore") return <div className={`truebadore-lockup ${detail ? "truebadore-lockup-detail" : ""}`} role="img" aria-label="Truebadore airplane mark with stacked brand name"><Image src="/images/truebadore-logo.webp" alt="" width={2400} height={1285} sizes={detail ? "(max-width: 700px) 70vw, 440px" : "(max-width: 700px) 65vw, 320px"} /><span aria-hidden="true">TRUEBADORE</span></div>;
  if (project.image) return <div className={`project-image ${detail ? "detail-image" : ""}`} data-project={project.slug}><Image src={project.image} alt={project.imageAlt || project.name} fill sizes={detail ? "(max-width: 700px) 100vw, 70vw" : "(max-width: 700px) 100vw, 50vw"} /></div>;
  if (project.slug === "pebblepost") return <div className="system-art" aria-label="Conceptual diagram linking campaigns, creative, and insights"><div className="system-orbit" /><div className="system-core">P<span>Platform</span></div><span className="node node-one">01 / Campaigns</span><span className="node node-two">02 / Creative</span><span className="node node-three">03 / Insights</span></div>;
  return <div className="mirror-art" aria-label="Editorial illustration for The Fairfield Mirror"><span>THE FAIRFIELD</span><strong>MIRROR</strong><div className="editorial-lines"><i /><i /><i /></div><span className="mirror-bottom">A student voice. A digital future.</span></div>;
}
export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const style = { "--project-bg": project.color, "--project-ink": project.ink, "--project-accent": project.accent } as CSSProperties;
  return <Link href={`/${project.kind}/${project.slug}`} className={`project-card reveal ${wide ? "wide" : ""}`} style={style}><div className="card-top"><div className="card-context"><span className="eyebrow">{project.category}</span>{project.period && <span className="project-date">{projectDate(project)}</span>}</div><span className="card-arrow" aria-hidden="true">↗</span></div><ProjectArt project={project} /><div className="card-bottom"><div><h3>{project.name}</h3><p>{project.summary}</p></div></div><ProjectTools tools={project.tools} /></Link>;
}
