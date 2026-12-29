import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDaten } from "../lib/kontext";
import { ALTES_ARCHIV, AMPEL, datumKurz, datumLang, jetzt, phase, uhr, youtubeId, type Medium } from "../lib/daten";
import { Figur, Plakat } from "../lib/zeichnungen";

const MITGLIEDER = "Milo Beeli,Ursula Bundi,Carli Camenisch,Svenja Caviezel,Adriano Frigo,Maaike Frigo,Heidi Hug,Martin Hug,Seraina Hug,Rico Joos,Cynthia Lechmann,Ursula Manser,Reto Meuli,Ladina Michel,Nick Michel,Fiona Neri,Esther Parpan,Silvana Pleisch,Sabina Schär,Alissa Schneller,Frederik Siebenhaar,Silla Siebenhaar,Gina Spreiter,Andrea Stadler,Pascal Streiff,Reto Walder,Rino Walder,Markus Wirz,Mario Zindel,Erio Zoppi".split(",");
const SPONSOREN = [["gemeinde-flims", "Gemeinde Flims"], ["bvv", "Bündner Verband für Volkstheater"], ["faehfaeh", "Faeh+Faeh Film"], ["holzbau-candrian", "Holzbau Candrian"], ["maler-hardegger", "Malergeschäft Hardegger"], ["tgw", "Theatergruppe Walenstadt"]];
const BUEHNE: [string, string, string][] = [["2016-1", "As krumms Ding", "2016"], ["2015-3", "Im Wii ligt dWohrheit", "2015"], ["2017-3", "Dr Maischterboxer", "2017"]];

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

export default function Home() {
  const { d, stand } = useDaten(), s = d.stueck[0], n = jetzt(), heute = n.slice(0, 10);
  const ph = phase(s, d.auffuehrungen, n), frei = d.medien.filter(m => m.status === "frei");
  const kommend = d.auffuehrungen.filter(a => a.datum >= heute), [wahl, setWahl] = useState<string | null>(null);
  const tag = d.auffuehrungen.find(a => a.datum === wahl) ?? kommend[0];
  const abende = d.barabende.filter(b => b.datum >= heute), abend = abende[0];
  const aktuell = frei.filter(m => m.zweck === "aktuell" && m.jahr === s.jahr).slice(0, 6), plakat = frei.find(m => m.zweck === "plakat" && m.jahr === s.jahr);
  const erste = d.auffuehrungen[0], letzte = d.auffuehrungen[d.auffuehrungen.length - 1];
  const vvTag = s.vorverkauf_ab.slice(0, 10), vvZeit = uhr(s.vorverkauf_ab.slice(11));
  useEffect(() => { document.documentElement.style.setProperty("--acc", s.farbe); document.title = ph === "pause" ? "Theatergruppe Flims" : `${s.titel} | Theatergruppe Flims`; }, [s.farbe, s.titel, ph]);

  // Kalender: ganze Wochen von der ersten bis zur letzten Aufführung
  const wochen: string[] = [];
  if (erste) { const t = new Date(erste.datum + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7)); while ((t.toISOString().slice(0, 10) <= letzte.datum || wochen.length % 7) && wochen.length < 126) { wochen.push(t.toISOString().slice(0, 10)); t.setUTCDate(t.getUTCDate() + 1); } }

  // Archiv: bisherige Stücke plus alles, was im Pflegebereich abgeschlossen wurde
  const archiv = [...d.archiv.map(a => ({ jahr: a.jahr, titel: a.titel, bilder: frei.filter(m => m.jahr === a.jahr && m.zweck === "aktuell") })).filter(a => a.bilder.length),
    ...ALTES_ARCHIV.map(([jahr, titel, z]) => ({ jahr, titel, bilder: Array.from({ length: z }, (_, i) => ({ id: `${jahr}-${i}`, typ: "foto", url: `/img/${jahr}-${i}.jpg`, titel } as Medium)) }))].sort((a, b) => b.jahr - a.jahr);
  const [lb, setLb] = useState<[number, number]>([0, 0]), dlg = useRef<HTMLDialogElement>(null), stk = archiv[lb[0]];
  const blaettern = (x: number) => setLb(([i, k]) => [i, (k + x + archiv[i].bilder.length) % archiv[i].bilder.length]);

  return <>
    <div className="nav"><a href="#oben"><img src="/img/logo.png" alt="Theatergruppe Flims" /></a><div><a href="#termine">Termine</a><a href="#bar">Theaterbar</a><a href="#ensemble">Ensemble</a><a href="#verein">Verein</a><a href="#archiv">Archiv</a><a href="#mitmachen">Mitmachen</a></div></div>
    <main id="oben">
    <section className="hero" style={{ paddingInline: "max(5vw,16px)" }}><div className="in"><div className="txt">
      <p><strong>{ph === "pause" ? `Das war unser Stück ${s.jahr}. Danke fürs Kommen!` : `Unser Stück ${s.jahr}`}</strong></p><h1>{s.titel}</h1><p>{s.untertitel}</p>
      {ph === "vorher" && <div className="wichtig"><p>Vorverkauf ab</p><b>{datumLang(vvTag)}, {vvZeit}</b><p>im Flurettas, Flims Dorf</p></div>}
      <div className="btns">{ph === "pause" ? <a className="btn" href="#mitmachen">Mitmachen</a> : <a className="btn" href="#termine">Termine und Tickets</a>}<a className="btn b2" href="#stueck">Worum geht es?</a></div></div>
      {plakat?.url ? <img className="pl" src={plakat.url} alt={plakat.titel || `Plakat: ${s.titel}`} /> : s.jahr === 2027 ? <Plakat /> : null}</div></section>

    {ph !== "pause" && erste && <section className="band facts" aria-label="Das Wichtigste in Kürze"><ul className="in">{([
      ["M4 6h16v14H4zM4 10h16M8 3v5M16 3v5", `${d.auffuehrungen.length} Vorstellungen`, `${datumKurz(erste.datum)} bis ${datumKurz(letzte.datum)} ${letzte.datum.slice(0, 4)}`],
      ["M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l3 2", uhr(tag?.zeit ?? "20:00"), "Theaterbar ab 19.00 Uhr"],
      ["M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 7.500a2 2 0 1 0 0 4a2 2 0 0 0 0-4", "Gemeindesaal", "Via Nova 43, Flims Dorf"],
      ["M3 7h18v3.500a1.500 1.500 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3zM14 7v10", s.preis, "Eintritt pro Person"]] as const)
      .map(([icon, gross, klein]) => <li key={icon}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg><div><b>{gross}</b><span>{klein}</span></div></li>)}</ul></section>}

    <section className="band" id="stueck"><div className="in two"><div className="stackv"><h2>{s.schlagzeile || s.titel}</h2>{s.fassung && <p className="small">Schweizerdeutsche Fassung: {s.fassung}</p>}</div><p className="text">{s.inhalt}</p></div></section>

    <section className="band soft" id="termine"><div className="in stackv" style={{ gap: 32 }}>
      <div className="stackv"><h2>{ph === "pause" ? "Der Vorhang ist gefallen" : "Wähle deinen Abend"}</h2>
        <p>{ph === "pause" ? "Im September beginnen die Proben für das nächste Stück. Die neuen Daten findest du dann hier." : ph === "vorher" ? `Der Vorverkauf startet am ${datumLang(vvTag)}, um ${vvZeit} im Flurettas in Flims Dorf.` : "Tippe auf ein Datum, um zu sehen, ob es noch Plätze gibt und wie du zu Tickets kommst."}</p></div>
      {ph !== "pause" && tag && <div className="two"><div className="cal">
        {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map(x => <span className="h" key={x}>{x}</span>)}
        {wochen.map((w, i) => { const a = d.auffuehrungen.find(x => x.datum === w), t = Number(w.slice(8)); if (!a) return <span className="d" key={w}>{i === 0 || t === 1 ? new Intl.DateTimeFormat("de-CH", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(w + "T12:00:00Z")) : t}</span>;
          const alt = w < heute, zeig = ph === "verkauf" && stand === "ok" && !alt;
          return <button key={w} className={(zeig && a.ampel === "voll" ? "no " : "") + (alt ? "alt no" : "")} disabled={alt} aria-pressed={a === tag} onClick={() => setWahl(w)} aria-label={`${datumLang(w)}${alt ? ", vorbei" : zeig ? ", " + AMPEL[a.ampel].lang : ""}`}>{t}<small>{alt ? "vorbei" : zeig ? AMPEL[a.ampel].kurz : uhr(a.zeit).replace(".00", "")}</small></button>; })}</div>
        <div className="tick" aria-live="polite"><h3>{datumLang(tag.datum)}</h3>{tag.hinweis && <p><strong>{tag.hinweis}</strong></p>}
          <p className={"st " + (ph === "vorher" || stand !== "ok" ? "wait" : { frei: "ok", wenige: "few", voll: "no" }[tag.ampel])}>{ph === "vorher" ? `Vorverkauf ab ${datumKurz(vvTag)}` : stand !== "ok" ? "Auskunft am Theatertelefon" : AMPEL[tag.ampel].lang}</p>
          {ph === "verkauf" && stand === "ok" && tag.ampel === "voll" ? <p>Dieser Abend ist voll. Wähle im Kalender ein anderes Datum.</p> : <>
            <dl><dt>Beginn</dt><dd>{uhr(tag.zeit)}</dd><dt>Eintritt</dt><dd>{s.preis}</dd><dt>Vor Ort</dt><dd>Flurettas, Flims Dorf</dd><dt>Telefon</dt><dd><a href="tel:+41764931424">076 493 14 24</a></dd>{d.barabende.filter(b => b.datum === tag.datum).map(b => <span key={b.id} style={{ display: "contents" }}><dt>Theaterbar</dt><dd><a href="#bar">{b.titel}</a></dd></span>)}</dl>
            <p className="small">Dienstag bis Samstag, zu den Öffnungszeiten von Flurettas. Keine Reservationen per SMS. Reservierte Tickets bitte bis 19.30 Uhr an der Abendkasse abholen.</p></>}</div></div>}</div></section>

    <section className="band bar" id="bar"><div className="in"><div className="kopf"><div className="stackv"><h2>Nach dem Schlussapplaus an die Theaterbar</h2><p>Die Bar ist im selben Gebäude. An Theaterabenden verpflegen wir euch vor der Vorstellung ab 19.00 Uhr, in der Pause und danach. Viele bleiben noch lange sitzen.</p></div>
      {abend && <div className="abend"><p><strong>{abend.datum === heute ? "Heute" : datumLang(abend.datum)}</strong></p><h3>{abend.titel}</h3><p>{abend.text}</p><p>{abend.zeit}{abend.gastgeber && `, mit ${abend.gastgeber}`}</p></div>}</div>
      {abende.length > 1 && <ul className="abende">{abende.slice(1).map(b => <li key={b.id}><b>{datumLang(b.datum)}</b><div><b>{b.titel}</b><p>{b.text}</p><p className="small" style={{ color: "#cdbfc2" }}>{b.zeit}{b.gastgeber && `, mit ${b.gastgeber}`}</p></div></li>)}</ul>}
      {!abend && <p>Die nächsten Themenabende geben wir hier bekannt.</p>}</div></section>

    <section className="band"><div className="in stackv" style={{ gap: 28 }}><div className="stackv"><h2>{aktuell.length ? "Neues von der Bühne" : "So geht es bei uns auf der Bühne zu"}</h2><p>Mehr Bilder findest du auf <a href="https://www.instagram.com/theatergruppeflims/">Instagram</a> und <a href="https://www.facebook.com/Theatergruppe-Flims-343877615641846/">Facebook</a>.</p></div>
      {aktuell.length ? <div className="drei">{aktuell.map(m => <figure key={m.id}><MedienBild m={m} />{m.titel && <figcaption><b>{m.titel}</b></figcaption>}</figure>)}</div>
        : <div className="live">{BUEHNE.map(b => <figure key={b[0]}><img src={`/img/${b[0]}.jpg`} alt={`Szene aus «${b[1]}»`} loading="lazy" /><figcaption><b>{b[1]}</b><span>{b[2]}</span></figcaption></figure>)}</div>}</div></section>

    {d.rollen.length > 0 && <section className="band soft" id="ensemble"><div className="in stackv" style={{ gap: 32 }}><h2>Wer auf der Bühne steht</h2><div className="cast">{d.rollen.map(r => { const p = frei.find(m => m.zweck === "rolle:" + r.id); return <figure key={r.id}>{p?.url ? <img src={p.url} alt={`${r.name} als ${r.rolle}`} loading="lazy" /> : <Figur art={r.figur} />}<figcaption><b>{r.rolle}</b><span>{r.beschreibung}</span><em>{r.name}</em></figcaption></figure>; })}</div></div></section>}

    <section className="band" id="verein"><div className="in stackv" style={{ gap: 44 }}><div className="two"><div className="stackv" style={{ alignContent: "center" }}><h2>Seit 1977 glauben wir daran</h2><p>Am 30. April 1977 gründeten ein paar Theaterbegeisterte die Theatergruppe Flims. Einige im Dorf zweifelten, dass sich so etwas durchsetzt. Die Unerschrockenen versuchten es trotzdem.</p><p>Heute wählt unsere Spielkommission jedes Jahr ein Stück aus. Im September beginnen die Proben, Ende Januar geht der Vorhang auf.</p><p>Ski- und Wandertag, Theaterreise und Bettagsausflug gehören bei uns genauso zum Vereinsjahr.</p></div><img className="big" src="/img/geschichte.jpg" alt="Historisches Gruppenbild der Theatergruppe im Freien" loading="lazy" /></div>
      <div className="two"><div className="stackv"><h3>Vorstand</h3><dl><dt>Präsident</dt><dd>Mario Zindel</dd><dt>Kassierin</dt><dd>Maaike Frigo</dd><dt>Aktuarin</dt><dd>Ladina Michel</dd><dt>Beisitz</dt><dd>Cynthia Lechmann, Rino Walder</dd></dl><h3 style={{ marginTop: 12 }}>Spielkommission</h3><p>Fiona Neri, Alissa Schneller, Pascal Streiff, Erio Zoppi</p></div><div className="stackv"><h3>Unsere Mitglieder</h3><ul className="names">{MITGLIEDER.map(x => <li key={x}>{x}</li>)}</ul></div></div></div></section>

    <section className="band soft" id="archiv"><div className="in stackv" style={{ gap: 32 }}><div className="stackv"><h2>Was wir schon gespielt haben</h2><p>Tippe auf ein Stück, um die Fotos anzusehen.</p></div><div className="arch gleich">{archiv.map((a, i) => <button key={a.jahr} onClick={() => { setLb([i, 0]); dlg.current?.showModal(); }}>{a.bilder[0].typ === "foto" ? <img loading="lazy" src={a.bilder[0].url} alt="" /> : <span className="yt" style={{ display: "block", aspectRatio: "3/2", background: "#000", borderRadius: 6 }} />}<b>{a.titel}</b><span className="small">{a.jahr}</span></button>)}</div></div></section>

    <section className="band join" id="mitmachen"><div className="in two"><h2>Lust auf die Bühne? Oder lieber dahinter?</h2><div className="stackv"><p>Die Proben beginnen jeweils im September. Schreib uns, wenn du mitspielen oder mithelfen möchtest.</p><div className="btns"><a className="btn" href="mailto:info@theatergruppeflims.ch">info@theatergruppeflims.ch</a></div></div></div></section>
    <section className="band"><div className="in stackv" style={{ gap: 24 }}><h3>Danke an unsere Sponsoren und Partner</h3><div className="sp">{SPONSOREN.map(x => <div key={x[0]}><img src={`/img/sp-${x[0]}.png`} alt={x[1]} loading="lazy" /></div>)}</div></div></section>
    </main>
    <footer className="band"><div className="in"><p>Theatergruppe Flims<br />Via las Pleuncas 15<br />7017 Flims Dorf</p><p>Theatertelefon 076 493 14 24<br />Dienstag bis Samstag, zu den Öffnungszeiten von Flurettas</p><p><Link to="/rechtliches">Impressum und Datenschutz</Link><br /><Link to="/pflege">Anmelden für Mitglieder</Link></p></div></footer>
    <dialog ref={dlg} aria-label="Fotos" onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }} onKeyDown={e => { if (e.key === "ArrowLeft") blaettern(-1); if (e.key === "ArrowRight") blaettern(1); }}>
      {stk && (stk.bilder[lb[1]].typ === "foto" ? <img src={stk.bilder[lb[1]].url} alt={`Foto zu «${stk.titel}»`} /> : <MedienBild key={stk.bilder[lb[1]].id} m={stk.bilder[lb[1]]} />)}
      <div><p>{stk?.titel}, {stk?.jahr}. Bild {lb[1] + 1} von {stk?.bilder.length}</p>{stk?.bilder.length > 1 && <><button onClick={() => blaettern(-1)}>Zurück</button><button onClick={() => blaettern(1)}>Weiter</button></>}<button onClick={() => dlg.current?.close()}>Schliessen</button></div></dialog>
  </>;
}
