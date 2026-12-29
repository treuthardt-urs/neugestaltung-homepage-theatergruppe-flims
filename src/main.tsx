import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "@fontsource/gloock/400.css";
import "@fontsource/figtree/400.css"; import "@fontsource/figtree/600.css"; import "@fontsource/figtree/700.css";
import "./styles.css";
import { DatenProvider } from "./lib/kontext";
import Home from "./pages/Home";
import Pflege from "./pages/Pflege";
import Rechtliches from "./pages/Rechtliches";
import { Archiv, Verein } from "./pages/Verein";
import { Sprung } from "./lib/rahmen";
createRoot(document.getElementById("root")!).render(<StrictMode><DatenProvider><BrowserRouter><Sprung /><Routes>
  <Route path="/verein" element={<Verein />} /><Route path="/archiv" element={<Archiv />} />
  <Route path="/pflege" element={<Pflege />} /><Route path="/rechtliches" element={<Rechtliches />} /><Route path="*" element={<Home />} />
</Routes></BrowserRouter></DatenProvider></StrictMode>);
