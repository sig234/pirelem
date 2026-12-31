import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import Arrow from "./Arrow.jsx";
import { useLanguage } from "../i18n.jsx";

export default function CtaDevis() {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 bg-[#050E1A] overflow-hidden border-t-[3px] border-[#00A859]">
      <img src="/images/realisations/water_treatment_plant_1786389558168.jpg" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-10" />
      <div className="relative z-10 container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal x={-30}>
            <span className="line-separator mb-6" />
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              {t("home.ctaTitle")}
              <br />
              <span className="gradient-text">{t("home.ctaHighlight")}</span>
            </h2>
          </Reveal>
          <Reveal x={30}>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">{t("home.ctaDescription")}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/devis" className="inline-flex items-center gap-3 bg-[#00A859] hover:bg-[#009049] text-white px-8 py-4 font-semibold text-sm">
                {t("home.freeQuote")} <Arrow />
              </Link>
              <a href="tel:+212621814165" className="inline-flex items-center border border-white/20 hover:border-[#00A859] text-white px-8 py-4 font-semibold text-sm">
                (+212) 6.21.81.41.65
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
