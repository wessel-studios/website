import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { ProjectPage } from "@/components/project-page";
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(p => ({ kind: p.kind, slug: p.slug })); }
type Props = { params: Promise<{ kind: string; slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { kind, slug } = await params;
  const p = projects.find(p => p.slug === slug && p.kind === kind);
  return p ? { title: p.name, description: p.summary, alternates: { canonical: `/${kind}/${slug}` } } : {};
}
export default async function Detail({ params }: Props) {
  const { kind, slug } = await params;
  const p = projects.find(p => p.slug === slug && p.kind === kind);
  if (!p) notFound();
  return <ProjectPage project={p} />;
}
