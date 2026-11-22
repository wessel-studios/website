"use client";
import { useState } from "react";
import { palette } from "@/content/brand";
const levels = [100,90,80,70,60];
export function OpacityStudies() {
  const [background,setBackground] = useState("#F7F2E6");
  return <section className="opacity-studies" aria-labelledby="opacity-title">
    <h3 id="opacity-title">One palette. Five opacity levels.</h3>
    <p>Each accent color at 100%, 90%, 80%, 70%, and 60% opacity. Switch the background to see how each shade changes. Parchment stays a solid foundation.</p>
    <div className="brand-controls" aria-label="Opacity study background">{[["#F7F2E6","Parchment"],["#FFFFFF","White"]].map(([hex,name])=><button key={hex} aria-pressed={hex===background} onClick={()=>setBackground(hex)}>On {name}</button>)}</div>
    {palette.filter(color=>color.name!=="Parchment").map(color=><article className="opacity-row" key={color.name}><header><h4>{color.name}</h4><code>{color.hex}</code></header><div className="opacity-examples">
      <div><div className="tint-strip" style={{background}} role="img" aria-label={`${color.name} at 100, 90, 80, 70, and 60 percent opacity`} >{levels.map(level=><i key={level} style={{background:color.hex,opacity:level/100}}/>)}</div><div className="opacity-labels">{levels.map(level=><span key={level}>{level}%</span>)}</div></div>
    </div></article>)}
    <p className="brand-source">These swatches use transparency, not new hex colors. Their appearance changes with the background. Keep text at full opacity and check contrast against the final surface.</p>
  </section>;
}
