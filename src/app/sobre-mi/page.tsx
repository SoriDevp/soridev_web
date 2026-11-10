import { AboutSection } from "@/components/profile/AboutSection";
import { EducationSection } from "@/components/profile/EducationSection";
import { ExperienceSection } from "@/components/profile/ExperienceSection";
import { PageShell } from "@/components/layout/PageShell";

/** Sección «Sobre mí» como ruta propia (recargable en hosting estático). */
export const dynamic = "force-static";

/** Página `/sobre-mi`. */
export default function AboutPage() {
  return (
    <PageShell>
      <AboutSection headingLevel="h1" />
      <ExperienceSection headingLevel="h2" />
      <EducationSection headingLevel="h2" />
    </PageShell>
  );
}
