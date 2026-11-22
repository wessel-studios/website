export const principles = [
  { title: "Stay curious. Have fun.", body: "Follow the questions that spark something. Make room to experiment, enjoy the process, and discover possibilities you couldn’t have planned." },
  { title: "Try it. Learn. Try again.", body: "Ideas get clearer when you put them into practice. Build, experiment, and see what you learn. Sometimes you improve the draft. Sometimes you start fresh. Either way, you bring that experience with you." },
];
export const palette = [
  { name: "Beet", hex: "#58013B", role: "Our signature. Wordmarks, headlines, and defining brand moments.", ink: "#F7F2E6" },
  { name: "Deep teal", hex: "#0E4B4A", role: "A grounding counterpoint. Text, deep surfaces, and supporting identity.", ink: "#F7F2E6" },
  { name: "Forest green", hex: "#1F5D3A", role: "Rich organic depth. Supporting fields and layered compositions.", ink: "#F7F2E6" },
  { name: "Eucalyptus", hex: "#A8C7B0", role: "An airy organic accent. Soft surfaces and translucent layers.", ink: "#58013B" },
  { name: "Dusty blue", hex: "#315E73", role: "A cool counterpoint. Geometric fields and supporting surfaces.", ink: "#F7F2E6" },
  { name: "Parchment", hex: "#F7F2E6", role: "Room to breathe. The light foundation of the identity.", ink: "#58013B" },
];
export const logoFormats = [
  { id: "StackedWordmark", label: "Stacked wordmark" },
  { id: "HorizontalWordmark", label: "Horizontal wordmark" },
  { id: "WS Monogram", label: "WS monogram" },
];
export const logoTreatments = [
  { id: "01", label: "Beet on parchment" },
  { id: "02", label: "Parchment on beet" },
  { id: "03", label: "Transparent beet" },
];
export function logoFileVariant(format: string, treatment: string) {
  if (format === "WS Monogram" && treatment !== "03") return treatment === "01" ? "02" : "01";
  return treatment;
}
