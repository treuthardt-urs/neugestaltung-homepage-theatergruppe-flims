# Website Theatergruppe Flims

Neue Website mit Pflegebereich. Gebaut für den Import in Lovable.

- `src/` Website und Pflegebereich (`/pflege`)
- `supabase/` Datenbank, Rollen und Startinhalte
- `anleitung/` Pflegeanleitung für die Mitglieder
- `entwurf/` erster Entwurf vom Dezember 2026
- `LOVABLE.md` Übergabe und Regeln für Lovable
- `DOMAIN-UMSTELLEN.md` Anleitung für die DNS-Einträge bei Hostpoint

```
npm install
npm run dev                     # ohne Backend läuft der Testmodus
npm run build
sh supabase/rechte-test.sh      # prüft die Zugriffsregeln, braucht Postgres
```
