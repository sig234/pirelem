import { Link } from "react-router-dom";
import Banner from "../components/Banner.jsx";
import Seo from "../components/Seo.jsx";
import { cases } from "../data/cases.js";
import { useLanguage } from "../i18n.jsx";

function CaseCard({ item }) {
  const done = item.etat === "Réceptionné";
  const meta = [item.lieu, item.annee, item.capacite].filter(Boolean).join(", ");

  return (
    <Link to={"/realisations/" + item.slug} className="group flex flex-col border border-gray-200 hover:border-[#00A859] bg-white">
      {item.image && <img src={item.image} alt={item.title} loading="lazy" className="w-full h-52 object-cover" />}
      <div className="p-6 flex flex-col flex-grow">
        <h1 className="text-xl font-bold text-[#0A2540] mb-3 group-hover:text-[#00A859]">{item.title}</h1>
        {item.soustitle && <p className="text-md font-semibold text-black mb-2">{item.soustitle}</p>}
        {item.client && <p className="text-sm mb-1">Client : <strong className="text-[#0A2540]">{item.client}</strong></p>}
        {meta && <p className="text-sm mb-5">{meta}</p>}
        <span className={"mt-auto self-start rounded-full border px-4 py-1 text-xs font-bold " +
          (done ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-sky-300 bg-sky-50 text-sky-800")}>
          {item.etat}
        </span>
      </div>
    </Link>
  );
}

export default function Realisations() {
  const { t } = useLanguage();

  return (
    <>
      <Seo path="/realisations"
        titleFr="Réalisations : pompage, relevage et osmose inverse au Maroc | PIRELEM"
        titleEn="Projects: pumping, lift stations and reverse osmosis in Morocco | PIRELEM"
        descFr="Projets PIRELEM au Maroc : stations des eaux pluviales, traitement des eaux usées, osmose inverse, surpresseurs et stations de pompage."
        descEn="PIRELEM projects in Morocco: stormwater stations, wastewater treatment, reverse osmosis, booster sets and pumping stations." />
      <Banner tag={t("projects.tag")} title={t("projects.title")} strong={t("projects.strong")}>{t("projects.intro")}</Banner>
      <div className="container mx-auto px-8 py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cases.map((c) => <CaseCard key={c.slug} item={c} />)}
      </div>
    </>
  );
}