import { AboutSection } from "@/components/profile/AboutSection";
import { EducationSection } from "@/components/profile/EducationSection";
import { ExperienceSection } from "@/components/profile/ExperienceSection";
import { HomeHero } from "@/components/profile/HomeHero";
import { SolarToSoftwareCircuit } from "@/components/profile/SolarToSoftwareCircuit";
import { PageShell } from "@/components/layout/PageShell";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

/** Home estática centrada en el perfil profesional, experiencia y formación. */
export const dynamic = "force-static";

/** Portada enfocada en el perfil personal con circuito continuo de fondo y acceso al catálogo en `/proyectos`. */
export default function Home() {
  return (
    <PageShell backdrop={null}>
      <div className="relative">
        <SolarToSoftwareCircuit />
        <div className="relative z-10 pb-20">
          <HomeHero />
          <ScrollReveal>
            <AboutSection headingLevel="h2" showHeadline={false} />
          </ScrollReveal>
          <ScrollReveal>
            <ExperienceSection headingLevel="h2" />
          </ScrollReveal>
          <ScrollReveal>
            <EducationSection headingLevel="h2" />
          </ScrollReveal>
        </div>
      </div>
    </PageShell>
  );
}
