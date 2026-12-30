import { useLanguage } from "../i18n.jsx";

const partners = [
  { image: "/images/partners/ABRAJ.jpeg", alt: "ABRAJ INFRA"},
  { image: "/images/partners/AHMA.jpeg", alt: "AHMA"},
  { image: "/images/partners/BKTP.jpeg", alt: "BKTP"},
  { image: "/images/partners/CARTEL.jpeg", alt: "CART EL GROUP"},
  { image: "/images/partners/CEGELEC.jpeg", alt: "CEGELEC"},
  { image: "/images/partners/CTR.jpeg", alt: "CONSTRUCTION ET TRAVAUX ROUTIERS"},
  { image: "/images/partners/EM.jpeg", alt: "EM ENERGIE"},
  { image: "/images/partners/JET.jpeg", alt: "JET CONTRACTORS"},
  { image: "/images/partners/PERI.jpeg", alt: "PERI"},
  { image: "/images/partners/PROMETI.jpeg", alt: "PROMETI"},
  { image: "/images/partners/RIAD.jpeg", alt: "RIAD TRAVAUX DIVERS DE CONSTRUCTION"},
  { image: "/images/partners/RIVALTEC.jpeg", alt: "RIVALTEC"},
  { image: "/images/partners/RS.jpeg", alt: "RS BUILDING CONTRACTORS"},
  { image: "/images/partners/SOGEA.jpeg", alt: "SOGEA MAROC"},
  { image: "/images/partners/SOSMAJED.jpeg", alt: "SOSMAJED"},
  { image: "/images/partners/SRM.jpeg", alt: "SRM CASA-STAT"},
  { image: "/images/partners/SRMRABAT.jpeg", alt: "SRM RABAT"},
  { image: "/images/partners/TGCC.jpeg", alt: "TGCC"},
  { image: "/images/partners/TGEM.jpeg", alt: "TGEM"},
  { image: "/images/partners/WATEC.jpeg", alt: "WATEC WATER TECHNOLOGIES"},
  { image: "/images/partners/WESTPARK.jpeg", alt: "WEST PARK OFFICES & STORES"},
];

function PartnerLogos({ copy }) {
  return (
    <div className="partners-marquee__group" role="list" aria-hidden={copy ? "true" : undefined}>
      {partners.map((partner) => (
        <div className="partners-marquee__card" role="listitem" key={`${copy}-${partner.alt}`}>
          <img src={partner.image} loading="lazy" alt={partner.alt} />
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
