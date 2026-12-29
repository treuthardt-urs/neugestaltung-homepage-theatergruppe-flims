// Typen und Startinhalte. Die Startinhalte füllen die Seite, bevor die Datenbank antwortet.
export type Ampel = "frei" | "wenige" | "voll";
export type Stueck = { id: string; jahr: number; titel: string; untertitel: string; fassung: string; schlagzeile: string; inhalt: string; farbe: string; vorverkauf_ab: string; preis: string };
export type Auffuehrung = { id: string; datum: string; zeit: string; hinweis: string; ampel: Ampel };
export type Barabend = { id: string; datum: string; zeit: string; titel: string; text: string; gastgeber: string };
export type Rolle = { id: string; sort: number; rolle: string; beschreibung: string; name: string; figur: string };
export type Medium = { id: string; typ: "foto" | "video" | "youtube"; pfad: string; titel: string; jahr: number; zweck: string; status: "wartet" | "frei"; von: string; url?: string };
export type Archiv = { id: string; jahr: number; titel: string };
export type Mitglied = { id: string; email: string; name: string; rolle: "admin" | "redaktion" };
export type Verlauf = { id: string; zeit: string; wer: string; was: string };
export type Daten = { stueck: Stueck[]; auffuehrungen: Auffuehrung[]; barabende: Barabend[]; rollen: Rolle[]; medien: Medium[]; archiv: Archiv[]; mitglieder: Mitglied[]; verlauf: Verlauf[] };
export type Tabelle = keyof Daten;

const uid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
export const START: Daten = {
  stueck: [{ id: "aktuell", jahr: 2027, titel: "Nicht meine Leiche!", untertitel: "Schwarze Komödie in drei Akten von Jack Smith", fassung: "Nick Hasler",
    schlagzeile: "Ein toter Bräutigam, der noch atmet",
    inhalt: "Herbert Schmid führt das Bestattungsinstitut «Goldene Harfe»: korrekt, ruhig, ein wenig langweilig. Bis zum Hochzeitsmorgen seines Freundes David. Der hat am Polterabend mit dem Mafiaboss Koslowski einen Deal gemacht, um seiner Julia den ersehnten Ehering anstecken zu können.\n\nZahlen will David nicht. Also spielt er in der «Goldenen Harfe» seine eigene Leiche. Dann steht Julia vor ihrem «toten» Mann, die Beerdigung von Herrn Albin rückt näher, und es müssen Leichen getauscht werden.\n\nEine rabenschwarze Komödie, in der Pietät nicht grossgeschrieben wird. Unser herzlichstes Beileid.",
    farbe: "#b3202c", vorverkauf_ab: "2027-01-02 06:30", preis: "CHF 15.–" }],
  auffuehrungen: ["2027-01-30", "2027-02-04", "2027-02-06", "2027-02-11", "2027-02-13", "2027-02-18", "2027-02-20"].map((datum, i) => ({ id: uid(100 + i), datum, zeit: "20:00", hinweis: i === 0 ? "Première" : i === 6 ? "Dernière" : "", ampel: "frei" as Ampel })),
  barabende: [
    { id: uid(200), datum: "2027-01-30", zeit: "Nach der Vorstellung", titel: "Première-Party", text: "Wir stossen auf die erste Vorstellung an. Bleib nach dem Schlussapplaus bei uns an der Bar.", gastgeber: "" },
    { id: uid(201), datum: "2027-02-20", zeit: "Nach der Vorstellung", titel: "Dernière-Party", text: "Der letzte Vorhang ist gefallen, und wir feiern den Abschluss der Saison mit euch.", gastgeber: "" }],
  rollen: [["Herbert Schmid", "Bestatter", "Rino Walder", "zylinder"], ["David Berger", "Bräutigam, Herberts Freund", "Mario Zindel", "fliege"], ["Julia Hardegger", "Braut", "Cynthia Lechmann", "schleier"], ["Helen Hardegger", "Brautmutter", "Esther Parpan", "damenhut"], ["Irmgard Albin", "Trauernde Witwe", "Sabina Schär", "witwe"], ["Kevin Pfister", "Lehrling im Bestattungsinstitut", "Nick Michel", "kappe"], ["Ivan Koslowski", "Mafiaboss", "Erio Zoppi", "gangster"], ["Martina Imhof", "Elektrikerin", "Fiona Neri", "helm"], ["Patricia", "Leichtes Mädchen von der Herzchen-Bar", "Svenja Caviezel", "herz"]]
    .map((r, i) => ({ id: uid(300 + i), sort: i, rolle: r[0], beschreibung: r[1], name: r[2], figur: r[3] })),
  medien: [], archiv: [], mitglieder: [], verlauf: [],
};
// Fotos aus dem bisherigen Archiv: Jahr, Titel, Anzahl Bilder unter /img/<jahr>-<n>.jpg
export const ALTES_ARCHIV: [number, string, number][] = [[2023, "Das isch Näbasach", 1], [2020, "D Liich im Schrank", 4], [2019, "Jetzt kunnts nit guat", 3], [2018, "Kreuzmordrätsel", 2], [2017, "Dr Maischterboxer", 4], [2016, "As krumms Ding", 4], [2015, "Im Wii ligt dWohrheit", 4], [2014, "Au das no!", 4], [2013, "Wo isch mis Köfferli", 4], [2012, "Dr Chef weiss vo nüt", 1], [2011, "Rente gut alles gut", 4], [2010, "A verhängnisvolli Nacht", 4]];
export const AMPEL: Record<Ampel, { lang: string; kurz: string }> = { frei: { lang: "Plätze frei", kurz: "frei" }, wenige: { lang: "Nur noch wenige Plätze", kurz: "wenige" }, voll: { lang: "Ausverkauft", kurz: "voll" } };

// Zeit immer in der Schweiz, als vergleichbarer Text "2027-01-02 06:30"
export const jetzt = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Zurich", dateStyle: "short", timeStyle: "short" }).format(new Date());
const tag = (d: string) => new Date(d.slice(0, 10) + "T12:00:00Z");
const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("de-CH", { timeZone: "UTC", ...o });
export const datumLang = (d: string) => f({ weekday: "long", day: "numeric", month: "long" }).format(tag(d));
export const datumKurz = (d: string) => f({ day: "numeric", month: "long" }).format(tag(d));
export const uhr = (z: string) => z.replace(/^0/, "").replace(":", ".") + " Uhr";
// Die Saisonphase ergibt sich aus den Daten, niemand muss sie umstellen.
export type Phase = "vorher" | "verkauf" | "pause";
export function phase(s: Stueck, a: Auffuehrung[], n = jetzt()): Phase {
  if (!a.some(x => x.datum >= n.slice(0, 10))) return "pause";
  return s.vorverkauf_ab && n < s.vorverkauf_ab ? "vorher" : "verkauf";
}
export const youtubeId = (u: string) => u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/)?.[1] ?? null;
