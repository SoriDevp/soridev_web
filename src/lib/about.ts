/** Titular de especialidad bajo el nombre en «Sobre mí» y portada. */
export const aboutHeadline =
  "Desarrollador de Software Multiplataforma y Web";

/** Nombre mostrado en la sección personal (marca comercial en cabecera: SoriDev). */
export const aboutName = "Esteban Calo";

/** Párrafo de bienvenida en el hero de portada, separado de los metadatos SEO. */
export const aboutHeroIntro =
  "Hola, soy Esteban. En este espacio muestro cómo construyo aplicaciones web, móviles y APIs —con Java, Spring, React y TypeScript—, sumando la disciplina técnica de mi etapa en industria y energía.";

/** Párrafos de la narrativa profesional (perfil personal sin detalle de proyectos). */
export const aboutParagraphs = [
  "Soy Esteban Calo, estudiante de 2º de Desarrollo de Aplicaciones Multiplataforma (DAM) en el I.E.S. Chan do Monte, con formación previa en electricidad, electrónica y energías renovables. Combino el desarrollo de software con experiencia real en diagnóstico técnico, mantenimiento y procesos operativos.",
  "Actualmente realizo prácticas de desarrollo en SIGA98, participando en aplicaciones y soluciones digitales orientadas a gestión administrativa con frontend, backend, bases de datos y APIs.",
  "Trabajo en el desarrollo completo de aplicaciones —interfaces web y móviles, APIs, modelado de datos y automatización de procesos— y aporto una ventaja adicional cuando el proyecto requiere integrarse con dispositivos, telemetría o entornos industriales y energéticos.",
  "Busco seguir creciendo en equipos de producto o ingeniería donde pueda aportar código mantenible, criterio de diagnóstico y capacidad para aprender con rapidez nuevas herramientas.",
];

/** Clave tipada de icono vectorial para cada pilar de filosofía. */
export type PhilosophyIcon = "challenge" | "growth" | "diagnostics" | "integrity";

/** Pilar de la filosofía de trabajo mostrado en tarjetas. */
export interface PhilosophyPillar {
  icon: PhilosophyIcon;
  title: string;
  description: string;
}

/** Cita principal que abre el bloque «Mi filosofía de trabajo». */
export const aboutPhilosophyQuote =
  "No finjo saberlo todo: pregunto lo necesario, estudio lo que falta y respondo con trabajo que se pueda comprobar.";

/** Bloque «Mi filosofía de trabajo». */
export const aboutPhilosophy: PhilosophyPillar[] = [
  {
    icon: "challenge",
    title: "Mentalidad ante el desafío",
    description:
      "No me asustan los retos técnicos. Enfrentarme a un nuevo lenguaje, framework o entorno no supone una barrera, sino un objetivo claro que abordo con motivación y rigor.",
  },
  {
    icon: "growth",
    title: "Aprendizaje y adaptación",
    description:
      "Me adapto rápido a nuevas herramientas y metodologías. Compenso la etapa inicial en software con evolución continua, práctica constante y exigencia técnica.",
  },
  {
    icon: "diagnostics",
    title: "Diagnóstico metódico",
    description:
      "Ante un fallo complejo aplico la lógica analítica heredada del sector eléctrico: aislar el problema paso a paso y descartar variables de forma ordenada entre hardware y software.",
  },
  {
    icon: "integrity",
    title: "Perseverancia e integridad",
    description:
      "No doy un problema por cerrado hasta encontrar una solución limpia y verificable. Defiendo un perfil honesto, realista y orientado a aportar valor real al equipo.",
  },
];

/** Entrada académica o de formación complementaria. */
export interface EducationEntry {
  readonly title: string;
  readonly institution: string;
  readonly period: string;
  readonly area: string;
  readonly inProgress?: boolean;
}

/** Entrada de trayectoria laboral o prácticas profesionales. */
export interface ExperienceEntry {
  readonly role: string;
  readonly company: string;
  readonly location?: string;
  readonly period: string;
  readonly summary: string;
  readonly highlights?: readonly string[];
  readonly current?: boolean;
}

/** Cita de apertura del bloque «Experiencia profesional». */
export const aboutExperienceQuote =
  "Cada etapa me enseñó lo mismo con herramientas distintas: escuchar al equipo, asumir responsabilidad y dejar las cosas funcionando.";

/** Experiencia profesional y prácticas. */
export const aboutExperience: readonly ExperienceEntry[] = [
  {
    role: "Desarrollador en prácticas (DAM)",
    company: "SIGA98",
    period: "Actualidad · 2026",
    summary:
      "Prácticas en empresa especializada en el desarrollo de software y soluciones digitales para gestorías administrativas.",
    highlights: [
      "Desarrollo de una aplicación de gestión de incidencias con backend en Java / Spring y frontend en React",
      "Trabajo práctico con APIs, bases de datos relacionales y soluciones digitales orientadas a gestión administrativa",
    ],
    current: true,
  },
  {
    role: "Supervisor eléctrico",
    company: "Norvento",
    period: "2021 – 2025",
    summary:
      "Equipo técnico en instalaciones de energías renovables realizando supervisión, mantenimiento preventivo y diagnóstico de anomalías eléctricas bajo estándares de seguridad.",
    highlights: [
      "Aislamiento sistemático de incidencias en campo e infraestructura de planta",
      "Aplicación autónoma de lógica de programación para optimizar procedimientos técnicos",
    ],
  },
  {
    role: "Emprendedor Tecnológico",
    company: "Importadora Necalva",
    location: "Bolivia",
    period: "2015 – 2019",
    summary:
      "Iniciativa propia centrada en un sistema de identificación de mascotas, abarcando definición de producto, comercialización y sistema web de gestión.",
    highlights: [
      "Desarrollo del sistema web de registro e identificación",
      "Visión completa de producto, operación y contacto con usuario final",
    ],
  },
  {
    role: "Técnico electricista",
    company: "Inelsa",
    location: "Internacional",
    period: "2011 – 2015",
    summary:
      "Construcción de huertos solares fotovoltaicos en proyectos internacionales por Europa, Norte de África y Latinoamérica (Italia, Alemania, Marruecos, Chile y México).",
    highlights: [
      "Despliegues en campo en plantas fotovoltaicas con equipos y normativas internacionales",
      "Experiencia directa en instalaciones solares, cuadros y aparamenta eléctrica",
    ],
  },
];

/** Cita de apertura del bloque «Formación». */
export const aboutEducationQuote =
  "La mejor formación es la que enseña a pensar por uno mismo y a no quedarse quieto cuando aparece algo nuevo.";

/** Formación reglada oficial. */
export const aboutEducation: readonly EducationEntry[] = [
  {
    title: "Ciclo Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)",
    institution: "I.E.S. Chan do Monte",
    period: "En curso – 2026",
    area: "Desarrollo de software",
    inProgress: true,
  },
  {
    title: "Ciclo Superior en Energías Renovables",
    institution: "C.I.F.P. Valentín Paz Andrade",
    period: "2019 – 2021",
    area: "Energía e instalaciones",
  },
  {
    title: "Ciclo Medio en Equipos Electrónicos de Consumo",
    institution: "I.E.S. Francisco Asorey",
    period: "2009 – 2011",
    area: "Electrónica y hardware",
  },
];

/** Formación complementaria y especialización. */
export const aboutCourses: readonly EducationEntry[] = [
  {
    title: "React + Next.js",
    institution: "Udemy",
    period: "2025",
    area: "Frontend y SSR/SSG",
  },
  {
    title: "JavaScript Moderno",
    institution: "Udemy",
    period: "2025",
    area: "Lenguaje y web",
  },
];

/** Enlaces de llamada a la acción en «Sobre mí». */
export const aboutCtas = {
  cv: {
    label: "Descargar currículum",
    href: "/cv/CV-Esteban_Calo.pdf",
    fileName: "CV-Esteban_Calo.pdf",
  },
  github: {
    label: "Ver perfil en GitHub",
    href: "https://github.com/SoriDevp",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/estebancalo",
  },
} as const;

/** Cita de apertura del bloque «Stack y herramientas principales». */
export const aboutStackQuote =
  "Aquí está lo que ya he usado en proyectos reales; si tu equipo trabaja con otra herramienta, tengo base para ponerme al día rápido.";

/** Grupo temático de tecnologías mostradas en «Sobre mí». */
export interface TechStackGroup {
  readonly label: string;
  readonly tags: readonly string[];
}

/**
 * Stack tecnológico principal mostrado en «Sobre mí», agrupado para evitar listas planas extensas.
 * Solo incluir etiquetas con icono en `tech-icons.ts` o añadir el SVG a `O:\Soriyama.dev\Icons`.
 */
export const aboutTechStackGroups: readonly TechStackGroup[] = [
  {
    label: "Uso en proyectos",
    tags: [
      "Java",
      "Spring",
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "NestJS",
      "SQL",
      "Android",
    ],
  },
  {
    label: "Base y entorno",
    tags: ["C++", "Docker", "Linux", "Git"],
  },
];
