import { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  Gauge,
  CalendarClock,
  MessageSquare,
  ChevronDown,
  ClipboardList,
  FileSearch,
  FileCheck2,
  Loader2,
} from "lucide-react";
import Banner from "../components/Banner.jsx";
import { useLanguage } from "../i18n.jsx";
import Seo from "../components/Seo.jsx";

const FORM_ENDPOINT = "https://formspree.io/f/mkjbbejp";

const domains = [
  { value: "Traitement des eaux usées", key: "expertise.waste.label" },
  { value: "Traitement des eaux de process", key: "expertise.process.label" },
  { value: "Station de pompage eau potable", key: "expertise.pumping.label" },
  { value: "Station de relevage/refoulement", key: "expertise.lifting.label" },
  { value: "Osmose inverse & Dessalement", key: "expertise.desalination.label" },
  { value: "Négoce d'équipements", key: "expertise.equipment.label" },
  { value: "Autre / Non défini", key: "contact.otherDomain" },
];
const projectTypes = [
  "Nouvelle installation",
  "Extension d'une installation",
  "Rénovation / Remise en état",
  "Maintenance / Exploitation",
  "Fourniture d'équipements",
];
const delays = [
  "Urgent (moins d'1 mois)",
  "1 à 3 mois",
  "3 à 6 mois",
  "Plus de 6 mois",
  "À définir",
];

const steps = [
  [ClipboardList, 1],
  [FileSearch, 2],
  [FileCheck2, 3],
];

const empty = {
  nom: "",
  societe: "",
  email: "",
  tel: "",
  domaine: "",
  type: "",
  lieu: "",
  capacite: "",
  delai: "",
  message: "",
};

const inputCls =
  "w-full h-[60px] rounded-2xl border border-gray-200 bg-white pl-14 pr-4 text-[15px] text-[#0A2540] " +
  "placeholder:text-gray-400 focus:outline-none focus:border-[#00A859] focus:ring-4 focus:ring-[#00A859]/10 transition";
const selectCls =
  inputCls.replace("pl-14", "pl-6").replace("pr-4", "pr-12") +
  " appearance-none cursor-pointer";
const labelCls =
  "block mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0A2540]";
const iconCls = "absolute left-5 text-gray-400 pointer-events-none";

function Field({ label, id, icon: Icon, children }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="relative flex items-center">
        {Icon && <Icon size={18} className={iconCls} />}
        {children}
      </div>
    </div>
  );
}

function Select({ id, value, onChange, placeholder, options, required }) {
  return (
    <div className="relative flex items-center">
      <select
        id={id}
        required={required}
        value={value}
        onChange={onChange}
        className={selectCls}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      <ChevronDown
        size={18}
        className="absolute right-5 text-[#0A2540] pointer-events-none"
      />
    </div>
  );
}

export default function Devis() {
  const { t } = useLanguage();
  const [f, setF] = useState(empty);
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Nom: f.nom,
          Société: f.societe,
          email: f.email,
          Téléphone: f.tel,
          Domaine: f.domaine,
          "Type de projet": f.type,
          Localisation: f.lieu,
          "Capacité / débit estimé": f.capacite,
          "Délai souhaité": f.delai,
          Message: f.message,
          _subject: "Demande de devis - " + f.domaine,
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
  path="/devis"
  titleFr="Demander un Devis Gratuit | PIRELEM Maroc"
  titleEn="Request a Free Quote | PIRELEM Morocco"
  descFr="Devis gratuit sous 24h pour vos projets de traitement des eaux, osmose inverse, pompage ou équipements hydrauliques au Maroc."
  descEn="Free quote within 24 hours for water treatment, reverse osmosis, pumping stations, or hydraulic equipment projects in Morocco."
/>
      <Banner
        tag={t("quote.tag")}
        title={t("quote.title")}
        strong={t("quote.strong")}
      >
        {t("quote.intro")}
      </Banner>

      <section className="page bg-[#F8FAFC]">
        <div className="container mx-auto px-8">
          <div className="grid lg:grid-cols-[1fr_1.7fr] gap-12 items-start">
            {/* ---------- Left: steps + contact ---------- */}
            <div>
              <span className="inline-flex items-center gap-2 bg-[#00A859]/10 text-[#00A859] text-xs font-bold px-4 py-2 rounded-full mb-5 tracking-widest uppercase border border-[#00A859]/20">
                {t("quote.how")}
              </span>
              <h2 className="section-title">{t("quote.threeSteps")}</h2>
              <div className="space-y-5 mt-8">
                {steps.map(([Icon, step], k) => (
                  <div
                    key={step}
                    className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
                  >
                    <div className="w-12 h-12 bg-[#00A859]/10 rounded-xl flex-shrink-0 flex items-center justify-center">
                      <Icon
                        size={22}
                        strokeWidth={1.5}
                        className="text-[#00A859]"
                      />
                    </div>
                    <div>
                      <div className="text-[#00A859] text-xs font-bold tracking-widest uppercase mb-1">
                        {t("quote.step")} {k + 1}
                      </div>
                      <h3 className="text-[#0A2540] font-bold mb-1">{t("quote.step" + step + "Title")}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {t("quote.step" + step + "Text")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-[#0A2540] text-white p-8">
                <h3 className="font-bold text-lg mb-2">
                  {t("quote.quickTitle")}
                </h3>
                <p className="text-gray-400 text-sm mb-5">
                  {t("quote.quickText")}
                </p>
                <a
                  href="tel:+212621814165"
                  className="block text-[#00A859] font-bold text-lg mb-1"
                >
                  (+212) 6.21.81.41.65  / + 212 (0) 5 22 70 84 83 
                </a>
                <a
                  href="mailto:info@pirelem.com"
                  className="block text-gray-300 hover:text-[#00A859] transition-colors"
                >
                  info@pirelem.com / contact@pirelem.com
                </a>
                <Link
                  to="/contact"
                  className="inline-block mt-5 text-sm font-semibold text-white/80 hover:text-[#00A859] transition-colors"
                >
                  {t("quote.simpleQuestion")}
                </Link>
              </div>
            </div>

            {/* ---------- Right: form ---------- */}
            <form
              onSubmit={submit}
              className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-[#0A2540]/5 p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-7"
            >
              <Field label={t("quote.name")} id="nom" icon={User}>
                <input
                  id="nom"
                  required
                  value={f.nom}
                  onChange={set("nom")}
                  className={inputCls}
                />
              </Field>
              <Field label={t("quote.company")} id="societe" icon={Building2}>
                <input
                  id="societe"
                  required
                  value={f.societe}
                  onChange={set("societe")}
                  placeholder={t("quote.companyPlaceholder")}
                  className={inputCls}
                />
              </Field>
              <Field label={t("quote.businessEmail")} id="email" icon={Mail}>
                <input
                  id="email"
                  type="email"
                  required
                  value={f.email}
                  onChange={set("email")}
                  placeholder={t("quote.emailPlaceholder")}
                  className={inputCls}
                />
              </Field>
              <Field label={t("quote.phone")} id="tel" icon={Phone}>
                <input
                  id="tel"
                  type="tel"
                  required
                  value={f.tel}
                  onChange={set("tel")}
                  placeholder="+212 XXXXXXXXX"
                  className={inputCls}
                />
              </Field>

              <div className="md:col-span-2">
                <label htmlFor="domaine" className={labelCls}>
                {t("quote.domain")}
                </label>
                <Select
                  id="domaine"
                  required
                  value={f.domaine}
                  onChange={set("domaine")}
                  placeholder={t("quote.selectDomain")}
                  options={domains.map(({ value, key }) => ({ value, label: t(key) }))}
                />
              </div>

              {/* <div>
                <label htmlFor="type" className={labelCls}>
                  Type de projet
                </label>
                <Select
                  id="type"
                  value={f.type}
                  onChange={set("type")}
                  placeholder="Sélectionnez un type..."
                  options={projectTypes}
                />
              </div>
              <div>
                <label htmlFor="delai" className={labelCls}>
                  Délai souhaité
                </label>
                <Select
                  id="delai"
                  value={f.delai}
                  onChange={set("delai")}
                  placeholder="Sélectionnez un délai..."
                  options={delays}
                />
              </div> */}

              <Field label={t("quote.location")} id="lieu" icon={MapPin}>
                <input
                  id="lieu"
                  value={f.lieu}
                  onChange={set("lieu")}
                  placeholder={t("quote.locationPlaceholder")}
                  className={inputCls}
                />
              </Field>
              {/* <Field label="Capacité / débit estimé" id="capacite" icon={Gauge}>
                <input
                  id="capacite"
                  value={f.capacite}
                  onChange={set("capacite")}
                  placeholder="Ex : 500 m³/jour"
                  className={inputCls}
                />
              </Field> */}

              <div className="md:col-span-2">
                <label htmlFor="message" className={labelCls}>
                  {t("quote.message")}
                </label>
                <div className="relative">
                  <MessageSquare size={18} className={iconCls + " top-5"} />
                  <textarea
                    id="message"
                    required
                    value={f.message}
                    onChange={set("message")}
                    placeholder={t("quote.messagePlaceholder")}
                    className={
                      inputCls
                        .replace("h-[60px]", "h-[170px]")
                        .replace("pr-4", "pr-5") + " py-4 resize-none"
                    }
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
                    t("quote.submit")
                  )}
                </button>
                <p className="text-center text-sm text-gray-400 mt-4">
                  {t("quote.response")}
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
        </div>
      </section>
    </>
  );
}
