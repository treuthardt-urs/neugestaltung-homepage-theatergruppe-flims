// Gezeichnete Figuren und das Plakat zum Stück 2027.
export const Plakat = () => (
<svg viewBox="0 0 600 560" role="img" aria-label="Illustration: Zwei Füsse schauen unter einem weissen Leintuch hervor, am grossen Zeh hängt ein Zettel des Bestattungsinstituts Goldene Harfe">
<ellipse cx="300" cy="300" rx="330" ry="290" fill="#fff" opacity=".09"/><ellipse cx="300" cy="320" rx="235" ry="215" fill="#fff" opacity=".1"/>
<path d="M40 400H560V560H40Z" fill="#2a1d20"/><path d="M40 400H560V424H40Z" fill="#4a363a"/>
<g><g><path d="M178 396C160 330 142 262 152 206C160 164 252 158 268 202C284 252 272 334 262 396Z" fill="#f2c3a4"/><path d="M178 396C160 330 142 262 152 206C156 186 176 176 198 173C172 230 188 330 208 396Z" fill="#dda182"/><path d="M176 236Q212 254 254 232" fill="none" stroke="#dda182" strokeWidth="5" strokeLinecap="round"/>
<ellipse cx="158" cy="172" rx="14" ry="20" fill="#dda182"/><ellipse cx="179" cy="153" rx="15" ry="23" fill="#f2c3a4"/><ellipse cx="203" cy="142" rx="15" ry="25" fill="#f2c3a4"/><ellipse cx="226" cy="138" rx="15" ry="26" fill="#f2c3a4"/></g>
<ellipse className="toe" cx="257" cy="146" rx="23" ry="34" fill="#f2c3a4"/></g>
<g transform="translate(600 0) scale(-1 1)"><path d="M178 396C160 330 142 262 152 206C160 164 252 158 268 202C284 252 272 334 262 396Z" fill="#f2c3a4"/><path d="M268 202C284 252 272 334 262 396H236C250 330 262 250 240 176C254 181 264 190 268 202Z" fill="#dda182"/><path d="M176 236Q212 254 254 232" fill="none" stroke="#dda182" strokeWidth="5" strokeLinecap="round"/><ellipse cx="158" cy="172" rx="14" ry="20" fill="#f2c3a4"/><ellipse cx="179" cy="153" rx="15" ry="23" fill="#f2c3a4"/><ellipse cx="203" cy="142" rx="15" ry="25" fill="#f2c3a4"/><ellipse cx="226" cy="138" rx="15" ry="26" fill="#f2c3a4"/><ellipse cx="257" cy="146" rx="23" ry="34" fill="#f2c3a4"/></g>
<path d="M321 158Q343 172 365 158" fill="none" stroke="#1c1517" strokeWidth="4"/><path d="M352 163Q400 176 424 214" fill="none" stroke="#1c1517" strokeWidth="3"/>
<g transform="rotate(9 440 280)"><path d="M392 226L412 204H452L472 226V372H392Z" fill="#1c1517" opacity=".25" transform="translate(9 9)"/><path d="M392 226L412 204H452L472 226V372H392Z" fill="#f4d58a"/><circle cx="432" cy="220" r="6" fill="#1c1517"/><text x="432" y="256" textAnchor="middle" fontFamily="Gloock,serif" fontSize="17" fill="#1c1517">Goldene</text><text x="432" y="275" textAnchor="middle" fontFamily="Gloock,serif" fontSize="17" fill="#1c1517">Harfe</text><path d="M404 292H460M404 312H460M404 332H440" stroke="#1c1517" strokeWidth="2"/><path d="M418 352l9 9M427 352l-9 9" stroke="#b3202c" strokeWidth="4"/></g>
<path d="M0 560C14 470 60 372 132 336C196 306 238 352 300 350C362 352 404 306 468 336C540 372 586 470 600 560Z" fill="#fff"/><path d="M132 336C196 306 238 352 300 350C262 390 236 470 232 560H176C180 470 178 390 132 336Z" fill="#e4dcdf"/><path d="M468 336C440 400 432 480 440 560H486C482 480 480 400 468 336Z" fill="#e4dcdf"/><path d="M80 390C64 450 60 510 62 560H92C86 500 84 440 80 390Z" fill="#e4dcdf"/><path d="M340 372C330 440 330 510 336 560H358C348 500 344 440 340 372Z" fill="#efe9eb"/></svg>
);

type F = { label: string; grund: string; kleid: string; haar: string; lang: boolean; extra: string };
export const FIGUREN: Record<string, F> = {
  zylinder: { label: "Zylinder", grund: "#c9b7a6", kleid: "#1c1517", haar: "#5b4636", lang: false, extra: `<path d="M66 50h68v8H66zM78 14h44v38H78z" fill="#1c1517"/><path d="M78 42h44v7H78z" fill="#b3202c"/>` },
  fliege: { label: "Fliege", grund: "#e0a13c", kleid: "#2d3a55", haar: "#3b2a20", lang: false, extra: `<path d="M84 152l16 8 16-8v18l-16-8-16 8z" fill="#fff"/>` },
  schleier: { label: "Schleier", grund: "#d9858b", kleid: "#fff", haar: "#7a4a28", lang: true, extra: `<path d="M62 52Q100 18 138 52L158 190H134L128 70Q100 44 72 70L66 190H42Z" fill="#fff" opacity=".85"/>` },
  damenhut: { label: "Damenhut", grund: "#7fa3b5", kleid: "#7a2f6b", haar: "#b9aeb0", lang: true, extra: `<ellipse cx="100" cy="48" rx="58" ry="10" fill="#7a2f6b"/><path d="M72 46Q100 6 128 46Z" fill="#7a2f6b"/><circle cx="126" cy="38" r="9" fill="#f4d58a"/>` },
  witwe: { label: "Trauerschleier", grund: "#a9a2ad", kleid: "#1c1517", haar: "#8d8587", lang: true, extra: `<path d="M58 58Q100 14 142 58V112Q100 128 58 112Z" fill="#1c1517" opacity=".55"/><path d="M62 50Q100 14 138 50Z" fill="#1c1517"/>` },
  kappe: { label: "Kappe", grund: "#93ad6d", kleid: "#51606b", haar: "#a8642c", lang: false, extra: `<path d="M66 56Q100 18 134 56Z" fill="#b3202c"/><path d="M108 50h50v8h-50z" fill="#8d1822"/>` },
  gangster: { label: "Hut und Sonnenbrille", grund: "#8b3a3f", kleid: "#3a3036", haar: "#1c1517", lang: false, extra: `<path d="M50 54h100v9H50zM70 54Q74 20 100 26Q126 20 130 54Z" fill="#2a2226"/><path d="M76 76h21v11H76zM103 76h21v11h-21zM96 79h8v3h-8z" fill="#1c1517"/>` },
  helm: { label: "Schutzhelm", grund: "#5f86b8", kleid: "#e58a2b", haar: "#4b2f1f", lang: true, extra: `<path d="M62 60Q64 22 100 22Q136 22 138 60Z" fill="#f2c230"/><path d="M56 57h88v8H56z" fill="#d9a514"/>` },
  herz: { label: "Herz", grund: "#e8b0b8", kleid: "#c2185b", haar: "#e9c763", lang: true, extra: `<path d="M100 186c-26-18-18-34-8-34 5 0 8 5 8 5s3-5 8-5c10 0 18 16-8 34z" fill="#fff"/>` },
  neutral: { label: "Ohne Requisit, kurze Haare", grund: "#a9a2ad", kleid: "#51606b", haar: "#3b2a20", lang: false, extra: "" },
  neutrallang: { label: "Ohne Requisit, lange Haare", grund: "#c9b7a6", kleid: "#7a2f6b", haar: "#5b4636", lang: true, extra: "" },
};
export function Figur({ art }: { art: string }) {
  const f = FIGUREN[art] ?? FIGUREN.neutral;
  return <svg viewBox="0 0 200 220" style={{ background: f.grund }} aria-hidden="true">
    {f.lang && <path d="M58 84Q58 34 100 34Q142 34 142 84V150H58Z" fill={f.haar} />}
    <path d="M20 220Q22 150 82 142H118Q178 150 180 220Z" fill={f.kleid} /><path d="M84 112h32v34q-16 16-32 0z" fill="#d99b7c" /><ellipse cx="100" cy="86" rx="32" ry="39" fill="#f2c3a4" />
    <path d="M68 80Q66 42 100 42Q134 42 132 80Q124 60 100 60Q76 60 68 80Z" fill={f.haar} /><circle cx="88" cy="84" r="3.5" /><circle cx="112" cy="84" r="3.5" />
    <path d="M88 104q12 9 24 0" fill="none" stroke="#1c1517" strokeWidth="3" strokeLinecap="round" /><g dangerouslySetInnerHTML={{ __html: f.extra }} /></svg>;
}

// Saalplan nach dem Plan der bisherigen Website: 14 Reihen zu 13 Plätzen und 6 Plätze an der Seite.
// Ein im Pflegebereich hochgeladener Saalplan ersetzt diese Zeichnung.
export function Saalplan() {
  const plaetze: [number, number, number][] = [];
  for (let r = 0; r < 14; r++) for (let k = 0; k < 13; k++) plaetze.push([r * 13 + k + 1, 10 + (k < (r >= 12 ? 8 : 7) ? k : k + 2) * 40, 530 - r * 30 - [5, 8, 11].filter(x => r >= x).length * 18]);
  [545, 515, 485, 425, 395, 365].forEach((y, i) => plaetze.push([183 + i, 640, y]));
  return <svg className="plan" viewBox="0 0 690 650" role="img" aria-label="Saalplan mit 188 nummerierten Plätzen. Platz 1 bis 13 sind in der ersten Reihe vor der Bühne, die Plätze 170 bis 182 in der letzten. Die Plätze 183 bis 188 sind rechts an der Seite.">
    {plaetze.map(([n, x, y]) => <g key={n}><rect x={x} y={y} width="37" height="27" rx="4" /><text x={x + 18.5} y={y + 19}>{n}</text></g>)}
    <rect className="buehne" x="10" y="592" width="597" height="44" rx="4" /><text className="gross" x="308" y="621">Bühne</text><text className="gross" x="330" y="38">Ausgang hinten</text></svg>;
}
