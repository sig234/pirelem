import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Droplets,
  Settings,
  Factory,
  CircleArrowUp,
  Wrench,
} from "lucide-react";
import { expertises } from "../data/expertises.js";
import AboutIntro from "../components/AboutIntro.jsx";
import Stats from "../components/Stats.jsx";
import Reveal from "../components/Reveal.jsx";
import Arrow from "../components/Arrow.jsx";
import { getExpertiseCopy } from "../data/expertises.js";
import { useLanguage } from "../i18n.jsx";
import PartnersMarquee from "../components/PartnersMarquee.jsx";
import Seo from "../components/Seo.jsx";

// "waves-horizontal" is missing from this lucide-react version, so it is drawn here with the same paths as the original
function WavesHorizontal({ size = 24, strokeWidth = 2, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
      <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />
      <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />
    </svg>
  );
}

const icons = {
  Droplets,
  Settings,
  Factory,
  CircleArrowUp,
  WavesHorizontal,
  Wrench,
};

const slides = [
  { src: "/images/hero1.png", altKey: "home.slideWater" },
  { src: "/images/about1.png", altKey: "home.slideIndustry" },
  { src: "/images/osmose.png", altKey: "home.slideDesalination" },
];
const pad = (n) => String(n).padStart(2, "0");
const fade = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay },
});

export default function Home() {
  const [i, setI] = useState(0);
  const { t } = useLanguage();
  const localizedExpertises = expertises.map((item) =>
    getExpertiseCopy(item, t),
  );

  // autoplay every 6s; the timer restarts after each change (also after a manual click)
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <>
      <Seo
        path="/"
        titleFr="PIRELEM | Traitement des Eaux & Ingénierie Hydraulique Maroc"
        titleEn="PIRELEM | Water Treatment & Hydraulic Engineering Morocco"
        descFr="PIRELEM à Casablanca : études, travaux et exploitation clés en main en traitement des eaux, osmose inverse et stations de pompage au Maroc."
        descEn="PIRELEM in Casablanca: turnkey water treatment, reverse osmosis, pumping stations, and hydraulic engineering across Morocco."
      />

      {/* ---------- HERO ---------- */}
      <section className="relative h-screen min-h-[680px] overflow-hidden bg-[#050E1A]">
        {slides.map((s, k) => (
          <div
            key={s.src}
            className={
              "absolute inset-0 transition-opacity duration-1000 " +
              (k === i ? "opacity-100" : "opacity-0")
            }
          >
            <img
              src={s.src}
              alt={t(s.altKey)}
              className="w-full h-full object-cover ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050E1A]/85 via-[#050E1A]/55 to-[#050E1A]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050E1A]/70 via-transparent to-transparent" />
          </div>
        ))}

        <div className="relative z-10 h-full flex flex-col justify-center container mx-auto px-8">
          <div className="max-w-3xl">
            <motion.div {...fade(0.1)} className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-[#00A859]" />
              <span className="text-[#00A859] text-xs font-bold tracking-[0.25em] uppercase">
                {t(slides[i].altKey)}
              </span>
            </motion.div>
            <motion.h1
              {...fade(0.25)}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6"
            >
              {t("home.heroTitle")}
              <br />
              <span className="gradient-text">{t("home.heroHighlight")}</span>
              <br />
              <span className="text-white/50 text-2xl md:text-3xl font-light tracking-widest">
                {t("home.heroSubtitle")}
              </span>
            </motion.h1>
            <motion.p
              {...fade(0.4)}
              className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl mb-3"
            >
              {t("home.heroDescription")}
            </motion.p>
            <motion.p
              {...fade(0.5)}
              className="text-[#00A859] text-xs font-bold tracking-[0.2em] uppercase mb-12"
            >
              {t("home.process")}
            </motion.p>
            <motion.div {...fade(0.6)} className="flex flex-wrap gap-4">
              <Link
                to="/expertises"
                className="inline-flex items-center gap-3 bg-[#00A859] hover:bg-[#009049] text-white px-8 py-4 font-semibold tracking-wide transition-all duration-200 hover:shadow-xl hover:shadow-emerald-900/30 text-sm"
              >
                {t("home.expertiseButton")} <Arrow />
              </Link>
              <Link
                to="/devis"
                className="inline-flex items-center gap-3 border border-white/30 hover:border-[#00A859] text-white px-8 py-4 font-semibold tracking-wide transition-all duration-200 text-sm hover:bg-[#00A859]/10"
              >
                {t("home.quoteButton")}
              </Link>
            </motion.div>
          </div>
        </div>

        {/* slide dots + counter */}
        <div className="absolute bottom-10 right-10 z-10 flex items-center gap-4">
          <div className="flex gap-2">
            {slides.map((s, k) => (
              <button
                key={s.src}
                aria-label={t("home.slideLabel") + " " + (k + 1)}
                onClick={() => setI(k)}
                className={
                  "transition-all duration-300 rounded-full h-2 " +
                  (k === i
                    ? "w-8 bg-[#00A859]"
                    : "w-2 bg-white/30 hover:bg-white/60")
                }
              />
            ))}
          </div>
          <span className="text-white/50 text-xs font-mono tracking-widest">
            {pad(i + 1)} / {pad(slides.length)}
          </span>
        </div>

        {/* bouncing scroll hint */}
        <motion.a
          href="#apropos"
          aria-label={t("home.scroll")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 cursor-pointer"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ChevronDown size={22} />
        </motion.a>
      </section>

      {/* ---------- ABOUT ---------- */}
      <AboutIntro id="apropos" />

      {/* ---------- EXPERTISES ---------- */}
      <section
        id="expertises"
        className="py-28 bg-white border-t-[3px] border-[#00A859]"
      >
        <div className="container mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-end mb-20">
            <Reveal y={30}>
              <span className="line-separator mb-6" />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0A2540] leading-tight">
                {t("home.expertiseHeading")}
                <br />
                {t("home.expertiseSubheading")}
              </h2>
            </Reveal>
            <Reveal y={20}>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                {t("home.expertiseIntro")}
              </p>
              <p className="text-gray-400 leading-relaxed">
                {t("home.expertiseDetail")}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-gray-100">
            {localizedExpertises.map((e, k) => {
              const Icon = icons[e.icon];
              return (
                <Reveal
                  key={e.id}
                  y={20}
                  delay={(k % 3) * 0.1}
                  className="contents"
                >
                  <article className="card-line group border-r border-b border-gray-100 bg-white hover:bg-[#F8FAFC] transition-colors duration-300 p-10 flex flex-col relative">
                    <span className="absolute top-6 right-8 text-[72px] font-black text-gray-50 leading-none select-none pointer-events-none transition-colors group-hover:text-gray-100">
                      {pad(k + 1)}
                    </span>
                    <div className="w-14 h-14 bg-[#00A859]/10 rounded-xl flex items-center justify-center mb-8 group-hover:bg-[#00A859] transition-colors duration-300">
                      <Icon
                        size={26}
                        strokeWidth={1.5}
                        className="text-[#00A859] group-hover:text-white transition-colors duration-300"
                      />
                    </div>
                    <p className="text-[#00A859] text-xs font-bold tracking-[0.2em] uppercase mb-2">
                      {e.sub}
                    </p>
                    <h3 className="text-xl font-bold text-[#0A2540] mb-4 leading-snug">
                      {e.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                      {e.desc}
                    </p>
                    <Link
                      to={"/expertises?tab=" + e.id}
                      className="inline-flex items-center gap-3 text-sm font-semibold text-[#0A2540] group-hover:text-[#00A859] transition-colors"
                    >
                      {t("home.learnMore")} <Arrow />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <Stats />

      {/* ---------- PARTNERS ---------- */}
      <PartnersMarquee />

      {/* ---------- CTA ---------- */}
      <section className="relative py-24 bg-[#050E1A] overflow-hidden border-t-[3px] border-[#00A859]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=2000&q=60"
            alt=""
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-[#050E1A]/70" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00A859]/60 to-transparent" />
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
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                {t("home.ctaDescription")}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/devis"
                  className="inline-flex items-center gap-3 bg-[#00A859] hover:bg-[#009049] text-white px-8 py-4 font-semibold tracking-wide transition-all text-sm hover:shadow-xl hover:shadow-emerald-900/30"
                >
                  {t("home.freeQuote")} <Arrow />
                </Link>
                <a
                  href="tel:+212621814165"
                  className="inline-flex items-center gap-3 border border-white/20 hover:border-[#00A859] text-white px-8 py-4 font-semibold tracking-wide transition-all text-sm hover:bg-[#00A859]/10"
                >
                  (+212) 6.21.81.41.65
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
