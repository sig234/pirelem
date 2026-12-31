import { Link } from "react-router-dom";

export default function PageHeader({ crumb, crumbTo, title, children }) {
  return (
    <header className="bg-[#0A2540] border-b-[3px] border-[#00A859] py-14">
      <div className="container mx-auto px-8">
        <nav aria-label="Fil d'Ariane" className="text-sm text-gray-300 mb-5">
          <Link to="/" className="hover:text-white">Accueil</Link> /{" "}
          <Link to={crumbTo} className="hover:text-white">{crumb}</Link>
        </nav>
        <h1 className="text-3xl md:text-5xl font-black text-white leading-tight max-w-4xl">{title}</h1>
        {children && <p className="mt-5 max-w-2xl text-gray-300">{children}</p>}
      </div>
    </header>
  );
}
