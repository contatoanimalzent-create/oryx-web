import { cn } from "@/lib/utils";

/**
 * Logo ORYX: a palavra com o corte vermelho no X.
 *
 * Tamanhos pela altura da arte: sm 18px / md 22px / lg 30px.
 * `tone="claro"` usa as letras claras, para fundo escuro.
 */
const ASPECT = 3480 / 608;

export function Logo({
  className,
  size = "md",
  tone = "escuro",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "escuro" | "claro";
}) {
  const height = { sm: 18, md: 22, lg: 30 }[size];
  const src =
    tone === "claro" ? "/brand/oryx-wordmark-claro.svg" : "/brand/oryx-wordmark.svg";

  return (
    // SVG estático e leve: <img> direto, sem passar pelo otimizador.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="ORYX"
      width={Math.round(height * ASPECT)}
      height={height}
      decoding="async"
      className={cn("inline-block shrink-0 select-none", className)}
    />
  );
}
