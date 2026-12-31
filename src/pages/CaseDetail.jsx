import { Link, Navigate, useParams } from "react-router-dom";
import { cases } from "../data/cases.js";
import { poles } from "../data/poles.js";
import PageHeader from "../components/PageHeader.jsx";
import Seo from "../components/Seo.jsx";

export default function CaseDetail() {
  const { slug } = useParams();
  const c = cases.find((x) => x.slug === slug);
  if (!c) return <Navigate to="/realisations" replace />;
  const title = c.title + " | PIRELEM";
  const desc = (c.title + ", " + c.lieu + " : " + c.filiere + ".").slice(0, 160);

  return (
    <>
      <Seo path={"/realisations/" + slug} titleFr={title} titleEn={title} descFr={desc} descEn={desc} />
      <PageHeader crumb="Réalisations" crumbTo="/realisations" title={c.title}>{c.lieu}</PageHeader>
      <article className="container mx-auto px-8 py-16 max-w-4xl">
        {/* <p className="mb-6 border-l-4 border-[#00A859] bg-[#F8FAFC] p-4 text-sm">Cas type illustratif. Les données sont indicatives.</p> */}
        <img src={c.image} alt={c.title} className="w-full h-[260px] md:h-[400px] object-cover mb-10" />
        {[["Le défi", c.defi], ["La solution", c.solution], ["Le résultat visé", c.resultat], ["Filière technique", c.filiere], ["Mode d'intervention", c.mode]].map(([h, p]) => (
          <section key={h} className="mb-8">
            <h2 className="text-2xl font-black text-[#0A2540] mb-2">{h}</h2>
            <p className="leading-relaxed">{p}</p>
          </section>
        ))}
        
      </article>
    </>
  );
}
