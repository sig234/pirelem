import Reveal from "./Reveal.jsx";
import { useLanguage } from "../i18n.jsx";

export default function Stats() {
  const { t } = useLanguage();
  const items = [
    ["20+", t("stats.years")],
    ["150+", t("stats.installations")],
    ["300+", t("stats.clients")],
    ["100%", t("stats.turnkey")],
  ];

  return (
    <section className="py-0 bg-[#0A2540] border-t-[3px] border-[#00A859]">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        {items.map(([n, l], i) => (
          <Reveal key={l} y={20} delay={i * 0.1} className="py-16 px-8 text-center">
            <div className="text-5xl md:text-6xl font-black text-[#00A859] mb-2 tracking-tight">{n}</div>
            <div className="text-gray-400 text-xs tracking-[0.15em] uppercase font-medium">{l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
