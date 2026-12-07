"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { artifacts, type Artifact } from "@/content/artifacts";
import { getProject } from "@/content/projects";

export function Gallery({ ids, filters = false, mosaic = false }: { ids?: string[]; filters?: boolean; mosaic?: boolean }) {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<Artifact | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const opener = useRef<HTMLButtonElement | null>(null);
  const selected = ids ? ids.map(id => artifacts.find(a => a.id === id)).filter((a): a is Artifact => Boolean(a)) : artifacts;
  const items = selected.filter(a => category === "All" || a.category === category);
  const move = (direction: number) => {
    const index = items.findIndex(a => a.id === active?.id);
    setActive(items[(index + direction + items.length) % items.length]);
  };
  const close = () => { dialog.current?.close(); setActive(null); opener.current?.focus(); };
  useEffect(() => {
    if (!active) return;
    if (!dialog.current?.open) dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [active]);
  return <div className="artifact-gallery">
    {filters && <div className="gallery-filters" aria-label="Filter gallery">{["All", "Identity", "Web", "Exploration", "App Store"].map(c => <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>)}<span aria-live="polite">{items.length} artifacts</span></div>}
    <div className={`artifact-grid${mosaic ? " logo-mosaic" : ""}`}>{items.map(a => <figure key={a.id} data-artifact={a.id} data-project={a.project}>
      <button className="artifact-image" style={{ background: a.background }} onClick={e => { opener.current = e.currentTarget; setActive(a); }} aria-label={`Enlarge ${a.projectName}: ${a.title}`}><Image src={a.image} alt={a.title} fill sizes="(max-width: 700px) 90vw, 45vw" />{!mosaic && <span aria-hidden="true">↗</span>}</button>
      {!mosaic && <figcaption><span className="eyebrow">{a.projectName} / {a.status}</span><h3>{a.title}</h3><p>{a.caption}</p></figcaption>}
    </figure>)}</div>
    <dialog ref={dialog} className="artifact-dialog" aria-labelledby={titleId} onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === dialog.current) close(); }} onKeyDown={e => { if (e.key === "ArrowRight") { e.preventDefault(); move(1); } if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); } }}>
      {active && <div className="lightbox-content"><div className="lightbox-toolbar"><span>{items.findIndex(a => a.id === active.id) + 1} / {items.length}</span><div><button onClick={() => move(-1)} aria-label="Previous artifact">←</button><button onClick={() => move(1)} aria-label="Next artifact">→</button><button onClick={close} aria-label="Close image viewer">✕</button></div></div>
        <div className="lightbox-scroll" style={{ background: active.background }}><img src={active.image} alt={`${active.projectName}: ${active.title}`} /></div>
        <div className="lightbox-caption" aria-live="polite"><h2 id={titleId}>{active.projectName}</h2><p>{active.title}</p>{!mosaic && <p>{active.caption}</p>}<Link href={`/${getProject(active.project)?.kind ?? "work"}/${active.project}`} onClick={close}>View {active.projectName} {getProject(active.project)?.kind === "ventures" ? "venture" : "project"} ↗</Link></div>
      </div>}
    </dialog>
  </div>;
}
