import { principles } from "@/content/brand";
export function Principles() {
  return <section className="principles" id="principles"><p className="eyebrow">Our principles</p><h2>What keeps us making.</h2><div>{principles.map((p,i) => <article key={p.title}><span className="eyebrow">0{i+1}</span><h3>{p.title}</h3><p>{p.body}</p></article>)}</div></section>;
}
