import { describe, expect, it } from "vitest";

import { CAPIVARAS, IDS_CAPIVARA, capivaraImg, capivaraUrl, ehCapivara } from "./capivaras";

describe("avatares de capivara", () => {
  it("tem 6 capivaras com nome e SVG válido", () => {
    expect(IDS_CAPIVARA).toHaveLength(6);
    const parser = new DOMParser();
    for (const id of IDS_CAPIVARA) {
      const c = CAPIVARAS[id]!;
      expect(c.nome).toMatch(/^Capivara /);
      const doc = parser.parseFromString(c.svg, "image/svg+xml");
      expect(doc.querySelector("parsererror")).toBeNull();
      expect(doc.documentElement.tagName).toBe("svg");
    }
  });

  it("reconhece só ids de capivara (emojis e iniciais continuam como texto)", () => {
    expect(ehCapivara("cap-zen")).toBe(true);
    expect(ehCapivara("🦫")).toBe(false);
    expect(ehCapivara("ini")).toBe(false);
    expect(ehCapivara(null)).toBe(false);
  });

  it("gera <img> com data URI e texto alternativo", () => {
    expect(capivaraUrl("cap-rei")).toMatch(/^data:image\/svg\+xml;charset=utf-8,%3Csvg/);
    expect(capivaraImg("cap-rei")).toContain('alt="Capivara rainha"');
    expect(capivaraImg("cap-rei")).toContain('class="capav"');
  });
});
