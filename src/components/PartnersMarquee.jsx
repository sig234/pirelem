import { useLanguage } from "../i18n.jsx";

const partners = [
  { image: "/images/partners/ABRAJ.jpeg"},
  { image: "/images/partners/AHMA.jpeg"},
  { image: "/images/partners/BKTP.jpeg"},
  { image: "/images/partners/CARTEL.jpeg"},
  { image: "/images/partners/CEGELEC.jpeg"},
  { image: "/images/partners/CTR.jpeg"},
  { image: "/images/partners/EM.jpeg"},
  { image: "/images/partners/JET.jpeg"},
  { image: "/images/partners/PERI.jpeg"},
  { image: "/images/partners/PROMETI.jpeg"},
  { image: "/images/partners/RIAD.jpeg"},
  { image: "/images/partners/RIVALTEC.jpeg"},
  { image: "/images/partners/RS.jpeg"},
  { image: "/images/partners/SOGGA.jpeg"},
  { image: "/images/partners/SOSMAJED.jpeg"},
  { image: "/images/partners/SRM.jpeg"},
  { image: "/images/partners/SRMRABAT.jpeg"},
  { image: "/images/partners/TGCC.jpeg"},
  { image: "/images/partners/TGEM.jpeg"},
  { image: "/images/partners/WATEC.jpeg"},
  { image: "/images/partners/WESTPARK.jpeg"},
];

function PartnerLogos({ copy }) {
  return (
    <div className="partners-marquee__group" role="list" aria-hidden={copy ? "true" : undefined}>
      {partners.map((partner) => (
        <div className="partners-marquee__card" role="listitem" key={`${copy}-${partner.name}`}>
          <img src={partner.image} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export default function PartnersMarquee() {
  const { t } = useLanguage();

  return (
    <section id="partenaires" className="partners-section" aria-labelledby="partners-heading">
      <div className="container mx-auto px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="line-separator mx-auto mb-6" />
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#00A859]">
            {t("home.partnersTag")}
          </p>
          <h2 id="partners-heading" className="mb-4 text-3xl font-black leading-tight text-[#0A2540] md:text-4xl">
            {t("home.partnersTitle")}
          </h2>
          <p className="text-sm leading-relaxed text-gray-500">
            {t("home.partnersDescription")}
          </p>
        </div>

        <div
          className="partners-marquee"
          role="region"
          aria-label={t("home.partnersListLabel")}
          tabIndex={0}
        >
          <div className="partners-marquee__track">
            <PartnerLogos copy={0} />
            <PartnerLogos copy={1} />
          </div>
        </div>
      </div>
    </section>
  );
}
