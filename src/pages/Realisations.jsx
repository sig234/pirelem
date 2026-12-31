import Banner from "../components/Banner.jsx";
import CardGrid from "../components/CardGrid.jsx";
import Seo from "../components/Seo.jsx";
import { cases } from "../data/cases.js";
import { useLanguage } from "../i18n.jsx";

export default function Realisations() {
  const { t } = useLanguage();
  const items = cases.map((c) => ({ to: "/realisations/" + c.slug, image: c.image, title: c.title, text: c.lieu }));

  return (
    <>
      <Seo path="/realisations" titleFr="Projets de Traitement des Eaux au Maroc | PIRELEM" titleEn="Water Treatment Projects in Morocco | PIRELEM"
        descFr="Cas types : station d'épuration, osmose inverse, pompage et relevage au Maroc."
        descEn="Sample cases: wastewater treatment, reverse osmosis, pumping and lift stations in Morocco." />
      <Banner tag={t("projects.tag")} title={t("projects.title")} strong={t("projects.strong")}>{t("projects.intro")}</Banner>
      {/* <p className="container mx-auto px-8 pt-8 text-sm">Cas types illustratifs, données indicatives.</p> */}
      <CardGrid items={items} />
    </>
  );
}
