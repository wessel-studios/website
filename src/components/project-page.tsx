import Link from "next/link";
import type { CSSProperties } from "react";
import { projectDate, type Project } from "@/content/projects";
import { journeys } from "@/content/journeys";
import { ProjectArt } from "./site";
import { Gallery } from "./gallery";
import { JourneyVisual } from "./journey-visual";
import { ProjectTools } from "./project-tools";
export function ProjectPage({ project: p }: { project: Project }) {
  const chapters = journeys[p.slug];
  return <main id="main" className="project-page" style={{ "--project-bg": p.color, "--project-ink": p.ink, "--project-accent": p.accent } as CSSProperties}>
    <div className="project-toolbar"><Link href={`/${p.kind}`}>← All {p.kind === "work" ? "work" : "ventures"}</Link><span>{p.name}</span><a href="#story">Explore the story ↓</a></div>
    <section className="project-hero"><p className="eyebrow">{p.category}{p.slug === "pebblepost" && " · Now Verastance"}{p.period && <span className="project-date">{projectDate(p)}</span>}</p><h1>{p.headline}</h1><p>{p.summary}</p><ProjectTools tools={p.tools} detail /><div className="project-hero-art"><ProjectArt project={p} detail /></div><div className="project-facts"><div><span className="eyebrow">Contribution & context</span><p>{p.role}</p></div><div><span className="eyebrow">Disciplines</span><ul>{p.disciplines.map(d => <li key={d}>{d}</li>)}</ul></div></div></section>
    <nav className="chapter-nav" aria-label="Project chapters">{chapters.map((c,i) => <a key={c.label} href={`#chapter-${i+1}`}><span>{String(i+1).padStart(2,"0")}</span> {c.label}</a>)}</nav>
    <div className="journey" id="story">{chapters.map((c,i) => <section id={`chapter-${i+1}`} className={`journey-chapter ${i%2 ? "chapter-tint" : ""}`} key={c.label}>
      <div className="journey-narrative"><div className="chapter-label"><p className="eyebrow">{String(i+1).padStart(2,"0")} / {c.label}</p><span className="chapter-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span></div><div className="chapter-body reveal"><h2>{c.title}</h2><p>{c.body}</p></div></div>
      {c.flow && <figure className="journey-flow reveal"><div>{c.flow.map((step,n) => <div key={step}><span className="eyebrow">0{n+1}</span><strong>{step}</strong></div>)}</div></figure>}
      {c.metrics && <dl className="project-metrics">{c.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>}
      {c.visual && <JourneyVisual type={c.visual} />}
      {c.quote && <figure className="document-excerpt"><span className="eyebrow">From the project archive</span><blockquote>“{c.quote}”</blockquote><figcaption>{c.source}</figcaption></figure>}
      {c.artifacts && <Gallery ids={c.artifacts} />}
    </section>)}</div>
    <section className="project-end">{p.note && <p className="project-note">{p.note}</p>}{p.url && <a className="pill-link" href={p.url} target="_blank" rel="noreferrer">{p.slug === "runtime-leadership" ? "Read Runtime Leadership" : p.slug === "pebblepost" ? "Visit Verastance today" : "Visit the publication today"} ↗</a>}<div className="project-end-links">{p.slug === "cascade" && <Link href="/ventures/cascade/privacy">Cascade! Puzzles privacy policy ↗</Link>}<Link href="/work/gallery">Browse the artifact gallery ↗</Link><Link href="/contact">Have a project in mind? ↗</Link></div></section>
  </main>;
}
