import { PageShell } from "@/components/layout/PageShell";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

/** Listado de proyectos como ruta propia (recargable en hosting estático). */
export const dynamic = "force-static";

/** Página `/proyectos`. */
export default function ProjectsPage() {
  return (
    <PageShell>
      <ProjectGrid headingLevel="h1" showIntro enableFilters />
    </PageShell>
  );
}
