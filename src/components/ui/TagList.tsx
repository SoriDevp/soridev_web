import { TechTag } from "@/components/ui/TechTag";

interface TagListProps {
  tags: string[];
}

/** Lista de etiquetas tecnológicas o de dominio con iconos cuando existen. */
export function TagList({ tags }: TagListProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <TechTag key={tag} tag={tag} />
      ))}
    </div>
  );
}
