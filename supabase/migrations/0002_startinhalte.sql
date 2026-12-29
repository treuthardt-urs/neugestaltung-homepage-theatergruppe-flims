-- Automatisch erzeugt aus src/lib/daten.ts
insert into public.stueck (id, jahr, titel, untertitel, fassung, schlagzeile, inhalt, farbe, vorverkauf_ab, preis) values ('aktuell', 2027, 'Nicht meine Leiche!', 'Schwarze Komödie in drei Akten von Jack Smith', 'Nick Hasler', 'Ein toter Bräutigam, der noch atmet', 'Herbert Schmid führt das Bestattungsinstitut «Goldene Harfe»: korrekt, ruhig, ein wenig langweilig. Bis zum Hochzeitsmorgen seines Freundes David. Der hat am Polterabend mit dem Mafiaboss Koslowski einen Deal gemacht, um seiner Julia den ersehnten Ehering anstecken zu können.

Zahlen will David nicht. Also spielt er in der «Goldenen Harfe» seine eigene Leiche. Dann steht Julia vor ihrem «toten» Mann, die Beerdigung von Herrn Albin rückt näher, und es müssen Leichen getauscht werden.

Eine rabenschwarze Komödie, in der Pietät nicht grossgeschrieben wird. Unser herzlichstes Beileid.', '#b3202c', '2027-01-02 06:30', 'CHF 15.–') on conflict do nothing;
insert into public.auffuehrungen (id, datum, zeit, hinweis, ampel) values ('00000000-0000-4000-8000-000000000100', '2027-01-30', '20:00', 'Première', 'frei') on conflict do nothing;
insert into public.auffuehrungen (id, datum, zeit, hinweis, ampel) values ('00000000-0000-4000-8000-000000000101', '2027-02-04', '20:00', '', 'frei') on conflict do nothing;
insert into public.auffuehrungen (id, datum, zeit, hinweis, ampel) values ('00000000-0000-4000-8000-000000000102', '2027-02-06', '20:00', '', 'frei') on conflict do nothing;
insert into public.auffuehrungen (id, datum, zeit, hinweis, ampel) values ('00000000-0000-4000-8000-000000000103', '2027-02-11', '20:00', '', 'frei') on conflict do nothing;
insert into public.auffuehrungen (id, datum, zeit, hinweis, ampel) values ('00000000-0000-4000-8000-000000000104', '2027-02-13', '20:00', '', 'frei') on conflict do nothing;
insert into public.auffuehrungen (id, datum, zeit, hinweis, ampel) values ('00000000-0000-4000-8000-000000000105', '2027-02-18', '20:00', '', 'frei') on conflict do nothing;
insert into public.auffuehrungen (id, datum, zeit, hinweis, ampel) values ('00000000-0000-4000-8000-000000000106', '2027-02-20', '20:00', 'Dernière', 'frei') on conflict do nothing;
insert into public.barabende (id, datum, zeit, titel, text, gastgeber) values ('00000000-0000-4000-8000-000000000200', '2027-01-30', 'Nach der Vorstellung', 'Première-Party', 'Wir stossen auf die erste Vorstellung an. Bleib nach dem Schlussapplaus bei uns an der Bar.', '') on conflict do nothing;
insert into public.barabende (id, datum, zeit, titel, text, gastgeber) values ('00000000-0000-4000-8000-000000000201', '2027-02-20', 'Nach der Vorstellung', 'Dernière-Party', 'Der letzte Vorhang ist gefallen, und wir feiern den Abschluss der Saison mit euch.', '') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000300', 0, 'Herbert Schmid', 'Bestatter', 'Rino Walder', 'zylinder') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000301', 1, 'David Berger', 'Bräutigam, Herberts Freund', 'Mario Zindel', 'fliege') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000302', 2, 'Julia Hardegger', 'Braut', 'Cynthia Lechmann', 'schleier') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000303', 3, 'Helen Hardegger', 'Brautmutter', 'Esther Parpan', 'damenhut') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000304', 4, 'Irmgard Albin', 'Trauernde Witwe', 'Sabina Schär', 'witwe') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000305', 5, 'Kevin Pfister', 'Lehrling im Bestattungsinstitut', 'Nick Michel', 'kappe') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000306', 6, 'Ivan Koslowski', 'Mafiaboss', 'Erio Zoppi', 'gangster') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000307', 7, 'Martina Imhof', 'Elektrikerin', 'Fiona Neri', 'helm') on conflict do nothing;
insert into public.rollen (id, sort, rolle, beschreibung, name, figur) values ('00000000-0000-4000-8000-000000000308', 8, 'Patricia', 'Leichtes Mädchen von der Herzchen-Bar', 'Svenja Caviezel', 'herz') on conflict do nothing;
