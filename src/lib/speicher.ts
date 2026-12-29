// Eine Schnittstelle, zwei Umsetzungen: echte Datenbank oder Testmodus im Browser.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { START, type Daten, type Mitglied, type Medium, type Tabelle } from "./daten";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
const sb: SupabaseClient | null = url && key ? createClient(url, key) : null;
export const TESTMODUS = !sb;

const TABELLEN: Tabelle[] = ["stueck", "auffuehrungen", "barabende", "rollen", "medien", "archiv", "mitglieder", "verlauf"];
const SORT: Record<Tabelle, string> = { stueck: "id", auffuehrungen: "datum", barabende: "datum", rollen: "sort", medien: "erstellt", archiv: "jahr", mitglieder: "name", verlauf: "zeit" };
type Zeile = { id: string; [k: string]: unknown };

// ---------- Testmodus ----------
const K = "tgf-test";
let test: Daten | null = null;
let ich: Mitglied | null = null;
const TEST_KONTEN: Mitglied[] = [{ id: "t1", email: "admin@beispiel.ch", name: "Administration (Test)", rolle: "admin" }, { id: "t2", email: "redaktion@beispiel.ch", name: "Redaktion (Test)", rolle: "redaktion" }];
function lokal(): Daten {
  if (test) return test;
  const neu: Daten = structuredClone(START); neu.mitglieder = structuredClone(TEST_KONTEN);
  try { const r = localStorage.getItem(K); if (r) return (test = { ...neu, ...JSON.parse(r) }); } catch { /* ohne Speicher weiter */ }
  return (test = neu);
}
function merke(was: string) {
  const d = lokal(); d.verlauf.unshift({ id: crypto.randomUUID(), zeit: new Date().toISOString(), wer: ich?.name ?? "", was });
  try { localStorage.setItem(K, JSON.stringify({ ...d, medien: d.medien.filter(m => m.typ === "youtube") })); } catch { /* voll oder gesperrt */ }
}

// ---------- Lesen ----------
export async function laden(): Promise<Daten> {
  if (!sb) { const d = structuredClone(lokal()); d.auffuehrungen.sort((a, b) => a.datum.localeCompare(b.datum)); d.barabende.sort((a, b) => a.datum.localeCompare(b.datum)); return d; }
  const aus: Record<string, unknown[]> = {};
  await Promise.all(TABELLEN.map(async t => {
    const { data, error } = await sb.from(t).select("*").order(SORT[t], { ascending: !["medien", "verlauf", "archiv"].includes(t) }).limit(t === "verlauf" ? 100 : 1000);
    if (error && t !== "mitglieder" && t !== "verlauf") throw error;
    aus[t] = data ?? [];
  }));
  const d = aus as unknown as Daten;
  const dateien = d.medien.filter(m => m.typ !== "youtube");
  if (dateien.length) {
    const { data } = await sb.storage.from("medien").createSignedUrls(dateien.map(m => m.pfad), 6 * 3600);
    dateien.forEach((m, i) => { m.url = data?.[i]?.signedUrl ?? undefined; });
  }
  return d;
}

// ---------- Schreiben ----------
export async function speichern(t: Tabelle, z: Zeile, was: string) {
  if (sb) {
    // Medien nur ändern, nie neu einfügen: sonst würde der Absender überschrieben.
    const { id, url: _weg, ...rest } = z;
    const r = t === "medien" ? await sb.from(t).update(rest).eq("id", id).select("id") : await sb.from(t).upsert({ id, ...rest }).select("id");
    if (r.error) throw r.error;
    if (!r.data?.length) throw new Error("Dafür fehlt dir die Berechtigung.");
    return;
  }
  const l = lokal()[t] as unknown as Zeile[], i = l.findIndex(x => x.id === z.id);
  if (i < 0) l.push(z); else l[i] = { ...l[i], ...z };
  merke(was);
}
export async function loeschen(t: Tabelle, id: string, was: string) {
  if (sb) {
    if (t === "medien") {
      const { data } = await sb.from("medien").select("typ,pfad").eq("id", id).single();
      if (data && data.typ !== "youtube") { const r = await sb.storage.from("medien").remove([data.pfad]); if (r.error) throw r.error; }
    }
    const { error, count } = await sb.from(t).delete({ count: "exact" }).eq("id", id);
    if (error) throw error;
    if (!count) throw new Error("Dafür fehlt dir die Berechtigung.");
    return;
  }
  const d = lokal();
  if (t === "mitglieder" && d.mitglieder.filter(m => m.rolle === "admin" && m.id !== id).length === 0) throw new Error("Es braucht mindestens eine Person mit Administration.");
  (d as unknown as Record<string, Zeile[]>)[t] = (d[t] as unknown as Zeile[]).filter(x => x.id !== id); merke(was);
}
export async function hochladen(m: Omit<Medium, "pfad" | "url">, datei: Blob, was: string) {
  const pfad = `${m.jahr}/${m.id}.${datei.type === "video/webm" ? "webm" : datei.type === "video/mp4" ? "mp4" : "jpg"}`;
  if (sb) {
    const r = await sb.storage.from("medien").upload(pfad, datei, { contentType: datei.type }); if (r.error) throw r.error;
    const { error } = await sb.from("medien").insert({ ...m, pfad });
    if (error) { await sb.storage.from("medien").remove([pfad]); throw error; }
    return;
  }
  lokal().medien.unshift({ ...m, von: ich?.name ?? "", pfad, url: URL.createObjectURL(datei) }); merke(was);
}

export async function ytAnlegen(m: Omit<Medium, "url">, was: string) {
  if (sb) { const { error } = await sb.from("medien").insert(m); if (error) throw error; return; }
  lokal().medien.unshift({ ...m, von: ich?.name ?? "" }); merke(was);
}

// ---------- Anmelden mit Einmalcode ----------
// Ein Konto allein gibt keine Rechte. Die hat nur, wessen Adresse in "mitglieder" steht.
export async function codeSenden(email: string) {
  if (!sb) { if (!lokal().mitglieder.some(m => m.email === email)) throw new Error("Diese Adresse hat keinen Zugang."); return; }
  const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } }); if (error) throw error;
}
export async function codePruefen(email: string, code: string): Promise<Mitglied> {
  if (!sb) { ich = lokal().mitglieder.find(m => m.email === email) ?? null; if (!ich) throw new Error("Diese Adresse hat keinen Zugang."); return ich; }
  const { error } = await sb.auth.verifyOtp({ email, token: code, type: "email" }); if (error) throw error;
  const m = await werBinIch(); if (!m) { await sb.auth.signOut(); throw new Error("Diese Adresse hat keinen Zugang."); } return m;
}
export async function werBinIch(): Promise<Mitglied | null> {
  if (!sb) return ich;
  const { data } = await sb.auth.getUser(); const email = data.user?.email?.toLowerCase(); if (!email) return null;
  return (await sb.from("mitglieder").select("*").eq("email", email).maybeSingle()).data as Mitglied | null;
}
export async function abmelden() { ich = null; if (sb) await sb.auth.signOut(); }
