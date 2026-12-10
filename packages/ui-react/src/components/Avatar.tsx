export interface AvatarProps {
  src?: string;
  alt: string;
  fallback: string;
  className?: string;
}

export function Avatar({ src, alt, fallback, className }: AvatarProps) {
  return (
    <span className={`avatar ${className ?? ""}`.trim()}>
      {src ? <img src={src} alt={alt} /> : <span aria-label={alt}>{fallback}</span>}
    </span>
  );
}
