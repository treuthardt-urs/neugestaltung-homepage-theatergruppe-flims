import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { START, type Daten } from "./daten";
import { laden } from "./speicher";
type Wert = { d: Daten; neu: () => Promise<void>; stand: "laden" | "ok" | "fehler" };
const C = createContext<Wert>(null!);
export const useDaten = () => useContext(C);
export function DatenProvider({ children }: { children: ReactNode }) {
  const [d, setD] = useState<Daten>(START), [stand, setStand] = useState<Wert["stand"]>("laden");
  const neu = useCallback(async () => {
    try { const x = await laden(); setD(x.stueck.length ? x : { ...x, stueck: START.stueck }); setStand("ok"); } catch (e) { console.error(e); setStand("fehler"); }
  }, []);
  useEffect(() => { void neu(); }, [neu]);
  return <C.Provider value={{ d, neu, stand }}>{children}</C.Provider>;
}
