import { Link } from "react-router-dom";
import { CircleCheckBig } from "lucide-react";
import Reveal from "./Reveal.jsx";
import Arrow from "./Arrow.jsx";
import { useLanguage } from "../i18n.jsx";

export default function AboutIntro({ id = "apropos" }) {
  const { t } = useLanguage();
  const points = [1, 2, 3, 4, 5].map((n) => t("aboutIntro.point" + n));

  return (
    <section
      id={id}
      className="py-28 bg-[#F8FAFC] border-t-[3px] border-[#00A859] overflow-hidden"
    >
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <Reveal x={-40} className="relative">
            <div className="relative pr-12">
              <img
                src="/images/about1.png"
                alt={t("aboutIntro.imageAlt")}
                className="w-full h-[480px] object-cover shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/30 to-transparent" />
            </div>
            <div className="absolute top-8 -right-0 bg-[#00A859] text-white p-7 text-center shadow-2xl">
              <div className="text-5xl font-black leading-none">20</div>
              <div className="text-xs font-bold tracking-widest uppercase mt-1.5 opacity-90">
                {t("aboutIntro.years")}
              </div>
            </div>
            <div className="absolute -bottom-6 left-0 w-24 h-1 bg-[#00A859]" />
          </Reveal>

          <Reveal x={40}>
            <span className="line-separator mb-6" />
            <h2 className="text-4xl md:text-5xl font-black text-[#0A2540] leading-tight mb-8">
              {t("aboutIntro.title")}
              <br />
              {t("aboutIntro.title2")}
              <br />
              <span className="gradient-text">{t("aboutIntro.title3")}</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-5">
              {t("aboutIntro.paragraph1")}
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              {t("aboutIntro.paragraph2")}
            </p>
            <div className="space-y-3.5 mb-10">
              {points.map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <CircleCheckBig
                    size={18}
                    className="text-[#00A859] flex-shrink-0 mt-0.5"
                  />
                  <span className="text-[#0A2540] font-semibold">{p}</span>
                </div>
              ))}
            </div>
            <Link
              to="/expertises"
              className="inline-flex items-center gap-3 bg-[#0A2540] hover:bg-[#00A859] text-white px-8 py-4 font-semibold tracking-wide transition-all duration-300 text-sm"
            >
              {t("aboutIntro.discover")} <Arrow />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
