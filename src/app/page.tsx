import Link from "next/link";
import { Arcs, ProjectCard, Wordmark } from "@/components/site";
import { getProject, getProjects } from "@/content/projects";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return <main id="main">
    <section className="hero"><Arcs /><div className="hero-content"><h1><Wordmark large /></h1><h2 className="brand-statement">IMAGINE. BUILD. GROW.</h2><p className="hero-copy">We bring strategy, design, engineering, and marketing together to build digital products, shape brands, and grow audiences.</p><div className="hero-bottom"><span>Our own ventures. Your next idea.</span><a href="#ventures" className="circle-link" aria-label="Explore our ventures">↓</a></div></div><div className="hero-index"><span>Ideas into action.</span><span>01. Keep exploring</span></div></section>
    <section className="section" id="ventures"><div className="section-heading"><div><p className="eyebrow">01 / Our ventures</p><h2>Ideas we’re<br />making our own.</h2></div><div><p>Original brands and experiments.<br />Built with curiosity. Developed with purpose.</p><Link className="text-link" href="/ventures">Explore our ventures ↗</Link></div></div><ProjectCard project={getProject("runtime-leadership")!} wide /></section>
    <section className="section work-section"><div className="section-heading"><div><p className="eyebrow">02 / Selected work</p><h2>Different challenges.<br />Connected thinking.</h2></div><div><p>Experience from our employed roles and Wessel Studios projects, reflecting our collective capabilities.</p><Link className="text-link" href="/work">View all work ↗</Link></div></div><div className="project-grid">{getProjects("work").filter(p => p.featured).map(p => <ProjectCard key={p.slug} project={p} />)}</div></section>
    <section className="gallery-invite section"><div><p className="eyebrow">Identity gallery</p><h2>Distinctive marks.<br />Different characters.</h2></div><div><p>A visual collection of selected logos and identity variations from the studio’s projects.</p><Link className="text-link" href="/work/gallery">Browse the identity gallery ↗</Link></div></section>
    <section className="capabilities section"><p className="eyebrow">03 / What we bring</p><h2>From the first “what if”<br />to what comes next.</h2><div className="capability-grid">{[
      ["01", "Imagine.", "Strategy & design", "Find the idea. Shape the identity. Make it clear.", "Brand strategy · Visual identity · UX & UI"],
      ["02", "Build.", "Software & technology", "Turn thoughtful ideas into useful digital experiences.", "Web & mobile · Cloud systems · AI-enabled products"],
      ["03", "Grow.", "Marketing & audiences", "Connect with the right people. Give good ideas room to grow.", "Content · Campaigns · Marketing operations"]
    ].map(([n, title, label, copy, skills]) => <article key={n} className="reveal"><span className="eyebrow">{n} / {label}</span><h3>{title}</h3><p>{copy}</p><small>{skills}</small></article>)}</div></section>
    <section className="about-strip section"><p className="eyebrow">04 / The people behind the work</p><h2>Creative instincts.<br />Technical depth.<br /><em>Shared ambition.</em></h2><div><p>Ryan Wessel and Hannah Sawhney bring complementary backgrounds in design, engineering, and marketing to Wessel Studios. We develop our own ventures and collaborate with people ready to make something meaningful.</p><Link className="text-link" href="/about">Meet the studio ↗</Link></div></section>
  </main>;
}
