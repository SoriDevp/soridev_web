import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectComponentsSection } from "@/components/projects/ProjectComponentsSection";
import { ProjectDetailHero } from "@/components/projects/ProjectDetailHero";
import { ProjectOverviewSection } from "@/components/projects/ProjectOverviewSection";
import { getAllProjectIds, getProjectById } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

/** Genera rutas estáticas para cada proyecto del catálogo. */
export const dynamic = "force-static";

/** Registra las rutas `/proyectos/[id]` en el build estático. */
export function generateStaticParams() {
  return getAllProjectIds().map((id) => ({ id }));
}

/** Metadatos dinámicos según el proyecto seleccionado. */
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.description,
  };
}

/** Detalle de un proyecto con todos sus subcomponentes. */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <PageShell>
      <ProjectDetailHero project={project} />
      <ProjectOverviewSection project={project} />
      <ProjectComponentsSection project={project} />
    </PageShell>
  );
}
