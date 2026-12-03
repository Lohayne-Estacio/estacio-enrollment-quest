import { capivaraUrl, ehCapivara } from "@/simulador/capivaras";

/** Iniciais do nome (até 2 letras), como no simulador. */
const iniciais = (nome: string) =>
  nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/** Conteúdo do círculo de avatar: capivara, emoji escolhido ou iniciais (a foto vai por `foto`). */
export function AvatarConteudo({ emoji, nome }: { emoji: string | null; nome: string }) {
  if (ehCapivara(emoji)) return <img className="capav" src={capivaraUrl(emoji)} alt="" />;
  if (emoji && emoji !== "ini" && emoji !== "foto") return <>{emoji}</>;
  return <>{iniciais(nome) || "🦫"}</>;
}

/** Círculo de avatar das telas de painel (equipe). */
export function Avatar({
  emoji,
  nome,
  foto,
  className = "ax-av",
}: {
  emoji: string | null;
  nome: string;
  /** URL assinada da foto, quando a pessoa usa foto e ela pode ser lida. */
  foto?: string | null | undefined;
  className?: string;
}) {
  if (foto)
    return <span className={className} style={{ backgroundImage: `url(${foto})` }} aria-hidden />;
  const ini = !ehCapivara(emoji) && (!emoji || emoji === "ini" || emoji === "foto");
  return (
    <span className={ini ? `${className} ini` : className} aria-hidden>
      <AvatarConteudo emoji={emoji} nome={nome} />
    </span>
  );
}
