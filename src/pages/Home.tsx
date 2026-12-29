import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDaten } from "../lib/kontext";
import { AMPEL, datumKurz, datumLang, jetzt, phase, uhr } from "../lib/daten";
import { Fuss, Galerie, Karte, Kopf, MedienBild, Telefon } from "../lib/rahmen";
import { Figur, Plakat, Saalplan } from "../lib/zeichnungen";

const SPONSOREN = [["gemeinde-flims", "Gemeinde Flims"], ["bvv", "Bündner Verband für Volkstheater"], ["faehfaeh", "Faeh+Faeh Film"], ["holzbau-candrian", "Holzbau Candrian"], ["maler-hardegger", "Malergeschäft Hardegger"], ["tgw", "Theatergruppe Walenstadt"]];
const BUEHNE: [string, string, string][] = [["2016-1", "As krumms Ding", "2016"], ["2015-3", "Im Wii ligt dWohrheit", "2015"], ["2017-3", "Dr Maischterboxer", "2017"]];

export default function Home() {
  const { d, stand } = useDaten(), s = d.stueck[0], n = jetzt(), heute = n.slice(0, 10);
  const ph = phase(s, d.auffuehrungen, n), frei = d.medien.filter(m => m.status === "frei");
  const kommend = d.auffuehrungen.filter(a => a.datum >= heute), [wahl, setWahl] = useState<string | null>(null);
  const tag = d.auffuehrungen.find(a => a.datum === wahl) ?? kommend[0];
  const abende = d.barabende.filter(b => b.datum >= heute), abend = abende[0];
  const aktuell = frei.filter(m => m.zweck === "aktuell" && m.jahr === s.jahr).slice(0, 6), plakat = frei.find(m => m.zweck === "plakat" && m.jahr === s.jahr), saalplan = frei.find(m => m.zweck === "saalplan");
  const erste = d.auffuehrungen[0], letzte = d.auffuehrungen[d.auffuehrungen.length - 1];
  const vvTag = s.vorverkauf_ab.slice(0, 10), vvZeit = uhr(s.vorverkauf_ab.slice(11));
  useEffect(() => { document.documentElement.style.setProperty("--acc", s.farbe); document.title = ph === "pause" ? "Theatergruppe Flims" : `${s.titel} | Theatergruppe Flims`; }, [s.farbe, s.titel, ph]);

  // Kalender: ganze Wochen von der ersten bis zur letzten Aufführung
  const wochen: string[] = [];
  if (erste) { const t = new Date(erste.datum + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7)); while ((t.toISOString().slice(0, 10) <= letzte.datum || wochen.length % 7) && wochen.length < 126) { wochen.push(t.toISOString().slice(0, 10)); t.setUTCDate(t.getUTCDate() + 1); } }

  return <>
    <Kopf />
    <main id="oben">
    <section className="hero" style={{ paddingInline: "max(5vw,16px)" }}><div className="in"><div className="txt">
      <p><strong>{ph === "pause" ? `Das war unser Stück ${s.jahr}. Danke fürs Kommen!` : `Unser Stück ${s.jahr}`}</strong></p><h1>{s.titel}</h1><p>{s.untertitel}</p>
      {ph === "vorher" && <div className="wichtig"><p>Vorverkauf ab</p><b>{datumLang(vvTag)}, {vvZeit}</b><p>im Flurettas, Flims Dorf</p></div>}
      <div className="btns">{ph === "pause" ? <a className="btn" href="#mitmachen">Mitmachen</a> : <a className="btn" href="#termine">Termine und Tickets</a>}<a className="btn b2" href="#stueck">Worum geht es?</a></div></div>
      {plakat?.url ? <img className="pl" src={plakat.url} alt={plakat.titel || `Plakat: ${s.titel}`} /> : s.jahr === 2027 ? <Plakat /> : null}</div></section>

    {ph !== "pause" && erste && <section className="band facts" aria-label="Das Wichtigste in Kürze"><ul className="in">{([
      ["M4 6h16v14H4zM4 10h16M8 3v5M16 3v5", `${d.auffuehrungen.length} Vorstellungen`, `${datumKurz(erste.datum)} bis ${datumKurz(letzte.datum)} ${letzte.datum.slice(0, 4)}`],
      ["M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l3 2", uhr(tag?.zeit ?? "20:00"), "Theaterbar ab 19.00 Uhr"],
      ["M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 7.500a2 2 0 1 0 0 4a2 2 0 0 0 0-4", "Gemeindesaal", <>Altes Schulhaus, <Karte zu="saal">Via Nova 43, Flims Dorf</Karte></>],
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
          {ph === "verkauf" && stand === "ok" && tag.ampel === "voll" ? <p>Dieser Abend ist voll, auch an der Abendkasse gibt es keine Tickets mehr. Wähle im Kalender ein anderes Datum.</p> : <>
            <dl><dt>Beginn</dt><dd>{uhr(tag.zeit)}</dd><dt>Eintritt</dt><dd>{s.preis}</dd><dt>Ort</dt><dd>Gemeindesaal im alten Schulhaus<br /><Karte zu="saal">Via Nova 43, Flims Dorf</Karte></dd>{d.barabende.filter(b => b.datum === tag.datum).map(b => <span key={b.id} style={{ display: "contents" }}><dt>Theaterbar</dt><dd><a href="#bar">{b.titel}</a></dd></span>)}</dl>
            <div className="btns"><a className="btn" href="#tickets">So kommst du zu Tickets</a></div></>}</div></div>}
      {ph !== "pause" && tag && <div className="stackv" id="tickets"><h3 className="mittel">Hier bekommst du Tickets</h3><div className="zweik">
        <div className="tkarte"><h4>Vorverkauf im Flurettas</h4><p>{ph === "vorher" ? <>Ab <strong>{datumLang(vvTag)}, {vvZeit}</strong>.</> : "Dienstag bis Samstag zu den Öffnungszeiten."}</p><p>Flurettas, <Karte zu="flurettas">Via Nova 57, 7017 Flims Dorf</Karte></p><p>Theatertelefon <Telefon />{ph === "vorher" && ", Dienstag bis Samstag zu den Öffnungszeiten von Flurettas"}. Keine Reservationen per SMS.</p></div>
        <div className="tkarte"><h4>Abendkasse im Gemeindesaal</h4><p>Am Theaterabend, <strong>solange der Abend nicht ausverkauft ist</strong>.</p><p>Altes Schulhaus, <Karte zu="saal">Via Nova 43, 7017 Flims Dorf</Karte></p><p>Reservierte Tickets bitte bis 19.30 Uhr abholen.</p></div></div>
        <details className="saal"><summary>Saalplan: Wo ist mein Platz?</summary>{saalplan?.url ? <img src={saalplan.url} alt={saalplan.titel || "Saalplan mit nummerierten Plätzen"} /> : <><p className="small">Die Plätze sind nummeriert. Am Handy kannst du den Plan seitlich schieben.</p><div className="schieb" tabIndex={0} role="group" aria-label="Saalplan"><Saalplan /></div></>}</details></div>}</div></section>

    {d.rollen.length > 0 && <section className="band" id="ensemble"><div className="in stackv" style={{ gap: 32 }}><h2>Wer auf der Bühne steht</h2><div className="cast">{d.rollen.map(r => { const p = frei.find(m => m.zweck === "rolle:" + r.id); return <figure key={r.id}>{p?.url ? <img src={p.url} alt={`${r.name} als ${r.rolle}`} loading="lazy" /> : <Figur art={r.figur} />}<figcaption><b>{r.rolle}</b><span>{r.beschreibung}</span><em>{r.name}</em></figcaption></figure>; })}</div></div></section>}

    <section className="band bar" id="bar"><div className="in"><div className="kopf"><div className="stackv"><h2>Nach dem Schlussapplaus an die Theaterbar</h2><p>Die Bar ist im selben Gebäude. An Theaterabenden verpflegen wir euch vor der Vorstellung ab 19.00 Uhr, in der Pause und danach. Viele bleiben noch lange sitzen.</p></div>
      {abend && <div className="abend"><p><strong>{abend.datum === heute ? "Heute" : datumLang(abend.datum)}</strong></p><h3>{abend.titel}</h3><p>{abend.text}</p><p>{abend.zeit}{abend.gastgeber && `, mit ${abend.gastgeber}`}</p></div>}</div>
      {abende.length > 1 && <ul className="abende">{abende.slice(1).map(b => <li key={b.id}><b>{datumLang(b.datum)}</b><div><b>{b.titel}</b><p>{b.text}</p><p className="small" style={{ color: "#cdbfc2" }}>{b.zeit}{b.gastgeber && `, mit ${b.gastgeber}`}</p></div></li>)}</ul>}
      {!abend && <p>Die nächsten Themenabende geben wir hier bekannt.</p>}</div></section>

    {aktuell.length > 0 && <section className="band" id="neues"><div className="in stackv" style={{ gap: 28 }}><div className="stackv"><h2>Neues von der Bühne</h2><p>Mehr Bilder findest du auf <a href="https://www.instagram.com/theatergruppeflims/">Instagram</a> und <a href="https://www.facebook.com/Theatergruppe-Flims-343877615641846/">Facebook</a>.</p></div>
      <div className="drei">{aktuell.map(m => <figure key={m.id}><MedienBild m={m} />{m.titel && <figcaption><b>{m.titel}</b></figcaption>}</figure>)}</div></div></section>}

    <section className="band soft" id="rueckblick"><div className="in stackv" style={{ gap: 32 }}><div className="stackv"><h2>So geht es bei uns auf der Bühne zu</h2>{aktuell.length ? <p>Ein Blick zurück auf unsere letzten Stücke.</p> : <p>Mehr Bilder findest du auf <a href="https://www.instagram.com/theatergruppeflims/">Instagram</a> und <a href="https://www.facebook.com/Theatergruppe-Flims-343877615641846/">Facebook</a>.</p>}</div>
      {!aktuell.length && <div className="live">{BUEHNE.map(b => <figure key={b[0]}><img src={`/img/${b[0]}.jpg`} alt={`Szene aus «${b[1]}»`} loading="lazy" /><figcaption><b>{b[1]}</b><span>{b[2]}</span></figcaption></figure>)}</div>}
      <h3 className="mittel">Unsere letzten Stücke</h3><Galerie max={4} /><div className="btns"><Link className="btn" to="/archiv">Alle Stücke ansehen</Link></div></div></section>

    <section className="band" id="verein"><div className="in two"><div className="stackv" style={{ alignContent: "center" }}><h2>Seit 1977 glauben wir daran</h2><p>Ein paar Theaterbegeisterte haben die Theatergruppe Flims gegründet, obwohl einige im Dorf zweifelten. Heute bringen wir jeden Winter ein Stück auf die Bühne.</p><div className="btns"><Link className="btn" to="/verein">Mehr über den Verein</Link></div></div><img className="big" src="/img/geschichte.jpg" alt="Historisches Gruppenbild der Theatergruppe im Freien" loading="lazy" /></div></section>

    <section className="band join" id="mitmachen"><div className="in two"><div className="stackv"><h2>Lust auf die Bühne? Oder lieber dahinter?</h2><p>Bei uns gibt es viel zu tun: spielen, soufflieren, Bühne bauen, Technik, Maske und Kostüme, Theaterbar.</p><p>Du wirst Mitglied im Verein, danach verteilen wir die Aufgaben. Wichtig ist, dass du bereit bist, überall mit anzupacken. Die Proben beginnen jeweils im September.</p><p><strong>Schreib uns, wenn du dabei sein möchtest:</strong></p><div className="btns"><a className="btn" href="mailto:info@theatergruppeflims.ch?subject=Ich%20m%C3%B6chte%20mitmachen">info@theatergruppeflims.ch</a></div></div>
      <div className="reise"><p>Das Beste am Mitmachen</p><h3>Unsere Theaterreise</h3><p>Mit den Einnahmen der Saison gehen wir jedes Jahr zusammen auf Reise. Jede ist speziell, und lustig wird es immer.</p></div></div></section>
    <section className="band"><div className="in stackv" style={{ gap: 24 }}><h3>Danke an unsere Sponsoren und Partner</h3><div className="sp">{SPONSOREN.map(x => <div key={x[0]}><img src={`/img/sp-${x[0]}.png`} alt={x[1]} loading="lazy" /></div>)}</div></div></section>
    </main>
    <Fuss />
  </>;
}
