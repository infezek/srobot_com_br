import type { StaticImageData } from "next/image";

/** SVG servido como arquivo com hash (cache imutável), fora do HTML. */
export function Ilustracao({
  src,
  alt,
  className,
  prioridade = false,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  prioridade?: boolean;
}) {
  return (
    // SVG já é leve: o otimizador do next/image só somaria JavaScript.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src.src}
      width={src.width}
      height={src.height}
      alt={alt}
      className={className}
      loading={prioridade ? "eager" : "lazy"}
      fetchPriority={prioridade ? "high" : undefined}
      decoding="async"
    />
  );
}
