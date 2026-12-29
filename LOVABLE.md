# Übergabe an Lovable

Website der Theatergruppe Flims mit Pflegebereich unter `/pflege`. Sprache: Schweizer Hochdeutsch («ss» statt Eszett).
**Aussehen, Texte und Abläufe bitte exakt übernehmen.** `src/styles.css` und die Texte sind abgenommen.

## Seiten
- `/` Startseite, Reihenfolge der Abschnitte beibehalten: Plakat, Fakten, Handlung, Termine mit Tickets und Saalplan, Wer spielt, Theaterbar, Neues (nur wenn es Beiträge gibt), Rückblick, Verein, Mach mit, Sponsoren
- `/verein` Geschichte, Theaterreise, Vorstand, Spielkommission, Mitglieder
- `/archiv` alle bisherigen Stücke mit Fotos
- `/pflege` Pflegebereich, `/rechtliches` Impressum und Datenschutz

Der Saalplan ist gezeichnet. Ein freigegebenes Bild mit `zweck = 'saalplan'` ersetzt ihn.

## Was die App braucht
- Backend mit Datenbank, Login und privater Dateiablage. Schema und Regeln: `supabase/migrations/0001_grundlage.sql`, Startinhalte: `0002_startinhalte.sql`.
- `src/lib/speicher.ts` ist die einzige Stelle, die mit dem Backend spricht. Ohne Verbindung läuft ein Testmodus im Browser. **Auf der veröffentlichten Seite darf der Testmodus nicht aktiv sein.**

## Regeln, die nicht verändert werden dürfen
1. **Login nur mit Einmalcode per E-Mail.** Passwort-Login ausschalten. E-Mail-Adressen müssen durch den Code bestätigt sein (kein Auto-Confirm), denn die Rechte hängen an der bestätigten Adresse.
2. Rechte hat nur, wessen Adresse in `mitglieder` steht. Ein Konto allein gibt keine Rechte.
3. `redaktion` pflegt Aufführungen, Barabende, Stück und Besetzung und lädt Medien hoch, die immer mit `status = 'wartet'` beginnen.
4. Nur `admin` gibt Medien frei, verwaltet Zugänge und schliesst die Saison ab.
5. Nicht freigegebene Dateien sind für Besucher nicht abrufbar. Die Ablage bleibt privat.
6. Alle Regeln gelten in der Datenbank (Row Level Security), nicht nur in der Oberfläche.
7. Es bleibt immer mindestens ein Admin.
8. Die Saisonphase ergibt sich automatisch aus Vorverkaufsbeginn und Spieldaten, Zeitzone Europe/Zurich.
9. Keine externen Schriften und keine zusätzlichen Analyse- oder Werbedienste (die eingebaute Statistik von Lovable ist in der Datenschutzerklärung genannt). YouTube erst nach Klick laden.
10. Backend in der **Region Europe** anlegen. Die Region lässt sich danach nicht mehr ändern.

Hinweis: Die Tabelle `archiv` darf nur `admin` ändern (Saison abschliessen).

## Nach dem Import prüfen
- Redaktion lädt ein Foto hoch: abgemeldet ist es weder auf der Seite noch über die Dateiadresse sichtbar.
- Redaktion kann nicht freigeben und keine Zugänge sehen.
- Fremde E-Mail-Adresse kommt nicht in den Pflegebereich.
- Titel, Beschreibung und Vorschaubild sind im ausgelieferten HTML vorhanden.
