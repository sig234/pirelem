import { Link } from "react-router-dom";

export default function CardGrid({ items }) {
  return (
    <div className="container mx-auto px-8 py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((i) => (
        <Link key={i.to} to={i.to} className="group block border border-gray-200 hover:border-[#00A859]">
          <img src={i.image} alt={i.title} loading="lazy" className="w-full h-52 object-cover" />
          <div className="p-6">
            <h2 className="text-lg font-bold text-[#0A2540] mb-2 group-hover:text-[#00A859]">{i.title}</h2>
            <p className="text-sm leading-relaxed">{i.text}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
