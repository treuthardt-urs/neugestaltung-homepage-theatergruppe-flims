# Domain umstellen: Hostpoint auf Lovable

Auftrag für Claude mit Zugriff auf Chrome. Ziel: `theatergruppeflims.ch` und `www.theatergruppeflims.ch` zeigen auf das Lovable-Projekt. **E-Mail bleibt unverändert bei Hostpoint.** Antworte auf Deutsch, einfach und kurz, mit «ss».

## Regeln
1. Die Person meldet sich bei Hostpoint und Lovable **selbst** an. Nie nach Passwörtern oder Codes fragen und keine eintippen.
2. Vor dem ersten Speichern bei Hostpoint eine Tabelle zeigen (Name, Typ, alter Wert, neuer Wert) und auf ein **Ja** warten.
3. Nur die Einträge unter «Was sich ändert» anfassen. Sieht etwas anders aus als hier beschrieben: anhalten und fragen.
4. Neue Werte nur aus dem Lovable-Fenster kopieren, nie raten oder aus dem Gedächtnis nehmen.
5. Nichts kaufen, nichts kündigen, die Domain nicht transferieren, kein Webhosting und keine Mailkonten löschen.
6. Keine Zugangsdaten und keine E-Mail-Adressen von Mitgliedern in dieses öffentliche Repository schreiben.

## Vorher prüfen
- [ ] Lovable meldet den Import als fertig, und die Prüfliste in `LOVABLE.md` ist bestanden.
- [ ] Der Testmodus ist aus: Unter `/pflege` steht kein gelber Hinweis «Testmodus».
- [ ] Der Verein hat Texte, Namen, Fotos und Impressum freigegeben.
- [ ] Das Projekt ist mit «Publish» veröffentlicht und läuft unter seiner `lovable.app`-Adresse.
- [ ] Der Lovable-Workspace hat ein bezahltes Abo (nötig für eine eigene Domain).

Fehlt etwas davon, die Domain noch nicht umstellen.

## Stand der DNS-Einträge am 29. Dezember 2026
Öffentlich abgefragt. Zuerst mit der Zone bei Hostpoint vergleichen und ein Bildschirmfoto der ganzen Zone sichern.

| Name | Typ | Wert | Was tun |
|---|---|---|---|
| `theatergruppeflims.ch` | A | `217.26.53.54` | **ändern** |
| `www` | A | `217.26.53.54` | **ändern oder neu anlegen**, siehe unten |
| `theatergruppeflims.ch` | NS | `ns`, `ns2`, `ns3.hostpoint.ch` | lassen |
| `theatergruppeflims.ch` | MX | 10 `mx1.mail.hostpoint.ch`, 10 `mx2.mail.hostpoint.ch` | lassen (E-Mail) |
| `theatergruppeflims.ch` | TXT | `v=spf1 redirect=spf-permissive.mail.hostpoint.ch` | lassen (E-Mail) |
| `mail` | CNAME | `pop.mail.hostpoint.ch` | lassen (E-Mail) |
| `autodiscover` | CNAME | `autoconfig-nonssl.mail.hostpoint.ch` | lassen (E-Mail) |
| `autoconfig` | CNAME | `autoconfig.mail.hostpoint.ch` | lassen (E-Mail) |
| beliebige Unteradresse, vermutlich `*` | A | `217.26.53.54` | lassen |

- Es gibt keine AAAA- und keine CAA-Einträge.
- DNSSEC ist aktiv. Darum die **Nameserver bei Hostpoint lassen** und DNSSEC nicht anfassen.
- **Achtung `www`:** Alle Unteradressen antworten mit `217.26.53.54`, es gibt also wohl einen Sammel-Eintrag (`*`). Hat `www` keine eigene Zeile, eine neue für `www` anlegen. Den Sammel-Eintrag nicht ändern.

## Schritt 1: Lovable
1. Projekt öffnen, **More → Domains**, bei «Connect a domain you own» auf **Connect**.
2. `theatergruppeflims.ch` eingeben, **Continue**. Falls gefragt: **I already own this domain**, nicht kaufen.
3. **Root domain** wählen. Die Weiterleitung von `www` eingeschaltet lassen.
4. **Connect a different way**, dann **Set up manually**. Die automatische Einrichtung nicht verwenden.
5. Alle angezeigten Einträge vollständig kopieren. Fenster offen lassen.

## Schritt 2: Hostpoint
Control Panel → Domains → `theatergruppeflims.ch` → DNS-Zone bearbeiten («Edit DNS zone»).

### Was sich ändert
| Name | Typ | Neuer Wert |
|---|---|---|
| `theatergruppeflims.ch` (oder `@`, oder leer) | A | IP-Adresse aus Lovable |
| `www` | A | IP-Adresse aus Lovable für `www` |
| `_lovable` | TXT | `lovable_verify=...` aus Lovable |
| `_lovable.www` | TXT | `lovable_verify=...` aus Lovable für `www`, falls angezeigt |
| beide Namen | AAAA | nur falls Lovable einen Wert anzeigt |

- Pro Name darf nur der A-Eintrag aus Lovable übrig bleiben, der alte Wert `217.26.53.54` muss dort weg.
- Den TXT-Eintrag mit `v=spf1` stehen lassen. Die neuen TXT-Einträge kommen dazu.
- Lässt sich der A-Eintrag nicht bearbeiten, weil er mit dem Webhosting verknüpft ist: anhalten, zeigen und fragen.

## Schritt 3: Prüfen
1. In Lovable auf **Done**, später **⋯ → Check again**, bis **Active** steht. Lovable nennt bis zu 72 Stunden, oft geht es deutlich schneller.
2. Einträge von aussen abfragen (Typ und Name anpassen):
   ```
   curl "https://dns.google/resolve?name=theatergruppeflims.ch&type=A"
   ```
   A für beide Namen = Werte aus Lovable. MX, SPF, `mail`, `autodiscover` und `autoconfig` = unverändert wie oben.
3. `https://theatergruppeflims.ch` und `https://www.theatergruppeflims.ch` öffnen: neue Website, Schloss im Browser, `www` leitet weiter.
4. `/pflege` öffnen: Anmeldung mit Code klappt.
5. Eine E-Mail **an** und eine **von** `info@theatergruppeflims.ch` senden. Beide müssen ankommen.

## Falls etwas schiefgeht
- Die Website erscheint nicht: Werte mit Lovable vergleichen und warten. Nicht mehrmals umstellen.
- E-Mail geht nicht: MX, SPF, `mail`, `autodiscover` und `autoconfig` mit der Tabelle oben vergleichen und wiederherstellen.
- Zurück zum alten Stand: A von Domain und `www` wieder auf `217.26.53.54`. Das bringt nur die alte Adresse zurück, nicht die neue Website.
