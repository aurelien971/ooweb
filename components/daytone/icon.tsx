// One of the drawings in components/sprite.tsx
export function Icon({ id, className }: { id: string; className?: string }) {
  return <svg className={className ? `icon ${className}` : "icon"} aria-hidden="true"><use href={`#${id}`} /></svg>;
}
