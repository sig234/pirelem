import { useState } from "react";
import Banner from "../components/Banner.jsx";
import { useLanguage } from "../i18n.jsx";
import Seo from "../components/Seo.jsx";

const projects = [
  { title: "projects.project1", category: "projects.category1", image: "water_treatment_plant_1786389558168.jpg" },
  { title: "projects.project2", category: "projects.category2", image: "desalination_facility_1786389566728.jpg" },
  { title: "projects.project3", category: "projects.category3", image: "pumping_station_1786389581305.jpg" },
  { title: "projects.project4", category: "projects.category4", image: "process_water_1786389589548.jpg" },
  { title: "projects.project5", category: "projects.category5", image: "pumping_station_1786389581305.jpg" },
  { title: "projects.project6", category: "projects.category6", image: "water_treatment_plant_1786389558168.jpg" },
];
const categories = ["projects.all", ...new Set(projects.map((project) => project.category))];

export default function Realisations() {
  const { t } = useLanguage();
  const [cat, setCat] = useState("projects.all");
  const shown = projects.filter((project) => cat === "projects.all" || project.category === cat);

  return (
    <>
    <Seo
  path="/realisations"
  titleFr="Nos Réalisations | PIRELEM Maroc"
  titleEn="Our Projects | PIRELEM Morocco"
  descFr="Stations d'épuration, usines de dessalement, stations de pompage et relevage réalisées par PIRELEM au Maroc."
  descEn="Wastewater treatment plants, desalination facilities, pumping stations, and lift stations delivered by PIRELEM in Morocco."
/>
      <Banner
        tag={t("projects.tag")}
        title={t("projects.title")}
        strong={t("projects.strong")}
      >
        {t("projects.intro")}
      </Banner>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-8">
          {/* ---------- Filters ---------- */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setCat(category)}
                className={
                  "rounded-full py-2 px-3 transition-all duration-300 border " +
                  (category === cat
                    ? "bg-[#0A2540] border-[#0A2540] text-white shadow-xl shadow-[#0A2540]/30"
                    : "bg-white border-gray-200 text-gray-500 hover:border-[#00A859] hover:text-[#0A2540]")
                }
              >
                {t(category)}
              </button>
            ))}
          </div>

          {/* ---------- Projects ---------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((project) => (
              <article
                key={project.title}
                className="group relative h-[420px] md:h-[540px] rounded-2xl overflow-hidden shadow-xl bg-[#0A2540] transition-transform duration-500 hover:scale-[1.03] hover:z-10"
              >
                <img
                  src={"/images/realisations/" + project.image}
                  alt={t(project.title)}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050E1A] via-[#050E1A]/60 to-transparent to-60%" />

                <div className="absolute inset-x-0 bottom-0 p-8 text-center">
                  <span className="block text-[#00A859] uppercase">
                    {t(project.category)}
                  </span>
                  <span className="block w-10 h-[2px] bg-[#00A859] mx-auto my-4" />
                  <h3 className="text-white uppercase">{t(project.title)}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
