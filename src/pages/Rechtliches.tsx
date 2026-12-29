import { Link } from "react-router-dom";
export default function Rechtliches() {
  return <main className="band"><div className="legal"><p><Link to="/">Zurück zur Startseite</Link></p><h1 style={{ fontSize: 42 }}>Impressum und Datenschutz</h1>
    <h2>Verantwortlich</h2><p>Theatergruppe Flims<br />Via las Pleuncas 15<br />7017 Flims Dorf<br /><a href="mailto:info@theatergruppeflims.ch">info@theatergruppeflims.ch</a></p>
    <h2>Besuch der Website</h2><p>Du kannst diese Website ohne Anmeldung nutzen. Wir setzen keine Werbung und keine Analyse-Werkzeuge ein. Beim Aufruf verarbeitet unser Hosting-Anbieter Lovable technische Angaben wie deine IP-Adresse, damit die Seite ausgeliefert werden kann. Das kann auch im Ausland geschehen.</p>
    <h2>Videos von YouTube</h2><p>YouTube-Videos laden erst, wenn du auf «Video von YouTube abspielen» tippst. Dann werden Daten an Google übertragen.</p>
    <h2>Anmeldung für Mitglieder</h2><p>Für Mitglieder, die diese Website pflegen, speichern wir Name, E-Mail-Adresse und einen Verlauf ihrer Änderungen.</p>
    <h2>Fotos und Namen</h2><p>Du bist auf einem Foto zu sehen oder namentlich genannt und möchtest das nicht? Schreib uns, dann entfernen wir den Inhalt. Unter derselben Adresse erhältst du Auskunft über deine Daten.</p></div></main>;
}
