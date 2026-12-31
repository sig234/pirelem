import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import CtaDevis from "./CtaDevis.jsx";
import Footer from "./Footer.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";
import Chatbot from "./Chatbot.jsx";

// Scrolls to #hash targets (e.g. /about#mission) or to the top on page change
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Outlet />
      </main>
      {pathname.replace(/\/+$/, "") !== "/devis" && <CtaDevis />}
      <Footer />
      <WhatsAppButton />
      <Chatbot />
    </>
  );
}
