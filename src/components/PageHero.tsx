import Link from "next/link";
import { Icon } from "./Icon";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb: string;
}

export default function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  return (
    <section className="bg-white py-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Breadcrumb */}
        <nav className="flex items-center justify-center gap-2 text-xs text-sky-800 font-semibold mb-4">
          <Link href="/" className="hover:underline">Home</Link>
          <Icon name="arrowRight" size={12} />
          <span className="text-slate-600 font-bold">{breadcrumb}</span>
        </nav>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3 tracking-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
