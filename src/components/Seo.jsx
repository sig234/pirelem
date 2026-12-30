import { Helmet } from "react-helmet-async";
import { useLanguage } from "../i18n.jsx";

export default function Seo({ titleFr, titleEn, descFr, descEn, path = "/" }) {
  const { language } = useLanguage();
  const isEn = language === "en";
  const title = isEn ? titleEn : titleFr;
  const description = isEn ? descEn : descFr;
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const canonical = `https://pirelem.com${normalizedPath}`;

  return (
    <Helmet>
      <html lang={language} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
    </Helmet>
  );
}