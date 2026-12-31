import { Navigate, useSearchParams } from "react-router-dom";
import Banner from "../components/Banner.jsx";
import CardGrid from "../components/CardGrid.jsx";
import Seo from "../components/Seo.jsx";
import { getPoleCopy, poles } from "../data/poles.js";
import { useLanguage } from "../i18n.jsx";

export default function Expertises() {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  const tab = params.get("tab"); // anciens liens ?tab=
  if (tab) return <Navigate to={"/expertises/" + tab} replace />;

  const items = poles.map((pole) => getPoleCopy(pole, t)).map((item) => ({ to: "/expertises/" + item.id, image: item.image, title: item.title, text: item.desc }));

  return (
    <>
      <Seo path="/expertises" titleFr="Pôles d'Expertise Eau & Hydraulique | PIRELEM Maroc" titleEn="Water & Hydraulic Expertise | PIRELEM Morocco"
        descFr="Traitement des eaux usées, eaux de process, stations de pompage, relevage, osmose inverse, dessalement et négoce d'équipements au Maroc."
        descEn="Wastewater treatment, process water, pumping stations, lift stations, reverse osmosis, desalination, and equipment supply in Morocco." />
      <Banner tag={t("expertisePage.tag")} title={t("expertisePage.title")} strong={t("expertisePage.strong")}>{t("expertisePage.intro")}</Banner>
      <CardGrid items={items} />
    </>
  );
}
