import { render } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it } from "vitest";

import { SimuladorHost } from "./SimuladorHost";

/** Tela que renderiza de novo sem mudar o simulador (como na renovação da sessão). */
function Tela({ hostRef, n }: { hostRef: React.RefObject<HTMLDivElement | null>; n: number }) {
  const [x] = useState(0);
  return (
    <>
      <nav data-n={n + x}>conta</nav>
      <SimuladorHost hostRef={hostRef} />
    </>
  );
}

describe("SimuladorHost", () => {
  it("não reescreve o que o engine montou quando a tela renderiza de novo", () => {
    const ref = createRef<HTMLDivElement>();
    const { rerender } = render(<Tela hostRef={ref} n={1} />);
    const nome = ref.current!.querySelector<HTMLInputElement>("#nome")!;
    nome.value = "Bruno";
    const grid = ref.current!.querySelector("#goGrid")!;
    grid.innerHTML = "<div>painel</div>";

    rerender(<Tela hostRef={ref} n={2} />);
    rerender(<Tela hostRef={ref} n={3} />);

    expect(ref.current!.querySelector("#nome")).toBe(nome);
    expect(nome.value).toBe("Bruno");
    expect(ref.current!.querySelector("#goGrid")!.textContent).toBe("painel");
  });
});
