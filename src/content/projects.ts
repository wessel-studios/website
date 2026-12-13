export type ProjectTool = "Shopify" | "React" | "React Native" | "iOS" | "Android" | "Redux" | "Google Analytics" | "TypeScript" | "WordPress" | "Illustrator" | "Substack" | "Swift";
export type Discipline = "Brand design" | "Web design" | "Web development" | "Mobile development" | "Content marketing" | "Product strategy";

export type Project = {
  slug: string; name: string; category: string; kind: "work" | "ventures";
  headline: string; summary: string; color: string; ink: string; accent: string;
  image?: string; imageAlt?: string; disciplines: Discipline[]; role: string;
  chapters: { title: string; body: string; points?: string[] }[];
  note?: string; url?: string; featured: boolean; tools: ProjectTool[];
  period?: { start: number; end?: number | "present" };
};

export const projects: Project[] = [
  {
    slug: "dataminr-mobile", name: "Dataminr Mobile", category: "Professional work · iOS & Android", kind: "work",
    period: { start: 2020, end: 2025 },
    tools: ["React Native", "iOS", "Android"],
    image: "/images/dataminr.webp", imageAlt: "Dataminr logo",
    headline: "One application.\nA clearer foundation.",
    summary: "Simplifying React Native architecture across iOS and Android, from hands-on implementation to technical and team leadership.",
    color: "#EDF3F5", ink: "#153B49", accent: "#286779",
    disciplines: ["Mobile development"],
    role: "Ryan Wessel worked on Dataminr’s mobile team from 2020 to 2025, first implementing architectural simplification directly, then serving as tech lead and team manager. He played a major role in architectural direction and team goals, working alongside the mobile engineering team.",
    chapters: [],
    note: "Professional work undertaken as a Dataminr employee, not a Wessel Studios client engagement. This case study describes Ryan’s contribution to a team effort.",
    featured: true,
  },
  {
    slug: "runtime-leadership", name: "Runtime Leadership", category: "Owned venture · Publication", kind: "ventures",
    period: { start: 2026, end: "present" },
    tools: ["Illustrator", "Substack"],
    headline: "Engineering leadership.\nIn production.",
    summary: "Practical systems for engineers leading complex work and managers building reliable teams.",
    color: "#020b1b", ink: "#f4f4f6", accent: "#39f5aa",
    image: "/images/runtime.webp", imageAlt: "Runtime Leadership geometric circuit mark and wordmark",
    disciplines: ["Brand design", "Content marketing"], role: "An independently developed Wessel Studios content brand.",
    chapters: [
      { title: "A new chapter for technical people.", body: "Moving from individual contributor to engineering leader changes the work. Runtime Leadership explores that transition, alongside the everyday practice of engineering management and technical leadership." },
      { title: "A technical identity.\nA human subject.", body: "The identity brings a circuit-like geometric mark together with a direct typographic voice. Bright green against an inky background gives the publication a recognizable visual language.", points: ["Engineering leadership", "Career development", "Management in practice"] },
      { title: "Built to keep learning.", body: "The publication is an ongoing owned venture: a place to develop ideas, share practical perspectives, and build an audience around the craft of leadership." }
    ],
    url: "https://runtimeleadership.substack.com", featured: true,
  },
  {
    slug: "cascade", name: "Cascade! Puzzles", category: "Upcoming venture · iOS word game", kind: "ventures",
    period: { start: 2026, end: "present" },
    tools: ["Swift", "iOS"],
    headline: "An original word game.\nTaking shape on iOS.",
    summary: "Cascade! Puzzles is an original word-guessing game in development at Wessel Studios. Each guess plays across multiple boards, and every solve adds another word to juggle.",
    color: "#F7F2E6", ink: "#0E4B4A", accent: "#5B0F4A",
    image: "/images/cascade-store-header.webp", imageAlt: "CASCADE! in eight colorful word tiles, framed by circles and the line Solve a word. Grow the puzzle.",
    disciplines: ["Product strategy", "Brand design", "Mobile development"],
    role: "An original Wessel Studios game, bringing together game design, visual identity, and iOS development.",
    chapters: [],
    note: "Cascade! Puzzles is in development for iOS, with the App Store title Cascade! Daily Puzzles. Public launch details are still to come.",
    featured: true,
  },
  {
    slug: "bizrate", name: "Bizrate", category: "Professional work · Ecommerce", kind: "work",
    period: { start: 2017, end: 2018 },
    tools: ["React", "Redux", "Google Analytics"],
    headline: "Same experience.\nA faster path to purchase.",
    summary: "Rebuilding a legacy ecommerce experience to turn faster mobile performance into higher conversion.",
    color: "#F0F4FA", ink: "#132F69", accent: "#006BB4",
    image: "/images/bizrate.webp", imageAlt: "Bizrate wordmark with blue flag",
    disciplines: ["Web development", "Product strategy"],
    role: "Ryan led the complete React and Redux rewrite, building and testing the application over a couple of months while preserving pixel-perfect visual parity and improving Google Analytics tracking.",
    chapters: [
      { title: "Find the next source of growth.", body: "After years of creative testing, mobile performance offered a larger opportunity. The legacy application was slow and difficult for the development team to change." },
      { title: "Rebuild the foundation.", body: "A lean React and Redux application preserved the existing experience while removing unnecessary legacy functionality and improving ecommerce and page tracking." },
      { title: "Measure the difference.", body: "A/B routing between the legacy and new applications showed a one-percentage-point conversion improvement. Annualizing that lift produced an estimated revenue impact in the millions." },
    ],
    featured: true,
  },
  {
    slug: "job-site-gems", name: "Job Site Gems", category: "Project · Identity & web", kind: "work",
    period: { start: 2024 },
    tools: ["Shopify", "Illustrator"],
    headline: "Leftover materials.\nNew possibilities.",
    summary: "Exploring a marketplace for construction materials with more life left in them.",
    color: "#175e62", ink: "#faf6e9", accent: "#c9ded2",
    image: "/images/job-site-gems.webp", imageAlt: "Job Site Gems house and diamond identity on teal",
    disciplines: ["Product strategy", "Brand design", "Web design", "Web development"], role: "Entrepreneurial concept, identity design, and Shopify storefront development.",
    chapters: [
      { title: "Value left on the job site.", body: "Materials can be left over from construction or become unsuitable for a particular job. Job Site Gems explored connecting those goods with buyers looking for useful materials at accessible prices." },
      { title: "A home for hidden value.", body: "The visual identity combines the outline of a house with a gem. A deep teal and warm cream palette creates a simple, approachable foundation for the marketplace." },
      { title: "From concept to storefront.", body: "Ryan developed a Shopify storefront alongside the identity. The broader business did not officially launch; this project represents venture exploration and storefront design." }
    ],
    note: "Logo design and setup of a Shopify storefront. The marketplace did not launch.", featured: false,
  },
  {
    slug: "pebblepost", name: "PebblePost", category: "Professional work · Enterprise software", kind: "work",
    period: { start: 2018, end: 2020 },
    tools: ["React", "TypeScript"],
    headline: "Complex campaigns.\nClearer experiences.",
    summary: "Rebuilding an enterprise platform for the people behind programmatic direct mail.",
    color: "#eff0fa", ink: "#171735", accent: "#2323d7",
    image: "/images/pebblepost-logo.png", imageAlt: "Historical PebblePost wordmark with blue arrow",
    disciplines: ["Web development"], role: "Ryan contributed alongside other engineers to the enterprise platform and creative editors, collaborated with the UX designer on a component library, and built performance dashboards.",
    chapters: [
      { title: "Making complexity manageable.", body: "Programmatic direct mail brings together brands, campaigns, creative assets, and performance data. Ryan rebuilt PebblePost’s enterprise ad management platform in React and Redux to support the startup’s next phase." },
      { title: "One system.\nMore consistent experiences.", body: "Introducing a design system established shared interface patterns across the platform. The work brought consistency to experiences used to administer campaigns and manage creative assets.", points: ["Campaign administration", "Creative management", "Shared interface patterns"] },
      { title: "Making performance visible.", body: "Ryan built a data visualization dashboard so brand and campaign performance could be reviewed more easily. The work connected the platform’s operational tools with a clearer view of campaign results." }
    ],
    note: "PebblePost rebranded as Verastance in 2026. This case study describes historical work at PebblePost. Diagrams explain capabilities; they are not historical product screenshots.", url: "https://www.verastance.com/", featured: true,
  },
  {
    slug: "truebadore", name: "Truebadore", category: "Client collaboration · Web & identity", kind: "work",
    period: { start: 2014 },
    tools: ["WordPress", "Illustrator"],
    headline: "A clearer presence.\nAn adventurous spirit.",
    summary: "Helping a health-technology digital services business bring its identity to the web.",
    color: "#f7e9d8", ink: "#70341d", accent: "#df6328",
    image: "/images/truebadore-logo.webp", imageAlt: "Truebadore airplane and orange cloud logo",
    disciplines: ["Brand design", "Web design"], role: "Ryan collaborated with the company’s founder on website redesign and visual presentation.",
    chapters: [
      { title: "Bringing the business into focus.", body: "The redesign set out to modernize Truebadore’s online presence and communicate its digital development services in the health technology space." },
      { title: "Exploring a visual direction.", body: "The available project artifacts span identity exploration and website layout studies. The airplane and cloud mark brings a playful, adventurous character to the work." },
      { title: "Connecting identity and experience.", body: "The website work focused on visual cohesion, service presentation, and communicating the company’s brand through its digital presence. Historical design studies will provide further context as the archive is assembled." }
    ],
    note: "Selected historical identity artifact. Website explorations are not presented as verified final production screens.", featured: true,
  },
  {
    slug: "compelling-priorities", name: "Compelling Priorities", category: "Agency experience · Rebranding", kind: "work",
    period: { start: 2015 },
    tools: ["Illustrator"],
    headline: "A fresh identity.\nA digital-first outlook.",
    summary: "Giving an agency’s focus on ideas a recognizable visual expression.",
    color: "#212121", ink: "#ffffff", accent: "#ff9600",
    image: "/images/compelling.webp", imageAlt: "Compelling Priorities orange and white lightbulb identity",
    disciplines: ["Brand design"], role: "As part of the agency after college, Ryan helped drive the rebranding effort.",
    chapters: [
      { title: "Expressing the agency’s focus.", body: "The rebrand sought a more digital-friendly presence and a visual connection to the agency’s emphasis on idea generation." },
      { title: "An idea takes shape.", body: "The lightbulb motif replaced the earlier monogram with a symbol of thinking, innovation, and possibility." },
      { title: "The adopted identity.", body: "The agency adopted the orange-and-white lightbulb identity through a collaborative rebranding effort that Ryan helped drive." }
    ], featured: true,
  },
  {
    slug: "fairfield-mirror", name: "The Fairfield Mirror", category: "Publishing · Platform modernization", kind: "work",
    period: { start: 2015 },
    tools: ["WordPress", "Illustrator"],
    headline: "A living publication.\nA history preserved.",
    summary: "Modernizing a student newspaper’s digital platform while preserving its archive.",
    color: "#f3eee7", ink: "#342c2b", accent: "#db123b",
    disciplines: ["Web design", "Web development"], role: "Ryan’s work on the Fairfield University student newspaper’s digital publishing experience.",
    chapters: [
      { title: "Protect the past.\nPrepare for what’s next.", body: "Modernizing a publication means carrying its history forward. The work included WordPress upgrades and migration of historical articles into the modernized platform." },
      { title: "An editorial structure for every screen.", body: "A responsive redesign addressed mobile usability, homepage information architecture, and the hierarchy of editorial content." },
      { title: "Put publishing in the newsroom’s hands.", body: "The platform supported student journalists publishing independently, with an improved workflow and clearer homepage structure.", points: ["Historical content migrated", "Responsive digital experience", "Self-service publishing"] }
    ],
    note: "The publication has since been redesigned. This page uses explanatory typography and diagrams rather than current-site screenshots.", url: "https://fairfieldmirror.com/", featured: true,
  },
  {
    slug: "jj-rich", name: "JJ Rich", category: "Music · Brand exploration", kind: "work",
    period: { start: 2018 },
    tools: ["Illustrator"],
    headline: "Finding the sound.\nShaping the look.",
    summary: "Exploring a visual aesthetic for a musician’s identity.",
    color: "#daf2f0", ink: "#154c50", accent: "#b4428c",
    image: "/images/jj-rich.webp", imageAlt: "JJ Rich turquoise and pink typographic identity with a yellow gem",
    disciplines: ["Brand design"], role: "Visual exploration to identify a desired aesthetic for a musician project.",
    chapters: [
      { title: "An identity with personality.", body: "The project explored branding aesthetics for JJ Rich. The selected direction pairs bold turquoise lettering with dimensional pink forms and a small gem detail." },
      { title: "Room to experiment.", body: "The archive includes alternate visual approaches. This selection presents the typographic direction as a branding exploration, rather than implying a completed rollout." }
    ], featured: false,
  },
];

export const getProject = (slug: string) => projects.find(p => p.slug === slug);

export function projectDate(project: Project) {
  const period = project.period;
  if (!period) return "";
  return period.end && period.end !== period.start ? `${period.start} to ${period.end}` : String(period.start);
}

export function getProjects(kind: Project["kind"]) {
  const latestYear = (p: Project) => p.period?.end === "present" ? Infinity : p.period?.end ?? p.period?.start ?? -Infinity;
  return projects.filter(p => p.kind === kind).sort((a,b) =>
    latestYear(b) - latestYear(a) ||
    (b.period?.start ?? -Infinity) - (a.period?.start ?? -Infinity) ||
    a.name.localeCompare(b.name)
  );
}
