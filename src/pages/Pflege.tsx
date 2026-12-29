import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useDaten } from "../lib/kontext";
import { AMPEL, datumLang, jetzt, phase, uhr, youtubeId, type Ampel, type Barabend, type Medium, type Mitglied, type Rolle, type Stueck } from "../lib/daten";
import { FIGUREN } from "../lib/zeichnungen";
import * as S from "../lib/speicher";
import { MedienBild } from "../lib/rahmen";

const id = () => crypto.randomUUID();
const wert = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const VIDEO_MB = 50;
type Tun = (arbeit: () => Promise<unknown>, ok: string) => Promise<boolean>;

function Login({ fertig }: { fertig: (m: Mitglied) => void }) {
  const [email, setEmail] = useState(""), [code, setCode] = useState(false), [f, setF] = useState(""), [l, setL] = useState(false);
  const senden = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setF(""); setL(true); const d = new FormData(e.currentTarget);
    try { if (!code) { const m = wert(d, "email").toLowerCase(); await S.codeSenden(m); setEmail(m); setCode(true); } else fertig(await S.codePruefen(email, wert(d, "code"))); }
    catch (x) { setF(code ? "Der Code stimmt nicht, ist abgelaufen oder die Adresse hat keinen Zugang. Fordere einen neuen an." : x instanceof Error && S.TESTMODUS ? x.message : "Der Code konnte nicht gesendet werden. Warte eine Minute und versuche es noch einmal."); }
    setL(false);
  };
  return <form className="karte" style={{ maxWidth: 460 }} onSubmit={senden}><h2>Anmelden</h2>
    {code ? <><p>Wir haben einen Code an {email} geschickt. Schau auch im Spam-Ordner nach.</p><label htmlFor="code">Code<input id="code" name="code" key="c" inputMode="numeric" autoComplete="one-time-code" required autoFocus /></label></>
      : <><p>Du brauchst kein Passwort. Wir schicken dir einen Code per E-Mail.</p><label htmlFor="email">Deine E-Mail-Adresse<input id="email" name="email" key="e" type="email" autoComplete="email" required /></label></>}
    {f && <p role="alert"><strong>{f}</strong></p>}<button className="b h" disabled={l}>{code ? "Anmelden" : "Code senden"}</button>{code && <button type="button" className="b" onClick={() => { setCode(false); setF(""); }}>Andere Adresse oder neuer Code</button>}
    {S.TESTMODUS && <small>Testmodus: admin@beispiel.ch oder redaktion@beispiel.ch, der Code ist beliebig.</small>}</form>;
}

function Loeschen({ was, tun }: { was: string; tun: () => void }) {
  const [frage, setFrage] = useState(false);
  return frage ? <span className="zeile"><span>Wirklich löschen?</span><button type="button" className="b h" onClick={tun}>Ja, löschen</button><button type="button" className="b" onClick={() => setFrage(false)}>Nein</button></span>
    : <button type="button" className="b" aria-label={`${was} löschen`} onClick={() => setFrage(true)}>Löschen</button>;
}

function AmpelTeil({ tun }: { tun: Tun }) {
  const { d } = useDaten(), n = jetzt(), l = d.auffuehrungen.filter(a => a.datum >= n.slice(0, 10)), vor = phase(d.stueck[0], d.auffuehrungen, n) === "vorher";
  return <><div className="stackv"><h2>Wie viele Plätze gibt es noch?</h2><p>Ein Tipp genügt, es ist sofort auf der Website.{vor && ` Besucher sehen die Ampel ab ${datumLang(d.stueck[0].vorverkauf_ab)}, wenn der Vorverkauf beginnt.`}</p></div>
    {l.length === 0 && <p>Es sind keine kommenden Vorstellungen eingetragen.</p>}
    {l.map(a => <div className="karte" key={a.id}><h3>{datumLang(a.datum)}{a.hinweis && `, ${a.hinweis}`}</h3><div className="amp" role="group" aria-label={datumLang(a.datum)}>{(Object.keys(AMPEL) as Ampel[]).map(k => <button key={k} className={k} aria-pressed={a.ampel === k} onClick={() => a.ampel !== k && tun(() => S.speichern("auffuehrungen", { ...a, ampel: k }, `Ampel ${datumLang(a.datum)}: ${AMPEL[k].lang}`), `${datumLang(a.datum)}: ${AMPEL[k].lang}`)}>{AMPEL[k].lang}</button>)}</div></div>)}</>;
}

function BarTeil({ tun }: { tun: Tun }) {
  const { d } = useDaten(), heute = jetzt().slice(0, 10), [offen, setOffen] = useState<Barabend | null>(null);
  const leer = (): Barabend => ({ id: id(), datum: d.auffuehrungen.find(a => a.datum >= heute && !d.barabende.some(b => b.datum === a.datum))?.datum ?? heute, zeit: "Nach der Vorstellung", titel: "", text: "", gastgeber: "" });
  const ab = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = new FormData(e.currentTarget); const b = { id: offen!.id, datum: wert(f, "datum"), zeit: wert(f, "zeit"), titel: wert(f, "titel"), text: wert(f, "text"), gastgeber: wert(f, "gastgeber") }; void tun(() => S.speichern("barabende", b, `Theaterbar: ${b.titel}`), "Der Barabend ist gespeichert.").then(ok => ok && setOffen(null)); };
  return <><div className="stackv"><h2>Theaterbar</h2><p>Trage hier nur besondere Abende ein. Dass die Bar an jedem Theaterabend offen ist, steht schon auf der Website. Vergangene Abende verschwinden von selbst.</p></div>
    {offen ? <form className="karte" onSubmit={ab} key={offen.id}><div className="zwei"><label htmlFor="b-d">Datum<input id="b-d" name="datum" type="date" required defaultValue={offen.datum} /></label><label htmlFor="b-z">Wann<input id="b-z" name="zeit" required defaultValue={offen.zeit} /></label></div>
      <label htmlFor="b-t">Motto<input id="b-t" name="titel" required maxLength={60} placeholder="zum Beispiel Schlagerabend" defaultValue={offen.titel} /></label><label htmlFor="b-x">Was erwartet die Gäste?<textarea id="b-x" name="text" rows={3} maxLength={300} defaultValue={offen.text} /></label>
      <label htmlFor="b-g">Mit wem? <small>Freiwillig, etwa ein Mitglied oder eine Band</small><input id="b-g" name="gastgeber" maxLength={80} defaultValue={offen.gastgeber} /></label><div className="btns"><button className="b h">Speichern</button><button type="button" className="b" onClick={() => setOffen(null)}>Abbrechen</button></div></form>
      : <button className="b h" onClick={() => setOffen(leer())}>Neuen Barabend eintragen</button>}
    {d.barabende.filter(b => b.id !== offen?.id).map(b => <div className="karte zeile" key={b.id} style={{ display: "flex", opacity: b.datum < heute ? .6 : 1 }}><div><h3>{b.titel}</h3><p>{datumLang(b.datum)}, {b.zeit}{b.datum < heute && " (vorbei)"}</p></div><button className="b" onClick={() => setOffen(b)}>Ändern</button><Loeschen was={b.titel} tun={() => void tun(() => S.loeschen("barabende", b.id, `Theaterbar gelöscht: ${b.titel}`), "Der Barabend ist gelöscht.")} /></div>)}</>;
}

function RolleForm({ r, tun, fertig }: { r: Rolle; tun: Tun; fertig: () => void }) {
  return <form className="karte" onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget), x = { id: r.id, sort: r.sort, rolle: wert(f, "rolle"), beschreibung: wert(f, "besch"), name: wert(f, "name"), figur: wert(f, "figur") }; void tun(() => S.speichern("rollen", x, `Besetzung: ${x.rolle}`), "Die Rolle ist gespeichert.").then(ok => ok && fertig()); }}>
    <div className="zwei"><label htmlFor="r-r">Rolle<input id="r-r" name="rolle" required defaultValue={r.rolle} /></label><label htmlFor="r-n">Gespielt von<input id="r-n" name="name" required defaultValue={r.name} /></label><label htmlFor="r-b">Wer ist das im Stück?<input id="r-b" name="besch" defaultValue={r.beschreibung} /></label><label htmlFor="r-f">Zeichnung, solange kein Foto da ist<select id="r-f" name="figur" defaultValue={r.figur}>{Object.entries(FIGUREN).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></label></div>
    <div className="btns"><button className="b h">Speichern</button><button type="button" className="b" onClick={fertig}>Abbrechen</button></div></form>;
}

function StueckTeil({ tun, admin }: { tun: Tun; admin: boolean }) {
  const { d } = useDaten(), s = d.stueck[0], [rolle, setRolle] = useState<Rolle | null>(null);
  const ab = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = new FormData(e.currentTarget), v = wert(f, "vv"); const x: Stueck = { id: "aktuell", jahr: Number(wert(f, "jahr")), titel: wert(f, "titel"), untertitel: wert(f, "unter"), fassung: wert(f, "fassung"), schlagzeile: wert(f, "schlag"), inhalt: wert(f, "inhalt"), farbe: wert(f, "farbe"), preis: wert(f, "preis"), vorverkauf_ab: v.replace("T", " ") }; void tun(() => S.speichern("stueck", x, `Stück: ${x.titel}`), "Das Stück ist gespeichert."); };
  const neu = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const form = e.currentTarget, f = new FormData(form), datum = wert(f, "datum");
    if (d.auffuehrungen.some(a => a.datum === datum)) { void tun(() => Promise.reject(new Error("An diesem Tag ist schon eine Vorstellung eingetragen.")), ""); return; }
    void tun(() => S.speichern("auffuehrungen", { id: id(), datum, zeit: wert(f, "zeit"), hinweis: wert(f, "hinweis"), ampel: "frei" }, `Vorstellung ${datumLang(datum)}`), "Die Vorstellung ist eingetragen.").then(ok => ok && form.reset()); };
  return <><h2>Stück</h2><form className="karte" onSubmit={ab} key={JSON.stringify(s)}><div className="zwei"><label htmlFor="s-t">Titel<input id="s-t" name="titel" required maxLength={60} defaultValue={s.titel} /></label><label htmlFor="s-j">Spieljahr<input id="s-j" name="jahr" type="number" min={2027} max={2100} required defaultValue={s.jahr} /></label><label htmlFor="s-u">Untertitel<input id="s-u" name="unter" defaultValue={s.untertitel} /></label><label htmlFor="s-f">Schweizerdeutsche Fassung von<input id="s-f" name="fassung" defaultValue={s.fassung} /></label></div>
    <label htmlFor="s-s">Schlagzeile<input id="s-s" name="schlag" maxLength={80} defaultValue={s.schlagzeile} /></label><label htmlFor="s-i">Worum geht es?<textarea id="s-i" name="inhalt" rows={9} defaultValue={s.inhalt} /></label>
    <div className="zwei"><label htmlFor="s-v">Vorverkauf ab<input id="s-v" name="vv" type="datetime-local" required defaultValue={s.vorverkauf_ab.replace(" ", "T")} /><small>Ab dann zeigt die Website die Ampel.</small></label><label htmlFor="s-p">Eintritt<input id="s-p" name="preis" defaultValue={s.preis} /></label><label htmlFor="s-c">Farbe des Jahres<input id="s-c" name="farbe" type="color" defaultValue={s.farbe} /><small>Dunkle Farben wählen, die Schrift darauf ist weiss.</small></label></div><button className="b h">Speichern</button></form>
    <h2>Spieldaten</h2>{d.auffuehrungen.map(a => <div className="karte zeile" key={a.id} style={{ display: "flex" }}><div><strong>{datumLang(a.datum)} {a.datum.slice(0, 4)}</strong>, {uhr(a.zeit)}{a.hinweis && `, ${a.hinweis}`}</div><Loeschen was={datumLang(a.datum)} tun={() => void tun(() => S.loeschen("auffuehrungen", a.id, `Vorstellung gelöscht: ${datumLang(a.datum)}`), "Die Vorstellung ist gelöscht.")} /></div>)}
    <form className="karte" onSubmit={neu}><h3>Neue Vorstellung</h3><div className="zwei"><label htmlFor="a-d">Datum<input id="a-d" name="datum" type="date" required /></label><label htmlFor="a-z">Beginn<input id="a-z" name="zeit" type="time" required defaultValue="20:00" /></label><label htmlFor="a-h">Zusatz<input id="a-h" name="hinweis" placeholder="zum Beispiel Première" /></label></div><button className="b h">Eintragen</button></form>
    <h2>Besetzung</h2>{d.rollen.map(r => rolle?.id === r.id ? <RolleForm key={r.id} r={r} tun={tun} fertig={() => setRolle(null)} /> : <div className="karte zeile" key={r.id} style={{ display: "flex" }}><div><strong>{r.rolle}</strong>, {r.name}</div><button className="b" onClick={() => setRolle(r)}>Ändern</button><Loeschen was={r.rolle} tun={() => void tun(() => S.loeschen("rollen", r.id, `Rolle gelöscht: ${r.rolle}`), "Die Rolle ist gelöscht.")} /></div>)}
    {rolle && !d.rollen.some(r => r.id === rolle.id) ? <RolleForm r={rolle} tun={tun} fertig={() => setRolle(null)} /> : <button className="b h" onClick={() => setRolle({ id: id(), sort: Math.max(-1, ...d.rollen.map(r => r.sort)) + 1, rolle: "", beschreibung: "", name: "", figur: "neutral" })}>Neue Rolle</button>}
    {admin && <><h2>Saison abschliessen</h2><div className="karte"><p>Nimmt «{s.titel}» ({s.jahr}) ins Archiv auf. Die Fotos aus dem Spieljahr {s.jahr} erscheinen dort, sobald mindestens eines freigegeben ist. Danach kannst du oben das neue Stück eintragen.</p>{d.archiv.some(a => a.jahr === s.jahr) ? <strong>{s.jahr} ist schon im Archiv.</strong> : <button className="b h" onClick={() => void tun(() => S.speichern("archiv", { id: id(), jahr: s.jahr, titel: s.titel }, `Archiv: ${s.titel}`), "Das Stück ist im Archiv.")}>Ins Archiv aufnehmen</button>}</div></>}</>;
}

// Verkleinert Fotos auf dem Gerät. Dabei fallen auch Ortsangaben aus der Kamera weg.
async function verkleinern(f: File): Promise<Blob> {
  const b = await createImageBitmap(f).catch(() => { throw new Error(`«${f.name}» lässt sich nicht lesen. Bitte als JPG speichern.`); });
  const k = Math.min(1, 1800 / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
  c.getContext("2d")!.drawImage(b, 0, 0, c.width, c.height);
  return new Promise((ja, nein) => c.toBlob(x => x ? ja(x) : nein(new Error("Das Foto konnte nicht verkleinert werden.")), "image/jpeg", .84));
}

function MedienTeil({ tun, admin }: { tun: Tun; admin: boolean }) {
  const { d } = useDaten(), s = d.stueck[0], [zweck, setZweck] = useState("aktuell"), [l, setL] = useState(false);
  const wartet = d.medien.filter(m => m.status === "wartet"), frei = d.medien.filter(m => m.status === "frei");
  const wofuer = (m: Medium) => m.zweck === "aktuell" ? "Startseite" : m.zweck === "plakat" ? "Plakatbild" : m.zweck === "saalplan" ? "Saalplan" : `Porträt ${d.rollen.find(r => "rolle:" + r.id === m.zweck)?.rolle ?? "(Rolle gelöscht)"}`;
  const ab = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const form = e.currentTarget, f = new FormData(form), dateien = f.getAll("datei").filter((x): x is File => x instanceof File && x.size > 0), yt = wert(f, "yt"), titel = wert(f, "titel"); setL(true);
    const ok = await tun(async () => {
      if (!dateien.length && !yt) throw new Error("Wähle eine Datei aus oder füge einen YouTube-Link ein.");
      if (yt && !youtubeId(yt)) throw new Error("Das ist kein gültiger YouTube-Link.");
      if (zweck !== "aktuell" && (yt || dateien.length !== 1 || !dateien[0].type.startsWith("image/"))) throw new Error("Für Plakat, Saalplan und Porträt braucht es genau ein Foto.");
      for (const x of dateien) { if (x.type.startsWith("video/") && !["video/mp4", "video/webm"].includes(x.type)) throw new Error(`«${x.name}»: Bitte als MP4 hochladen oder über YouTube einbinden.`); if (x.type.startsWith("video/") && x.size > VIDEO_MB * 1048576) throw new Error(`«${x.name}» ist grösser als ${VIDEO_MB} MB. Lade es auf YouTube und füge den Link ein.`); }
      const basis = { titel, jahr: s.jahr, zweck, status: (admin ? "frei" : "wartet") as Medium["status"], von: "" };
      for (const x of dateien) { const v = x.type.startsWith("video/"); await S.hochladen({ ...basis, id: id(), typ: v ? "video" : "foto" }, v ? x : await verkleinern(x), `${v ? "Video" : "Foto"} hochgeladen: ${titel}`); }
      if (yt) await S.ytAnlegen({ ...basis, id: id(), typ: "youtube", pfad: yt }, `Video verlinkt: ${titel}`);
    }, admin ? "Hochgeladen und auf der Website." : "Hochgeladen. Die Administration muss es noch freigeben.");
    setL(false); if (ok) form.reset();
  };
  const karte = (m: Medium) => <div key={m.id}><MedienBild m={m} /><div><strong>{m.titel || "Ohne Titel"}</strong><br /><small>{wofuer(m)}, {m.jahr}{m.von && `, von ${m.von}`}</small></div>
    {admin && m.status === "wartet" && <button className="b h" onClick={() => void tun(() => S.speichern("medien", { ...m, status: "frei" }, `Freigegeben: ${m.titel}`), "Freigegeben und auf der Website.")}>Freigeben</button>}
    {(admin || m.status === "wartet") && <Loeschen was={m.titel || "Medium"} tun={() => void tun(() => S.loeschen("medien", m.id, `Foto/Video gelöscht: ${m.titel}`), "Gelöscht.")} />}</div>;
  return <><h2>Fotos und Videos</h2><form className="karte" onSubmit={ab}><p>{admin ? "Was du hochlädst, ist sofort auf der Website." : "Was du hochlädst, prüft zuerst die Administration. Danach erscheint es auf der Website."}</p>
    <label htmlFor="m-z">Wofür?<select id="m-z" value={zweck} onChange={e => setZweck(e.target.value)}><option value="aktuell">Neues auf der Startseite</option><option value="plakat">Plakatbild zum Stück</option><option value="saalplan">Saalplan mit Sitznummern</option>{d.rollen.map(r => <option key={r.id} value={"rolle:" + r.id}>Porträt: {r.rolle}, {r.name}</option>)}</select></label>
    <label htmlFor="m-d">Fotos oder Videos<input id="m-d" name="datei" type="file" accept="image/*,video/mp4,video/webm" multiple={zweck === "aktuell"} /><small>Videos als MP4 bis {VIDEO_MB} MB. Längere Videos bitte auf YouTube laden.</small></label>
    {zweck === "aktuell" && <label htmlFor="m-y">Oder YouTube-Link<input id="m-y" name="yt" type="url" placeholder="https://www.youtube.com/watch?v=" /></label>}<label htmlFor="m-t">Was ist zu sehen?<input id="m-t" name="titel" required maxLength={100} /></label>
    <label style={{ display: "flex", gap: 12, alignItems: "start" }} htmlFor="m-e"><input id="m-e" type="checkbox" required style={{ width: 24, minHeight: 24, flex: "none" }} />Alle Personen im Bild sind einverstanden</label><button className="b h" disabled={l}>{l ? "Wird hochgeladen" : "Hochladen"}</button></form>
    <h2>Wartet auf Freigabe ({wartet.length})</h2>{wartet.length ? <div className="med">{wartet.map(karte)}</div> : <p>Alles erledigt.</p>}
    {frei.length > 0 && <><h2>Auf der Website</h2><div className="med">{frei.map(karte)}</div></>}</>;
}

function ZugangTeil({ tun, ich }: { tun: Tun; ich: Mitglied }) {
  const { d } = useDaten();
  const neu = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const form = e.currentTarget, f = new FormData(form), x: Mitglied = { id: id(), name: wert(f, "name"), email: wert(f, "email").toLowerCase(), rolle: wert(f, "rolle") as Mitglied["rolle"] }; void tun(() => d.mitglieder.some(m => m.email === x.email) ? Promise.reject(new Error("Diese Adresse hat schon Zugang.")) : S.speichern("mitglieder", x, `Zugang: ${x.name}`), `${x.name} kann sich jetzt anmelden.`).then(ok => ok && form.reset()); };
  return <><div className="stackv"><h2>Zugänge</h2><p>Die Administration gibt Fotos und Videos frei, verwaltet Zugänge und schliesst die Saison ab. Die Redaktion pflegt Ampel, Theaterbar und Stück und lädt Fotos hoch.</p></div>
    {d.mitglieder.map(m => <div className="karte zeile" key={m.id} style={{ display: "flex" }}><div><strong>{m.name}</strong><br />{m.email}<br />{m.rolle === "admin" ? "Administration" : "Redaktion"}</div>{m.id !== ich.id && <Loeschen was={m.name} tun={() => void tun(() => S.loeschen("mitglieder", m.id, `Zugang gelöscht: ${m.name}`), "Der Zugang ist entfernt.")} />}</div>)}
    <form className="karte" onSubmit={neu}><h3>Neuer Zugang</h3><div className="zwei"><label htmlFor="z-n">Name<input id="z-n" name="name" required /></label><label htmlFor="z-e">E-Mail<input id="z-e" name="email" type="email" required /></label><label htmlFor="z-r">Aufgabe<select id="z-r" name="rolle"><option value="redaktion">Redaktion</option><option value="admin">Administration</option></select></label></div><button className="b h">Zugang geben</button></form></>;
}

const REITER = ["Ampel", "Theaterbar", "Fotos und Videos", "Stück", "Verlauf", "Zugänge"] as const;
export default function Pflege() {
  const { d, neu, stand } = useDaten(), [ich, setIch] = useState<Mitglied | null | undefined>(undefined), [r, setR] = useState<(typeof REITER)[number]>("Ampel"), [m, setM] = useState<{ t: string; f?: boolean } | null>(null);
  useEffect(() => { document.title = "Pflege | Theatergruppe Flims"; S.werBinIch().then(setIch, () => setIch(null)); }, []);
  useEffect(() => { if (!m) return; const t = setTimeout(() => setM(null), m.f ? 9000 : 4000); return () => clearTimeout(t); }, [m]);
  const tun: Tun = async (arbeit, ok) => { try { await arbeit(); await neu(); setM({ t: ok }); return true; } catch (e) { console.error(e); setM({ t: (e as { message?: string }).message || "Das hat nicht geklappt. Bitte versuche es noch einmal.", f: true }); return false; } };
  const admin = ich?.rolle === "admin", offen = d.medien.filter(x => x.status === "wartet").length;
  const teil: Record<(typeof REITER)[number], () => ReactNode> = {
    Ampel: () => <AmpelTeil tun={tun} />, Theaterbar: () => <BarTeil tun={tun} />, "Fotos und Videos": () => <MedienTeil tun={tun} admin={admin} />, Stück: () => <StueckTeil tun={tun} admin={admin} />, Zugänge: () => <ZugangTeil tun={tun} ich={ich!} />,
    Verlauf: () => <><h2>Wer hat was geändert?</h2>{d.verlauf.length ? d.verlauf.map(v => <div className="karte" key={v.id} style={{ gap: 2 }}><strong>{v.was}</strong><span>{v.wer}, {new Date(v.zeit).toLocaleString("de-CH", { timeZone: "Europe/Zurich", dateStyle: "medium", timeStyle: "short" })}</span></div>) : <p>Noch keine Änderungen.</p>}</>,
  };
  return <>{S.TESTMODUS && <div className="test">Testmodus: Änderungen bleiben nur in diesem Browser.</div>}<main className="pf"><header><h1>Website pflegen</h1><div className="btns"><Link className="b" to="/">Website ansehen</Link>{ich && <button className="b" onClick={() => void S.abmelden().then(() => setIch(null))}>Abmelden</button>}</div></header>
    {ich === null && <Login fertig={x => { setIch(x); void neu(); }} />}
    {ich && stand === "fehler" && <p role="alert"><strong>Die Daten konnten nicht geladen werden. Lade die Seite neu, bevor du etwas änderst.</strong></p>}
    {ich && stand === "ok" && <><nav className="reiter" aria-label="Bereiche">{REITER.filter(x => admin || x !== "Zugänge").map(x => <button key={x} aria-current={x === r ? "page" : undefined} onClick={() => { setR(x); setM(null); }}>{x}{x === "Fotos und Videos" && offen > 0 && ` (${offen})`}</button>)}</nav>{teil[r]()}</>}
    {m && <div className={"meld" + (m.f ? " f" : "")} role="status">{m.t}</div>}</main></>;
}
