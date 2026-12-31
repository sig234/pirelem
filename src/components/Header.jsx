import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, ChevronDown, Menu, X } from "lucide-react";
import Social from "./Social.jsx";
import Arrow from "./Arrow.jsx";
import { useLanguage } from "../i18n.jsx";

const linkCls = ({ isActive }) =>
  "flex items-center gap-1.5 px-4 py-2.5 transition-colors text-[15px] font-semibold tracking-wide rounded-md hover:bg-gray-50 " +
  (isActive ? "text-[#00A859]" : "text-[#0A2540]/80 hover:text-[#0A2540]");

const groupLinks = [
  ["about", "/about#qui-sommes-nous"],
  ["mission", "/about#mission"],
  ["values", "/about#valeurs"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  useEffect(() => setOpen(false), [location]);
  const GlobeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 text-[#0A2540]/70"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const languageSwitch = (
  <div
    role="group"
    className="inline-flex items-center gap-1.5"
    aria-label={t("header.language")}
  >
    <GlobeIcon />
    {["fr", "en"].map((code, index) => (
      <span key={code} className="inline-flex items-center gap-1.5">
        {index > 0 && (
          <span className="text-xs text-[#0A2540]/30" aria-hidden="true">
            /
          </span>
        )}
        <button
          type="button"
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          aria-label={t("header." + (code === "fr" ? "french" : "english"))}
          className={
            "text-xs uppercase transition-colors cursor-pointer " +
            (language === code
              ? "font-bold text-[#0A2540] underline underline-offset-4"
              : "font-medium text-[#0A2540]/60 hover:text-[#0A2540]")
          }
        >
          {code}
        </button>
      </span>
    ))}
  </div>
);
  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0A2540] text-gray-300 text-xs py-2 md:py-2.5">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
          <span className="tracking-wider uppercase font-medium text-gray-400 text-center text-[10px] md:text-xs">
            {t("header.tagline")}
          </span>
          <div className="flex items-center gap-4 md:gap-5">
            <a href="tel:+212621814165" className="flex items-center gap-2 hover:text-[#00A859] transition-colors font-semibold">
              <Phone size={12} />(+212) 621814165  
            </a>
            <Social variant="top" />
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
        <div className="container mx-auto px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex-shrink-0">
              <img src="/images/logo-pirelem.png" alt="PIRELEM" className="h-16 w-auto object-contain" />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              <div className="relative group">
                <NavLink to="/about" className={linkCls}>
                  {t("header.group")} <ChevronDown size={14} className="text-[#0A2540]/60 transition-transform group-hover:rotate-180" />
                </NavLink>
                <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block min-w-[220px]">
                  <div className="bg-white shadow-xl border-t-[3px] border-[#00A859] py-2">
                    {groupLinks.map(([key, to]) => (
                      <Link key={to} to={to} className="block px-5 py-2.5 text-sm font-semibold text-[#0A2540]/80 hover:text-[#00A859] hover:bg-gray-50">{t("header." + key)}</Link>
                    ))}
                  </div>
                </div>
              </div>
              <NavLink to="/expertises" className={linkCls}>{t("header.expertise")}</NavLink>
              {/* <NavLink to="/realisations" className={linkCls}>{t("header.projects")}</NavLink> */}
              <NavLink to="/contact" className={linkCls}>{t("header.contact")}</NavLink>
            </nav>

            <div className="hidden lg:block">{languageSwitch}</div>
            <Link to="/devis"
              className="hidden lg:inline-flex items-center gap-3 bg-[#00A859] hover:bg-[#009049] text-white px-6 py-3 font-semibold text-sm tracking-wide transition-all duration-200 hover:shadow-lg hover:shadow-emerald-900/20">
              {t("header.quote")} <Arrow />
            </Link>

            <button className="lg:hidden text-[#0A2540] p-2" aria-label={t("header.menu")} onClick={() => setOpen(!open)}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-8 py-4 space-y-1">
            <Link to="/about" className="block py-2.5 font-semibold text-[#0A2540]">{t("header.group")}</Link>
            {groupLinks.map(([key, to]) => (
              <Link key={to} to={to} className="block py-2 pl-4 text-sm text-[#0A2540]/70">{t("header." + key)}</Link>
            ))}
            <Link to="/expertises" className="block py-2.5 font-semibold text-[#0A2540]">{t("header.expertise")}</Link>
            {/* <Link to="/realisations" className="block py-2.5 font-semibold text-[#0A2540]">{t("header.projects")}</Link> */}
            <Link to="/contact" className="block py-2.5 font-semibold text-[#0A2540]">{t("header.contact")}</Link>
            <Link to="/devis" className="inline-flex items-center gap-3 bg-[#00A859] text-white px-6 py-3 font-semibold text-sm mt-2">
              {t("header.quote")} <Arrow />
            </Link>
            <div className="pt-3">{languageSwitch}</div>
          </div>
        )}
      </header>
    </>
  );
}
