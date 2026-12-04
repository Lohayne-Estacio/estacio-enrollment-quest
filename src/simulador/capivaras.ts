/* Avatares de capivara do Cap!GO: desenhos próprios em SVG, no estilo chapado dos emojis de bicho
 * (rosto de frente, cores lisas com leve degradê). Ficam em profiles.avatar_emoji pelo id ("cap-zen" etc.). */

const PELO = "#A86F3F",
  PELO_ESC = "#8A5A32",
  ORELHA = "#6B4426",
  FOCINHO = "#C08B5A",
  OLHO = "#2B1A10",
  NARINA = "#4A2C17",
  BOCA = "#5A3820",
  BOCHECHA = "#F29A8E";

/** Rosto base. `olhos` e `boca` podem ser trocados; `antes` fica atrás da cabeça e `depois` na frente. */
function rosto({
  olhos,
  boca,
  antes = "",
  depois = "",
}: {
  olhos?: string;
  boca?: string;
  antes?: string;
  depois?: string;
}) {
  const olhosPadrao = `<ellipse cx="43" cy="54" rx="5.8" ry="6.4" fill="${OLHO}"/><ellipse cx="85" cy="54" rx="5.8" ry="6.4" fill="${OLHO}"/><circle cx="45" cy="51.6" r="2.1" fill="#fff"/><circle cx="87" cy="51.6" r="2.1" fill="#fff"/><path d="M36 48.5q7-4.5 14 0M78 48.5q7-4.5 14 0" fill="none" stroke="${PELO_ESC}" stroke-width="2.6" stroke-linecap="round"/>`;
  const bocaPadrao = `<path d="M64 88.5v3.5M56 93.5q4 4 8 0q4 4 8 0" fill="none" stroke="${BOCA}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="6 2 116 116"><defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C38A56"/><stop offset="1" stop-color="${PELO}"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2A06E"/><stop offset="1" stop-color="${FOCINHO}"/></linearGradient></defs>${antes}<ellipse cx="33" cy="31" rx="10" ry="9" fill="${PELO_ESC}"/><ellipse cx="95" cy="31" rx="10" ry="9" fill="${PELO_ESC}"/><ellipse cx="33.5" cy="32" rx="5" ry="4.4" fill="${ORELHA}"/><ellipse cx="94.5" cy="32" rx="5" ry="4.4" fill="${ORELHA}"/><path d="M47 23h34c17 0 25 11 25 27l2 42c0 15-12 25-27 25H47c-15 0-27-10-27-25l2-42c0-16 8-27 25-27z" fill="url(#p)"/><path d="M27 80c0-10 9-15 20-15h34c11 0 20 5 20 15v12c0 13-10 21-23 21H50c-13 0-23-8-23-21z" fill="url(#f)"/><path d="M58 32q6-6 12 0" fill="none" stroke="${PELO_ESC}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/><ellipse cx="33" cy="68" rx="6" ry="3.6" fill="${BOCHECHA}" opacity=".5"/><ellipse cx="95" cy="68" rx="6" ry="3.6" fill="${BOCHECHA}" opacity=".5"/><ellipse cx="55" cy="77" rx="3.6" ry="2.1" fill="${NARINA}" transform="rotate(28 55 77)"/><ellipse cx="73" cy="77" rx="3.6" ry="2.1" fill="${NARINA}" transform="rotate(-28 73 77)"/>${olhos ?? olhosPadrao}${boca ?? bocaPadrao}${depois}</svg>`;
}

const olhosFechados = `<path d="M37 55q6-5 12 0M79 55q6-5 12 0" fill="none" stroke="${OLHO}" stroke-width="3.2" stroke-linecap="round"/>`;

export const CAPIVARAS: Record<string, { nome: string; svg: string }> = {
  "cap-zen": {
    nome: "Capivara zen",
    svg: rosto({
      olhos: olhosFechados,
      depois: `<circle cx="64" cy="20" r="15" fill="#F7931E"/><circle cx="64" cy="20" r="15" fill="url(#lj)"/><defs><radialGradient id="lj" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFC45A"/><stop offset="1" stop-color="#F7931E" stop-opacity="0"/></radialGradient></defs><circle cx="58" cy="15" r="1.2" fill="#E07B10"/><circle cx="70" cy="22" r="1.2" fill="#E07B10"/><circle cx="62" cy="26" r="1.2" fill="#E07B10"/><path d="M64 6c3-5 10-6 14-3-3 5-9 6-14 3z" fill="#4CAF50"/><path d="M64 6v-2" stroke="#3B7D2E" stroke-width="2.4" stroke-linecap="round"/>`,
    }),
  },
  "cap-oculos": {
    nome: "Capivara estilosa",
    svg: rosto({
      olhos: `<path d="M30 54h68" stroke="#1C1D2B" stroke-width="3.5" stroke-linecap="round"/><path d="M29 53h29l-2 10c-1 6-6 9-12 9s-12-3-13-9z" fill="#1C1D2B"/><path d="M70 53h29l-2 10c-1 6-7 9-13 9s-11-3-12-9z" fill="#1C1D2B"/><path d="M35 57l7 9M44 56l5 6M76 57l7 9M85 56l5 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>`,
      boca: `<path d="M64 88v5M56 97q10 6 19-2" fill="none" stroke="${BOCA}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    }),
  },
  "cap-rei": {
    nome: "Capivara rainha",
    svg: rosto({
      depois: `<path d="M41 33l-4-24 14 11 13-15 13 15 14-11-4 24z" fill="#FFC83D"/><path d="M41 33l-1.4-8.6h48.8L87 33z" fill="#E9A81E"/><circle cx="64" cy="22" r="4" fill="#E2405A"/><circle cx="49" cy="26" r="2.8" fill="#1BAEBE"/><circle cx="79" cy="26" r="2.8" fill="#1BAEBE"/><circle cx="37" cy="9" r="2.6" fill="#FFC83D"/><circle cx="64" cy="5" r="2.6" fill="#FFC83D"/><circle cx="91" cy="9" r="2.6" fill="#FFC83D"/>`,
    }),
  },
  "cap-formanda": {
    nome: "Capivara formanda",
    svg: rosto({
      depois: `<path d="M44 26v8c0 4 9 7 20 7s20-3 20-7v-8z" fill="#1B1E3A"/><path d="M64 6l38 15-38 15-38-15z" fill="#262A4D" stroke="#8A93D6" stroke-width="1.6" stroke-linejoin="round"/><path d="M64 9l31 12-31 12-31-12z" fill="#323766"/><path d="M64 21l26 8v16" fill="none" stroke="#1BAEBE" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 44h8l-1 10h-6z" fill="#1BAEBE"/><circle cx="64" cy="21" r="2.8" fill="#1BAEBE"/>`,
    }),
  },
  "cap-headset": {
    nome: "Capivara consultora",
    svg: rosto({
      antes: `<path d="M18 62c0-30 20-48 46-48s46 18 46 48" fill="none" stroke="#8A93D6" stroke-width="9.5" stroke-linecap="round"/><path d="M18 62c0-30 20-48 46-48s46 18 46 48" fill="none" stroke="#262A4D" stroke-width="7" stroke-linecap="round"/>`,
      depois: `<rect x="10" y="54" width="16" height="26" rx="8" fill="#262A4D" stroke="#8A93D6" stroke-width="1.6"/><rect x="102" y="54" width="16" height="26" rx="8" fill="#262A4D" stroke="#8A93D6" stroke-width="1.6"/><rect x="13" y="58" width="6" height="18" rx="3" fill="#1BAEBE"/><path d="M18 78c0 18 10 25 26 25" fill="none" stroke="#262A4D" stroke-width="3.6" stroke-linecap="round"/><rect x="40" y="98" width="13" height="9" rx="4.5" fill="#1BAEBE"/>`,
    }),
  },
  "cap-grana": {
    nome: "Capivara milionária",
    svg: rosto({
      olhos: `<text x="45" y="69" text-anchor="middle" font-family="Arial Black,Arial,Helvetica,sans-serif" font-weight="900" font-size="25" fill="#1E9E4A">$</text><text x="83" y="69" text-anchor="middle" font-family="Arial Black,Arial,Helvetica,sans-serif" font-weight="900" font-size="25" fill="#1E9E4A">$</text>`,
      boca: `<path d="M53 92q11 15 22 0z" fill="#7A2E2E" stroke="${BOCA}" stroke-width="2.6" stroke-linejoin="round"/><path d="M57 97q7 6 14 0" fill="#F07A86"/>`,
      depois: `<circle cx="104" cy="104" r="12" fill="#FFC83D" stroke="#E9A81E" stroke-width="3"/><text x="104" y="110" text-anchor="middle" font-family="Arial Black,Arial,Helvetica,sans-serif" font-weight="900" font-size="15" fill="#B7791F">$</text>`,
    }),
  },
};

export const IDS_CAPIVARA = Object.keys(CAPIVARAS);

export const ehCapivara = (a: string | null | undefined): a is string => !!a && a in CAPIVARAS;

/** URL (data URI) do desenho, para <img src>. */
export const capivaraUrl = (id: string) =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(CAPIVARAS[id]?.svg ?? "");

/** <img> do avatar de capivara, do tamanho de um emoji (1.3em) no texto em volta. */
export const capivaraImg = (id: string) =>
  `<img class="capav" src="${capivaraUrl(id)}" alt="${CAPIVARAS[id]?.nome ?? ""}" draggable="false">`;
