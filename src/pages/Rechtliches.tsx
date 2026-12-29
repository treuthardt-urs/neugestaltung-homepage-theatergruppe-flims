import { useEffect } from "react";
import { Fuss, Kopf } from "../lib/rahmen";
const Mail = () => <a href="mailto:info@theatergruppeflims.ch">info@theatergruppeflims.ch</a>;
export default function Rechtliches() {
  useEffect(() => { document.title = "Impressum und Datenschutz | Theatergruppe Flims"; }, []);
  return <><Kopf /><main className="band"><div className="legal"><h1 className="seite">Impressum und Datenschutz</h1>
    <h2>Impressum</h2><p>Theatergruppe Flims, Verein<br />Via las Pleuncas 15<br />7017 Flims Dorf, Schweiz<br /><Mail /></p><p>Vertreten durch Mario Zindel, Präsident</p>
    <h2>Wer für deine Daten verantwortlich ist</h2><p>Verantwortlich ist die Theatergruppe Flims. Fragen zum Datenschutz schickst du an <Mail /> oder per Post an die Adresse oben. Es gilt das Schweizer Datenschutzgesetz.</p>
    <h2>Wenn du die Website besuchst</h2><p>Du kannst die Website ohne Anmeldung nutzen. Damit sie angezeigt wird und sicher läuft, verarbeitet unser Anbieter Lovable (Lovable Labs, Schweden und USA) technische Daten wie IP-Adresse, Zeitpunkt, Browser und Gerät.</p><p>Lovable erstellt für uns auch eine Besucherstatistik: aufgerufene Seiten, ungefährer Ort, Gerätetyp und woher der Besuch kam. Wir nutzen sie nur, um die Website zu verbessern, und nicht, um einzelne Personen zu erkennen. Werbung schalten wir keine.</p>
    <h2>Wenn du uns schreibst oder anrufst</h2><p>Wir verwenden deine Kontaktdaten und deine Nachricht, um dir zu antworten, Tickets zu reservieren oder deine Mitgliedschaft zu besprechen. Unsere E-Mails laufen über Hostpoint in der Schweiz. Wir löschen die Angaben, sobald wir sie nicht mehr brauchen und keine gesetzliche Pflicht zur Aufbewahrung besteht.</p>
    <h2>Anmeldung für Mitglieder</h2><p>Wer diese Website pflegt, meldet sich mit einem Code per E-Mail an. Dafür speichern wir Name, E-Mail-Adresse und Aufgabe sowie einen Verlauf der Änderungen. Der Browser speichert ausserdem die Anmeldung auf dem Gerät. Die Daten liegen bei Lovable und seinen technischen Dienstleistern. Den Zugang löschen wir, wenn jemand die Aufgabe abgibt.</p>
    <h2>Fotos, Videos und Namen</h2><p>Wir zeigen Bilder von Aufführungen und aus dem Vereinsleben und nennen Mitglieder und Mitwirkende mit Namen, um über unser Theater zu berichten. Du bist zu sehen oder genannt und möchtest das nicht? Schreib uns, dann entfernen wir den Inhalt.</p>
    <h2>YouTube, Instagram und Facebook</h2><p>Videos von YouTube laden erst, wenn du auf «Video von YouTube abspielen» tippst. Dann erhält Google Daten wie deine IP-Adresse, auch in den USA. Zu Instagram und Facebook führen nur Links. Dort gelten die Regeln von Meta.</p>
    <h2>Daten im Ausland</h2><p>Durch Lovable und seine Dienstleister können Daten in Länder Europas, in die USA und in weitere Länder gelangen. Für Länder ohne gleichwertigen Datenschutz stützt sich Lovable auf anerkannte Standardvertragsklauseln. Mehr dazu steht in der <a href="https://lovable.dev/privacy">Datenschutzerklärung von Lovable</a>.</p>
    <h2>Deine Rechte</h2><p>Du kannst Auskunft über deine Daten verlangen, sie berichtigen oder löschen lassen und ihrer Bearbeitung widersprechen. Schreib dafür an <Mail />. Du kannst dich auch an den <a href="https://www.edoeb.admin.ch">Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten</a> wenden.</p>
    <p className="small">Stand: Dezember 2026</p></div></main><Fuss /></>;
}
