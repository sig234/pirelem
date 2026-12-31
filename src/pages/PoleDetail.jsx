import { Link, Navigate, useParams } from "react-router-dom";
import { poles } from "../data/poles.js";
import PageHeader from "../components/PageHeader.jsx";
import Seo from "../components/Seo.jsx";

function PoleNav({ pole, title, next }) {
  return (
    <Link to={"/expertises/" + pole.id} className={"group relative block rounded-xl overflow-hidden text-white " + (next ? "text-right" : "")}>
      <img src={pole.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-[#0A2540]/65" />
      <div className="relative h-full p-6 flex flex-col justify-center">
        <span className="text-sm text-gray-200 mb-2">{next ? "Suivant →" : "← Précédent"}</span>
        <span className="text-xl font-bold leading-snug">{title}</span>
      </div>
    </Link>
  );
}

export default function PoleDetail() {
  const { slug } = useParams();
  const index = poles.findIndex((item) => item.id === slug);
  if (index < 0) return <Navigate to="/expertises" replace />;

  const pole = poles[index];
  const total = poles.length;
  const previous = poles[(index - 1 + total) % total];
  const next = poles[(index + 1) % total];

  return (
    <>
      <Seo path={"/expertises/" + slug} titleFr={pole.seoTitle} titleEn={pole.seoTitle} descFr={pole.seoDesc} descEn={pole.seoDesc} />
      <PageHeader crumb="Pôles d'expertise" crumbTo="/expertises" title={pole.h1}>{pole.intro}</PageHeader>

      <article className="container mx-auto px-8 py-16 max-w-6xl">
        <img src={pole.image} alt={pole.h1} className="w-full h-[260px] md:h-[440px] object-cover rounded-xl mb-12" />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            {pole.sections.map((s) => (
              <section key={s.h2} className="mb-10">
                <h2 className="text-2xl font-black text-[#0A2540] mb-3">{s.h2}</h2>
                <p className="leading-relaxed">{s.text}</p>
              </section>
            ))}
          </div>

          <section>
            <h2 className="text-2xl font-black text-[#0A2540] mb-4">Questions fréquentes</h2>
            {pole.faq.map((f) => (
              <details key={f.q} className="border-b border-gray-200 py-4">
                <summary className="cursor-pointer font-semibold text-[#0A2540]">{f.q}</summary>
                <p className="mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </section>
        </div>

        <nav aria-label="Autres pôles" className="grid md:grid-cols-2 gap-6 mt-12">
          <PoleNav pole={previous} title={previous.title} />
          <PoleNav pole={next} title={next.title} next />
        </nav>
      </article>
    </>
  );
}
