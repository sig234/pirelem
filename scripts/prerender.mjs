// Après "vite build" : un HTML par page (title, meta, H1, contenu) + sitemap
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { poles } from "../src/data/poles.js";
import { cases, getCaseFacts, getCaseSeo } from "../src/data/cases.js";

const SITE = "https://pirelem.com";
const tpl = readFileSync("dist/index.html", "utf8");
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
const link = (href, text) => `<li><a href="${href}">${esc(text)}</a></li>`;
const block = (h, p) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`;
const nav = `<nav><ul>${[
  ["/", "Accueil"],
  ["/about", "Qui sommes-nous"],
  ["/expertises", "Expertises"],
  ["/realisations", "Réalisations"],
  ["/contact", "Contact"],
  ["/devis", "Devis"],
]
  .map((l) => link(...l))
  .join("")}</ul></nav>`;
const poleLinks = `<ul>${poles.map((p) => link("/expertises/" + p.id, p.h1)).join("")}</ul>`;
const caseLinks = `<ul>${cases.map((c) => link("/realisations/" + c.slug, c.title)).join("")}</ul>`;

const caseBody = (c) =>
  `<ul>${getCaseFacts(c).map(([k, v]) => `<li>${esc(k)} : ${esc(v)}</li>`).join("")}</ul>` +
  (c.description
    ? "<h2>Description du projet</h2>" + c.description.split("\n\n").map((p) => `<p>${esc(p)}</p>`).join("")
    : "") +
  `<ul>${poles.filter((p) => c.poles.includes(p.id)).map((p) => link("/expertises/" + p.id, p.h1)).join("")}</ul>`;

const pages = [
  {
    path: "/",
    title: "PIRELEM | Traitement des Eaux & Ingénierie Hydraulique Maroc",
    desc: "PIRELEM à Casablanca : études, travaux et exploitation en traitement des eaux, osmose inverse et stations de pompage au Maroc.",
    h1: "Traitement des eaux et solutions hydrauliques au Maroc",
    body: poleLinks,
  },
  {
    path: "/about",
    title: "Qui sommes-nous | PIRELEM Maroc",
    desc: "PIRELEM à Casablanca : plus de 20 ans d'expertise en ingénierie hydraulique.",
    h1: "Qui sommes-nous",
    body: "<p>PIRELEM, ingénierie hydraulique et traitement des eaux à Casablanca.</p>",
  },
  {
    path: "/expertises",
    title: "Pôles d'Expertise Eau & Hydraulique | PIRELEM Maroc",
    desc: "Six pôles : eaux usées, process, pompage, relevage, osmose inverse et équipements au Maroc.",
    h1: "Pôles d'expertise",
    body: poleLinks,
  },
  {
    path: "/realisations",
    title: "Réalisations : pompage, relevage et osmose inverse au Maroc | PIRELEM",
    desc: "Projets PIRELEM au Maroc : stations des eaux pluviales, traitement des eaux usées, osmose inverse, surpresseurs et stations de pompage.",
    h1: "Nos réalisations",
    body: caseLinks,
  },
  {
    path: "/contact",
    title: "Contact PIRELEM | Casablanca, Maroc",
    desc: "Contactez PIRELEM à Moulay Rachid, Casablanca.",
    h1: "Contact",
    body: "<p>Moulay Rachid, Casablanca. info@pirelem.com</p>",
  },
  {
    path: "/devis",
    title: "Demander un Devis Gratuit | PIRELEM Maroc",
    desc: "Devis gratuit pour vos projets de traitement des eaux au Maroc.",
    h1: "Demander un devis",
    body: "<p>Décrivez votre projet, réponse sous 24h.</p>",
  },
  ...poles.map((p) => ({
    path: "/expertises/" + p.id,
    title: p.seoTitle,
    desc: p.seoDesc,
    h1: p.h1,
    body:
      p.sections.map((s) => block(s.h2, s.text)).join("") +
      p.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join(""),
    ld: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  })),
  ...cases.map((c) => ({
    path: "/realisations/" + c.slug,
    ...getCaseSeo(c),
    h1: c.title,
    body: caseBody(c),
    ld: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Accueil", "/"],
        ["Réalisations", "/realisations"],
        [c.title, "/realisations/" + c.slug],
      ].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })),
    },
  })),
];

for (const p of pages) {
  const url = SITE + p.path;
  const head = `<title>${esc(p.title)}</title>
<meta data-rh="true" name="description" content="${esc(p.desc)}">
<link data-rh="true" rel="canonical" href="${url}">
<meta data-rh="true" property="og:title" content="${esc(p.title)}">
<meta data-rh="true" property="og:description" content="${esc(p.desc)}">
<meta data-rh="true" property="og:url" content="${url}">
${p.ld ? `<script type="application/ld+json">${JSON.stringify(p.ld).replace(/</g, "\\u003c")}</script>` : ""}`;
  const html = tpl
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\s+name="description"[^>]*>/, "")
    .replace("</head>", () => head + "</head>")
    .replace(
      '<div id="root"></div>',
      () => `<div id="root"><h1>${esc(p.h1)}</h1>${p.body}${nav}</div>`,
    );
  const dir = "dist" + (p.path === "/" ? "" : p.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "/index.html", html);
}
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${SITE + p.path}</loc></url>`).join("\n")}\n</urlset>\n`,
);
console.log(pages.length + " pages prérendues");
