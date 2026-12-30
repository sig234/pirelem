import { useState } from "react";
import Banner from "../components/Banner.jsx";
import {
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  ChevronDown,
  Loader2,
} from "lucide-react";
import { useLanguage } from "../i18n.jsx";
import Seo from "../components/Seo.jsx";

// 1) Create a free form at https://formspree.io with info@pirelem.com as the recipient.
// 2) Put the form id (the part after /f/) in a .env file: VITE_FORMSPREE_ID=xxxxxxxx
//    and add the same variable in Vercel > Project Settings > Environment Variables.
const FORM_ENDPOINT = "https://formspree.io/f/mkjbbejp";

  //"https://formspree.io/f/" + (import.meta.env.VITE_FORMSPREE_ID || "YOUR_FORM_ID");


const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d207.79792646332507!2d-7.525780015994787!3d33.559434193658376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd66b196892f%3A0xfde471055bab303d!2sPIRELEM!5e0!3m2!1sfr!2sma!4v1798627883729!5m2!1sfr!2sma";
const MAP_LINK = "https://maps.app.goo.gl/ruuaPL6QWto2kszN6";


const domains = [
  { value: "Traitement des eaux usées", key: "expertise.waste.label" },
  { value: "Traitement des eaux de process", key: "expertise.process.label" },
  { value: "Station de pompage eau potable", key: "expertise.pumping.label" },
  { value: "Station de relevage/refoulement", key: "expertise.lifting.label" },
  { value: "Osmose inverse & Dessalement", key: "expertise.desalination.label" },
  { value: "Négoce d'équipements", key: "expertise.equipment.label" },
  { value: "Autre / Non défini", key: "contact.otherDomain" },
];
const empty = {
  nom: "",
  societe: "",
  email: "",
  tel: "",
  domaine: "",
  message: "",
  _gotcha: "", // honeypot: real visitors never fill this
};
const inputCls =
  "w-full h-[60px] rounded-2xl border border-gray-200 bg-white pl-14 pr-4 text-[15px] text-[#0A2540] " +
  "placeholder:text-gray-400 focus:outline-none focus:border-[#00A859] focus:ring-4 focus:ring-[#00A859]/10 transition";
const labelCls =
  "block mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0A2540]";
const iconCls = "absolute left-5 text-gray-400 pointer-events-none";

const infoRows = [
  { Icon: Mail, label: "contact.email", text: "info@pirelem.com / contact@pirelem.com", },
  { Icon: Phone, label: "contact.phone", text: "(+212) 6.21.81.41.65/ + 212 (0) 5 22 70 84 83 ", href: "tel:+212621814165" },
  { Icon: MapPin, label: "contact.address", textKey: "contact.addressValue", href: MAP_LINK, external: true },
  { Icon: Clock, label: "contact.hours", textKey: "contact.hoursValue" },
];

export default function Contact() {
  const { t } = useLanguage();
  const [f, setF] = useState(empty);
  // status: "idle" | "sending" | "success" | "error"
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (f._gotcha) return; // bot
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Nom: f.nom,
          Société: f.societe,
          email: f.email, // Formspree uses this as the reply-to address
          Téléphone: f.tel,
          Domaine: f.domaine || "Non précisé",
          Message: f.message,
          _subject: "Contact site PIRELEM – " + (f.domaine || "Demande"),
        }),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      setStatus("success");
      setF(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
    <Seo
  path="/contact"
  titleFr="Contact PIRELEM | Casablanca, Maroc"
  titleEn="Contact PIRELEM | Casablanca, Morocco"
  descFr="Contactez PIRELEM à Moulay Rachid, Casablanca : téléphone, email, horaires et plan d'accès pour vos projets hydrauliques."
  descEn="Contact PIRELEM in Moulay Rachid, Casablanca: phone, email, hours, and map for your water engineering projects."
/>
      <Banner
        tag={t("contact.tag")}
        title={t("contact.title")}
        strong={t("contact.strong")}
      >
        {t("contact.intro")}
      </Banner>

      <section className="page bg-[#F8FAFC]">
        <div className="container contact-grid">
          <div>
            <span className="inline-flex items-center gap-2 bg-[#00A859]/10 text-[#00A859] text-xs font-bold px-4 py-2 rounded-full mb-5 tracking-widest uppercase border border-[#00A859]/20">
              {t("contact.badge")}
            </span>
            <h2 className="section-title">{t("contact.formTitle")}</h2>
            <p style={{ marginBottom: 24 }}>
              {t("contact.prompt")}
            </p>

            <div className="space-y-6 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              {infoRows.map(({ Icon, label, text, textKey, href, external }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#00A859]/10 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5">
                    <Icon size={18} strokeWidth={1.75} className="text-[#00A859]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">
                      {t(label)}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-[#0A2540] font-semibold hover:text-[#00A859] transition-colors"
                      >
                        {textKey ? t(textKey) : text}
                      </a>
                    ) : (
                      <span className="text-[#0A2540] font-semibold">{textKey ? t(textKey) : text}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={submit}
            className="self-start bg-white rounded-3xl border border-gray-100 shadow-xl shadow-[#0A2540]/5 p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-7"
          >
            {/* honeypot, hidden from people */}
            <input
              type="text"
              name="_gotcha"
              value={f._gotcha}
              onChange={set("_gotcha")}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label htmlFor="nom" className={labelCls}>{t("contact.name")}</label>
              <div className="relative flex items-center">
                <User size={18} className={iconCls} />
                <input id="nom" required value={f.nom} onChange={set("nom")} className={inputCls} />
              </div>
            </div>

            <div>
              <label htmlFor="societe" className={labelCls}>{t("contact.company")}</label>
              <div className="relative flex items-center">
                <Building2 size={18} className={iconCls} />
                <input id="societe" required value={f.societe} onChange={set("societe")} placeholder={t("contact.companyPlaceholder")} className={inputCls} />
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelCls}>{t("contact.businessEmail")}</label>
              <div className="relative flex items-center">
                <Mail size={18} className={iconCls} />
                <input id="email" type="email" required value={f.email} onChange={set("email")} placeholder={t("contact.emailPlaceholder")} className={inputCls} />
              </div>
            </div>

            <div>
              <label htmlFor="tel" className={labelCls}>{t("contact.phoneField")}</label>
              <div className="relative flex items-center">
                <Phone size={18} className={iconCls} />
                <input id="tel" type="tel" value={f.tel} onChange={set("tel")} placeholder={t("contact.phonePlaceholder")} className={inputCls} />
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="domaine" className={labelCls}>{t("contact.domain")}</label>
              <div className="relative flex items-center">
                <select
                  id="domaine"
                  value={f.domaine}
                  onChange={set("domaine")}
                  className={inputCls.replace("pl-14", "pl-6").replace("pr-4", "pr-12") + " appearance-none cursor-pointer"}
                >
                  <option value="">{t("contact.selectDomain")}</option>
                  {domains.map(({ value, key }) => (
                    <option key={value} value={value}>{t(key)}</option>
                  ))}
                </select>
                <ChevronDown size={18} className="absolute right-5 text-[#0A2540] pointer-events-none" />
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="message" className={labelCls}>{t("contact.message")}</label>
              <div className="relative">
                <MessageSquare size={18} className={iconCls + " top-5"} />
                <textarea
                  id="message"
                  required
                  value={f.message}
                  onChange={set("message")}
                  placeholder={t("contact.messagePlaceholder")}
                  className={inputCls.replace("h-[60px]", "h-[170px]").replace("pr-4", "pr-5") + " py-4 resize-none"}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-2xl bg-gradient-to-r from-[#00A859] to-[#20B2AA] text-white font-bold text-lg py-4 shadow-lg shadow-[#00A859]/20 hover:shadow-xl hover:brightness-105 transition-all disabled:opacity-70 disabled:cursor-not-allowed inline-flex items-center justify-center gap-3"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={20} className="animate-spin" /> {t("contact.sending")}
                  </>
                ) : (
                  t("contact.send")
                )}
              </button>
              <p className="text-center text-sm text-gray-400 mt-4">
                {t("contact.response")}
              </p>

              <div role="status" aria-live="polite">
                {status === "success" && (
                  <div className="mt-4 rounded-xl bg-emerald-50 text-emerald-800 font-semibold text-sm px-4 py-3 text-center">
                    {t("contact.success")}
                  </div>
                )}
                {status === "error" && (
                  <div className="mt-4 rounded-xl bg-red-50 text-red-800 font-semibold text-sm px-4 py-3 text-center">
                    {t("contact.error")}{" "}
                    <a href="mailto:info@pirelem.com" className="underline">info@pirelem.com</a>.
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* ---------- Map ---------- */}
      <section className="bg-white">
        <div className="container mx-auto px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="line-separator mb-4" />
              <h2 className="section-title !mb-0">{t("contact.findUs")}</h2>
            </div>
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2540] hover:text-[#00A859] transition-colors"
            >
              <MapPin size={16} className="text-[#00A859]" />
              {t("contact.openMap")}
            </a>
          </div>
          <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-xl shadow-[#0A2540]/5">
            <iframe
              title={t("contact.mapTitle")}
              src={MAP_SRC}
              className="w-full h-[360px] md:h-[460px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

    </>
  );
  
}
