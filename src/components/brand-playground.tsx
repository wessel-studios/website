"use client";
import { useState } from "react";
import { palette, logoFormats, logoTreatments, logoFileVariant } from "@/content/brand";
import { Wordmark } from "./site";
import { Arcs } from "./arcs";
import { OpacityStudies } from "./opacity-studies";

export function BrandPlayground() {
  const [format,setFormat] = useState("StackedWordmark");
  const [variant,setVariant] = useState("02");
  const [size,setSize] = useState(70);
  const [message,setMessage] = useState("");
  const [replay,setReplay] = useState(0);
  async function copy(value: string) {
    try { await navigator.clipboard.writeText(value); setMessage(`Copied ${value}`); }
    catch { setMessage(`Copy manually: ${value}`); }
  }
  return <>
    <section id="wordmark" className="brand-section"><p className="eyebrow">02 / The identity</p><h2>One identity.<br />Three ways to show up.</h2><p>The stacked wordmark leads. A horizontal arrangement fits wider spaces, while the WS monogram provides a compact signature. These specimens use the studio’s supplied artwork and preserve its exact proportions.</p>
      <div className="brand-controls" aria-label="Logo format">{logoFormats.map(f=><button key={f.id} aria-pressed={format===f.id} onClick={()=>setFormat(f.id)}>{f.label}</button>)}</div>
      <div className="brand-controls" aria-label="Logo color treatment">{logoTreatments.map(t=><button key={t.id} aria-pressed={variant===t.id} onClick={()=>setVariant(t.id)}>{t.label}</button>)}</div>
      <div className={`wordmark-stage ${variant==="02" ? "reverse" : variant==="03" ? "transparent-stage" : ""}`}><div style={{width:`${size}%`}}><img src={`/brand/source/${encodeURIComponent(format)}-${logoFileVariant(format,variant)}.webp`} alt={`${logoFormats.find(f=>f.id===format)?.label}, ${logoTreatments.find(t=>t.id===variant)?.label}`} /></div></div>
      <label className="range-label">Explore scale <input type="range" min="35" max="90" value={size} onChange={e=>setSize(Number(e.target.value))}/></label>
      <div className="brand-rules"><article><h3>Give it room.</h3><p>Keep at least one quarter of a capital letter’s height clear on all sides. The supplied exports include surrounding space.</p></article><article><h3>Keep it legible.</h3><p>Check the visible lettering at the final viewing size. The image canvas alone does not tell you how readable it will be. Use the monogram when the full name becomes too small.</p></article><article><h3>Keep its character.</h3><p>Preserve the supplied proportions. Don’t skew, outline, add shadows, rearrange letters, or place over busy imagery.</p></article></div>
    </section>
    <section id="palette" className="brand-section"><p className="eyebrow">03 / Color</p><h2>Six colors.<br />Room for possibility.</h2><p>Beet leads. Deep teal anchors. Forest green and eucalyptus bring organic depth, dusty blue adds a cool counterpoint, and parchment gives the work space to breathe.</p>
      <div className="palette-grid">{palette.map(c=><button key={c.name} style={{background:c.hex,color:c.ink}} onClick={()=>copy(c.hex)} aria-label={`Copy ${c.name} ${c.hex}`}><span className="color-dot">↗</span><strong>{c.name}</strong><code>{c.hex}</code>{c.name!=="Parchment"&&<span>{c.role}</span>}</button>)}</div><p className="copy-status" role="status">{message || "Select a swatch to copy its hex value."}</p><p className="brand-source">Source colors follow the current wordmark exports and LinkedIn cover’s Illustrator artwork. The cover uses translucent layers; the swatches here show the underlying colors at full opacity.</p>
      <OpacityStudies/>
      <div className="contrast-examples"><article><span className="eyebrow">Text pairing</span><h3>Beet on parchment.</h3><p>Our primary light-theme combination for strong editorial hierarchy.</p></article>{palette.filter(c=>["Beet","Deep teal","Dusty blue","Forest green"].includes(c.name)).map(c=><article className="parchment-pairing" key={c.name} style={{background:c.hex}}><span className="eyebrow">Text pairing</span><h3>Parchment on {c.name.toLowerCase()}.</h3><p>Warm, readable text against a full-opacity brand background.</p></article>)}</div><p className="brand-source">Use beet or deep teal for body text on parchment. Use eucalyptus primarily as a surface color. Always check contrast after applying opacity.</p>
    </section>
    <section id="typography" className="brand-section"><p className="eyebrow">04 / Typography</p><h2>Graphic presence.<br />Everyday clarity.</h2><div className="type-specimens"><article><span className="eyebrow">Archivo Black / Display / 400</span><p className="archivo-sample">Imagine. Build. Grow.</p><small>Wordmarks, bold statements, and selected display moments. Tight spacing; generous space around the composition.</small></article><article><span className="eyebrow">Manrope / Supporting / 400–800</span><p className="manrope-sample">Imagine. Build. Grow.</p><small>Body copy, navigation, editorial headlines, and interfaces. Use weight and scale to establish hierarchy.</small></article></div></section>
    <section id="motion" className="brand-section"><p className="eyebrow">05 / Geometry & motion</p><h2>A little movement.<br />A sense of possibility.</h2><p>Overlapping circles build depth without competing with the message. Crop them at the edges, preserve quiet space for content, and let each layer move at its own pace.</p><div className="motion-specimen"><Arcs key={replay} startOnView/><div><Wordmark/><p>Stay curious.<br />Have fun.</p></div></div><button className="brand-button" onClick={()=>setReplay(replay+1)}>Replay entrance ↻</button><p className="brand-source">Staggered entry starts on first view, followed by gentle scroll movement and no continuous idle motion. Use Replay entrance to watch it again. Reduced-motion preferences keep the composition still.</p><figure className="brand-cover"><img src="/brand/linkedin/wessel-studios-linkedin-cover-02.png" alt="Approved Wessel Studios LinkedIn cover, with translucent overlapping circles on the left, a right-aligned wordmark, and a shallow beet circle cropped into the top-right corner"/><figcaption>Approved LinkedIn company-page cover, version 02. 1512 × 256 px. Beet and deep teal lead at 90% opacity, with supporting circles at 70% to 80%. The wordmark stays fully opaque and right-aligned to leave room for the profile image.</figcaption></figure></section>
    <section id="downloads" className="brand-section"><p className="eyebrow">06 / Downloads</p><h2>The brand assets.</h2><p>Download the original logo PNGs and the approved LinkedIn cover. Each logo includes beet on parchment, parchment on beet, and a transparent beet version.</p>
      <div className="download-grid">{logoFormats.map(f=><article key={f.id}><h3>{f.label}</h3>{logoTreatments.map(t=><a key={t.id} href={`/brand/source/${encodeURIComponent(f.id)}-${logoFileVariant(f.id,t.id)}.png`} download>{t.label} PNG ↓</a>)}</article>)}<article><h3>LinkedIn cover</h3><a href="/brand/linkedin/wessel-studios-linkedin-cover-02.png" download>Approved cover 02 · 1512 × 256 PNG ↓</a></article></div><p className="brand-source">These assets identify Wessel Studios. Preserve the supplied artwork and use the treatments shown in this guide. Typeface files are available separately from their respective font publishers.</p>
    </section>
  </>;
}
