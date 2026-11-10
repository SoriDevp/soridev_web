interface PageContainerProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

/** Contenedor fluido de ancho completo con márgenes laterales proporcionales. */
export function PageContainer({ children, className = "" }: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 ${className}`.trim()}
    >
      {children}
    </div>
  );
}

