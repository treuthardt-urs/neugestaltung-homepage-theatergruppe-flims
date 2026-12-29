import { Link } from "react-router-dom";
import { Fuss, Galerie, Kopf } from "../lib/rahmen";
import { useEffect } from "react";

const MITGLIEDER = "Milo Beeli,Ursula Bundi,Carli Camenisch,Svenja Caviezel,Adriano Frigo,Maaike Frigo,Heidi Hug,Martin Hug,Seraina Hug,Rico Joos,Cynthia Lechmann,Ursula Manser,Reto Meuli,Ladina Michel,Nick Michel,Fiona Neri,Esther Parpan,Silvana Pleisch,Sabina Schär,Alissa Schneller,Frederik Siebenhaar,Silla Siebenhaar,Gina Spreiter,Andrea Stadler,Pascal Streiff,Reto Walder,Rino Walder,Markus Wirz,Mario Zindel,Erio Zoppi".split(",");
const useTitel = (t: string) => useEffect(() => { document.title = `${t} | Theatergruppe Flims`; }, [t]);

export function Verein() {
  useTitel("Verein");
  return <><Kopf /><main>
    <section className="band"><div className="in two"><div className="stackv" style={{ alignContent: "center" }}><h1 className="seite">Seit 1977 glauben wir daran</h1><p>Am 30. April 1977 gründeten ein paar Theaterbegeisterte die Theatergruppe Flims. Einige im Dorf zweifelten, dass sich so etwas durchsetzt. Die Unerschrockenen versuchten es trotzdem.</p><p>Heute wählt unsere Spielkommission jedes Jahr ein Stück aus. Im September beginnen die Proben, Ende Januar geht der Vorhang auf.</p></div><img className="big" src="/img/geschichte.jpg" alt="Historisches Gruppenbild der Theatergruppe im Freien" /></div></section>
    <section className="band join"><div className="in two"><h2>Unser Höhepunkt neben der Bühne: die Theaterreise</h2><div className="stackv"><p>Mit den Einnahmen der Saison gehen wir jedes Jahr zusammen auf Reise. Jede ist speziell, und lustig wird es immer.</p><p>Auch der Ski- und Wandertag und der Bettagsausflug gehören zu unserem Vereinsjahr.</p><div className="btns"><Link className="btn" to="/#mitmachen">Mitglied werden</Link></div></div></div></section>
    <section className="band"><div className="in two"><div className="stackv"><h2 className="klein">Vorstand</h2><dl><dt>Präsident</dt><dd>Mario Zindel</dd><dt>Kassierin</dt><dd>Maaike Frigo</dd><dt>Aktuarin</dt><dd>Ladina Michel</dd><dt>Beisitz</dt><dd>Cynthia Lechmann, Rino Walder</dd></dl><h2 className="klein" style={{ marginTop: 16 }}>Spielkommission</h2><p>Fiona Neri, Alissa Schneller, Pascal Streiff, Erio Zoppi</p></div><div className="stackv"><h2 className="klein">Unsere Mitglieder</h2><ul className="names">{MITGLIEDER.map(x => <li key={x}>{x}</li>)}</ul></div></div></section>
  </main><Fuss /></>;
}
export function Archiv() {
  useTitel("Archiv");
  return <><Kopf /><main><section className="band"><div className="in stackv" style={{ gap: 32 }}><div className="stackv"><h1 className="seite">Was wir schon gespielt haben</h1><p>Tippe auf ein Stück, um die Fotos anzusehen.</p></div><Galerie /></div></section></main><Fuss /></>;
}
