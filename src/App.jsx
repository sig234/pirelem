import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Expertises from "./pages/Expertises.jsx";
import PoleDetail from "./pages/PoleDetail.jsx";
import Realisations from "./pages/Realisations.jsx";
import CaseDetail from "./pages/CaseDetail.jsx";
import Contact from "./pages/Contact.jsx";
import Devis from "./pages/Devis.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/expertises" element={<Expertises />} />
        <Route path="/expertises/:slug" element={<PoleDetail />} />
        {/* <Route path="/realisations" element={<Realisations />} /> */}
        {/* <Route path="/realisations/:slug" element={<CaseDetail />} /> */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/devis" element={<Devis />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
