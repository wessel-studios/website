import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export const alt = "Wessel Studios. Imagine. Build. Grow.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ background: "#f7f2e6", color: "#5b0f4a", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 70, fontFamily: "sans-serif", fontWeight: 900 }}><div style={{ display: "flex", position: "absolute", right: -180, bottom: -260, borderRadius: "50%", width: 650, height: 650, background: "#0e4b4a" }} /><div style={{ fontSize: 125, lineHeight: .95 }}>WESSEL</div><div style={{ fontSize: 115, lineHeight: .95 }}>STUDIOS</div><div style={{ fontSize: 32, marginTop: 35, letterSpacing: 5 }}>IMAGINE. BUILD. GROW.</div></div>, size);
}
