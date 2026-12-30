import Banner from "../components/Banner.jsx";
import AboutIntro from "../components/AboutIntro.jsx";
import Stats from "../components/Stats.jsx";
import Reveal from "../components/Reveal.jsx";
import { ShieldCheck, Target, Lightbulb, Leaf, Users } from "lucide-react";
import { useLanguage } from "../i18n.jsx";
import Seo from "../components/Seo.jsx";

const values = [
  ["value1", ShieldCheck],
  ["value2", Target],
  ["value3", Lightbulb],
  ["value4", Leaf],
  ["value5", Users],
];

export default function About() {
  const { t } = useLanguage();

  return (
    <>
    <Seo
  path="/about"
  titleFr="Qui sommes-nous | PIRELEM Maroc"
  titleEn="About Us | PIRELEM Morocco"
  descFr="Découvrez PIRELEM à Casablanca : plus de 20 ans d'expertise en ingénierie hydraulique, mission, valeurs et solutions clés en main au Maroc."
  descEn="Discover PIRELEM in Casablanca: over 20 years of hydraulic engineering expertise, mission, values, and turnkey water solutions in Morocco."
/>

      <Banner
        tag={t("about.tag")}
        title={t("about.title")}
        strong={t("about.strong")}
      >
        {t("about.intro")}
      </Banner>

      <AboutIntro id="qui-sommes-nous" />
      <Stats />

      <section className="mission page" id="mission">
        <div className="container mx-auto px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 bg-[#00A859]/10 text-[#00A859] text-xs font-bold px-4 py-2 rounded-full mb-6 tracking-widest uppercase border border-[#00A859]/20">
            {t("about.mission")}
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[#0A2540] mb-10 leading-tight">
            {t("about.missionTitle")}{" "}
            <span className="text-[#00A859]">{t("about.missionPure")}</span>{" "}
            {t("about.missionAnd")}{" "}
            <span className="text-[#00A859]">{t("about.missionSustainable")}</span>{" "}
            {t("about.missionEnd")}
          </h2>
          <p>
            {t("about.missionText")}
          </p>
        </div>
      </section>

      {/* ---------- NOS VALEURS ---------- */}
      <section className="py-28 bg-[#0A2540] overflow-hidden" id="valeurs">
        <div className="container mx-auto px-8">
          <Reveal
            y={30}
            className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 mb-16"
          >
            <div>
              <div className="flex items-center gap-5 mb-4">
                <span className="w-14 h-[2px] bg-[#00A859]" />
                <span className="text-[#00A859] text-xs font-bold tracking-[0.3em] uppercase">
                  {t("about.companyDNA")}
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white leading-none tracking-tight">
                {t("about.valuesTitle")}
              </h2>
            </div>
            <p className="md:border-l md:border-white/10 md:pl-8 md:py-4 max-w-xl text-gray-400 text-lg leading-relaxed">
              {t("about.valuesIntro")}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(([key, Icon], k) => (
              <Reveal
                key={key}
                y={20}
                delay={(k % 3) * 0.1}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 p-10">
                  <div className="w-16 h-16 rounded-xl bg-[#00A859]/20 flex items-center justify-center mb-8">
                    <Icon
                      size={28}
                      strokeWidth={1.5}
                      className="text-[#00A859]"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{t("about." + key + "Title")}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {t("about." + key + "Text")}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
