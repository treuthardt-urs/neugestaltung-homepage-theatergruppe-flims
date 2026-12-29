// Erzeugt supabase/migrations/0002_startinhalte.sql aus src/lib/daten.ts:  node supabase/seed-erzeugen.mjs
import { writeFileSync } from "node:fs";
import { START } from "../src/lib/daten.ts";
const q = v => typeof v === "number" ? v : `'${String(v).replaceAll("'", "''")}'`;
let s = "-- Automatisch erzeugt aus src/lib/daten.ts\n";
for (const t of ["stueck", "auffuehrungen", "barabende", "rollen"]) for (const r of START[t])
  s += `insert into public.${t} (${Object.keys(r).join(", ")}) values (${Object.values(r).map(q).join(", ")}) on conflict do nothing;\n`;
writeFileSync(new URL("migrations/0002_startinhalte.sql", import.meta.url), s);
