import { Link, Navigate, useParams } from "react-router-dom";
import { cases, getCaseFacts, getCaseSeo } from "../data/cases.js";
// import { poles } from "../data/poles.js";
import PageHeader from "../components/PageHeader.jsx";
import Seo from "../components/Seo.jsx";

export default function CaseDetail() {
  const { slug } = useParams();
  const c = cases.find((x) => x.slug === slug);
  if (!c) return <Navigate to="/realisations" replace />;

  const { title, desc } = getCaseSeo(c);
  // const relatedPoles = poles.filter((p) => c.poles.includes(p.id));

  return (
    <>
      <Seo path={"/realisations/" + slug} titleFr={title} titleEn={title} descFr={desc} descEn={desc} />
      <PageHeader crumb="Réalisations" crumbTo="/realisations" title={c.title}>{c.lieu}</PageHeader>

      <article className="container mx-auto px-8 py-16 max-w-4xl">
        {c.image && <img src={c.image} alt={c.title} className="w-full h-[260px] md:h-[400px] object-cover mb-10" />}

          {c.description && (
            <section className="mb-10">
              <h2 className="text-2xl font-black text-[#0A2540] mb-3">Description du projet</h2>
              {c.description.split("\n\n").map((p, i) => <p key={i} className="leading-relaxed mb-4">{p}</p>)}
            </section>
          )}


        <dl className="grid sm:grid-cols-2 gap-x-8 mb-10 border-t-[3px] border-[#00A859]">
          {getCaseFacts(c).map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b border-gray-200 py-4">
              <dt>{label}</dt>
              <dd className="font-bold text-[#0A2540] text-right">{value}</dd>
            </div>
          ))}
        </dl>


        {/* {relatedPoles.map((p) => (
          <Link key={p.id} to={"/expertises/" + p.id} className="block font-semibold text-[#00A859] hover:underline">
            Notre expertise : {p.title}
          </Link>
        ))} */}
      </article>
    </>
  );
}
