import type { StaticImageData } from "next/image";

/** Mesma imagem em várias larguras, da menor para a maior. */
export type Versoes = { avif: StaticImageData[]; webp: StaticImageData[] };

/**
 * A largura vem sempre do WebP: o Next não lê as dimensões de AVIF e informa
 * 100x100, o que faria o navegador escolher sempre a menor versão.
 */
const srcSet = (versoes: Versoes, formato: keyof Versoes) =>
  versoes[formato]
    .map((imagem, i) => `${imagem.src} ${versoes.webp[i].width}w`)
    .join(", ");

/**
 * Imagem já comprimida e servida como arquivo com hash (cache imutável).
 * O navegador baixa um único arquivo: o formato e a largura que ele precisa.
 */
export function Foto({
  versoes,
  celular,
  sizes,
  alt,
  className,
  prioridade = false,
}: {
  versoes: Versoes;
  /** Recorte usado em telas de até 1000px. */
  celular?: Versoes;
  sizes: string;
  alt: string;
  className?: string;
  prioridade?: boolean;
}) {
  const reserva = versoes.webp[versoes.webp.length - 1];
  return (
    <picture>
      {celular && (
        <>
          <source
            media="(max-width: 1000px)"
            type="image/avif"
            srcSet={srcSet(celular, "avif")}
            sizes="100vw"
          />
          <source
            media="(max-width: 1000px)"
            srcSet={srcSet(celular, "webp")}
            sizes="100vw"
          />
        </>
      )}
      <source type="image/avif" srcSet={srcSet(versoes, "avif")} sizes={sizes} />
      <img
        src={reserva.src}
        srcSet={srcSet(versoes, "webp")}
        sizes={sizes}
        width={reserva.width}
        height={reserva.height}
        alt={alt}
        className={className}
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
