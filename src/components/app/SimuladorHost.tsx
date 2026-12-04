import { memo, type Ref } from "react";

import { SIMULADOR_MARKUP } from "@/simulador/markup";

/* Objeto fixo: no React 19 um `{ __html }` novo a cada render reescreve o innerHTML da div e apaga
 * o que o engine montou (nome, núcleo, avatar, painéis). Acontecia quando a sessão do Supabase era
 * renovada (token de hora em hora, ou outra aba do Cap!GO abrindo) e a tela renderizava de novo. */
const SIMULADOR_HTML = { __html: SIMULADOR_MARKUP };

/** Div onde o engine monta o simulador. Depois de montada, o React não mexe mais nela. */
export const SimuladorHost = memo(function SimuladorHost({
  hostRef,
}: {
  hostRef: Ref<HTMLDivElement>;
}) {
  return <div ref={hostRef} dangerouslySetInnerHTML={SIMULADOR_HTML} />;
});
