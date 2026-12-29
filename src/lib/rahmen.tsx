// Gemeinsame Teile aller öffentlichen Seiten: Kopf, Fuss, Medien, Fotogalerie
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDaten } from "./kontext";
import { ALTES_ARCHIV, youtubeId, type Medium } from "./daten";

// Direkte Links zu Google Maps und das Theatertelefon
export const KARTE = { saal: "https://www.google.com/maps/search/?api=1&query=Via+Nova+43%2C+7017+Flims+Dorf", flurettas: "https://www.google.com/maps/search/?api=1&query=Flurettas%2C+Via+Nova+57%2C+7017+Flims+Dorf" };
export const Karte = ({ zu, children }: { zu: keyof typeof KARTE; children: ReactNode }) => <a href={KARTE[zu]} target="_blank" rel="noopener noreferrer" title="In Google Maps öffnen">{children}</a>;
export const Telefon = () => <a href="tel:+41764931424">+41 76 493 14 24</a>;

export function Kopf() {
  return <div className="nav"><Link to="/"><img src="/img/logo.png" alt="Theatergruppe Flims, zur Startseite" /></Link><nav aria-label="Hauptmenü"><Link to="/#termine">Termine<span className="lang">&nbsp;und Tickets</span></Link><Link to="/#ensemble">Wer spielt</Link><Link to="/#bar">Theaterbar</Link><Link to="/verein">Verein</Link><Link to="/archiv">Archiv</Link><Link to="/#mitmachen">Mach mit</Link></nav></div>;
}
export function Fuss() {
  return <footer className="band"><div className="in"><p>Theatergruppe Flims<br />Via las Pleuncas 15<br />7017 Flims Dorf</p><p>Theatertelefon <Telefon /><br />Dienstag bis Samstag, zu den Öffnungszeiten von <Karte zu="flurettas">Flurettas</Karte></p><p><Link to="/rechtliches">Impressum und Datenschutz</Link><br /><Link to="/pflege">Anmelden für Mitglieder</Link></p></div></footer>;
}
// Springt beim Seitenwechsel nach oben oder zum Abschnitt aus dem Link (z. B. /#termine)
export function Sprung() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => { const ziel = hash && document.getElementById(hash.slice(1)); if (ziel) ziel.scrollIntoView(); else window.scrollTo(0, 0); }, [pathname, hash, key]);
  return null;
}
export function MedienBild({ m }: { m: Medium }) {
  const [an, setAn] = useState(false);
  if (m.typ === "youtube") {
    const id = youtubeId(m.pfad); if (!id) return null;
    return an ? <iframe className="yt" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={m.titel || "Video"} allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
      : <button className="yt" onClick={() => setAn(true)}>Video von YouTube abspielen</button>;
  }
  if (!m.url) return null;
  return m.typ === "video" ? <video src={m.url} controls playsInline preload="metadata" aria-label={m.titel || "Video"} /> : <img src={m.url} alt={m.titel} loading="lazy" />;
}
// Bisherige Stücke plus alles, was im Pflegebereich abgeschlossen wurde. max = nur die neusten.
export function Galerie({ max }: { max?: number }) {
  const { d } = useDaten(), frei = d.medien.filter(m => m.status === "frei");
  const archiv = [...d.archiv.map(a => ({ jahr: a.jahr, titel: a.titel, bilder: frei.filter(m => m.jahr === a.jahr && m.zweck === "aktuell") })).filter(a => a.bilder.length),
    ...ALTES_ARCHIV.map(([jahr, titel, z]) => ({ jahr, titel, bilder: Array.from({ length: z }, (_, i) => ({ id: `${jahr}-${i}`, typ: "foto", url: `/img/${jahr}-${i}.jpg`, titel } as Medium)) }))].sort((a, b) => b.jahr - a.jahr).slice(0, max);
  const [lb, setLb] = useState<[number, number]>([0, 0]), dlg = useRef<HTMLDialogElement>(null), stk = archiv[lb[0]], bild = stk?.bilder[lb[1]];
  const blaettern = (x: number) => setLb(([i, k]) => [i, (k + x + archiv[i].bilder.length) % archiv[i].bilder.length]);
  return <><div className="arch">{archiv.map((a, i) => <button key={a.jahr} onClick={() => { setLb([i, 0]); dlg.current?.showModal(); }}>{a.bilder[0].typ === "foto" ? <img loading="lazy" src={a.bilder[0].url} alt="" /> : <span className="yt" style={{ display: "block", aspectRatio: "3/2", background: "#000", borderRadius: 6 }} />}<b>{a.titel}</b><span className="small">{a.jahr}</span></button>)}</div>
    <dialog ref={dlg} aria-label="Fotos" onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }} onKeyDown={e => { if (e.key === "ArrowLeft") blaettern(-1); if (e.key === "ArrowRight") blaettern(1); }}>
      {bild && (bild.typ === "foto" ? <img src={bild.url} alt={`Foto zu «${stk.titel}»`} /> : <MedienBild key={bild.id} m={bild} />)}
      <div><p>{stk?.titel}, {stk?.jahr}. Bild {lb[1] + 1} von {stk?.bilder.length}</p>{stk?.bilder.length > 1 && <><button onClick={() => blaettern(-1)}>Zurück</button><button onClick={() => blaettern(1)}>Weiter</button></>}<button onClick={() => dlg.current?.close()}>Schliessen</button></div></dialog></>;
}
