import type { CSSProperties } from "react";
import type { ProjectTool } from "@/content/projects";

const icons: Record<ProjectTool, string> = {
  Shopify: "shopify",
  React: "react",
  "React Native": "react",
  iOS: "apple",
  Android: "android",
  Redux: "redux",
  "Google Analytics": "googleanalytics",
  TypeScript: "typescript",
  WordPress: "wordpress",
  Illustrator: "adobeillustrator",
  Substack: "substack",
  Swift: "swift",
};

export function ProjectTools({ tools, detail = false }: { tools: ProjectTool[]; detail?: boolean }) {
  return <ul className={`project-tools ${detail ? "project-tools-detail" : "project-tools-card"}`} aria-label="Tools and technologies">
    {tools.map(tool => <li key={tool}><span className="tool-icon" aria-hidden="true" style={{ "--tool-icon": `url("/icons/tools/${icons[tool]}.svg")` } as CSSProperties} /><span>{tool}</span></li>)}
  </ul>;
}
