import Link from "next/link";
import { company, footerLinks, legalLinks } from "@/data/company";

const importantGovtLinks = [
  { label: "NABARD", href: "https://www.nabard.org/" },
  { label: "National Fisheries Dev. Board (NFDB)", href: "https://nfdb.gov.in/" },
  { label: "Dept. of Animal Husbandry & Dairying", href: "https://dahd.nic.in/" },
  { label: "KVIC", href: "https://www.kvic.gov.in/" },
  { label: "ICAR - CIFE", href: "https://www.cife.edu.in/" },
  { label: "ICAR - CIFRI", href: "http://www.cifri.res.in/" },
  { label: "ICAR - CIFA", href: "https://cifa.nic.in/" },
  { label: "MP Dept. of Fisheries", href: "https://fisheries.mp.gov.in/" },
  { label: "Dept. of Agriculture & Farmers Welfare", href: "https://agricoop.nic.in/" },
];

export default function Footer() {
  return (
    <footer className="bg-white text-slate-900 border-t border-slate-200 py-10 sm:py-16">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* GIANT MINIMALIST TYPOGRAPHY HEADER */}
        <div className="mb-12 pb-8 border-b border-slate-200">
          <h2 className="font-sans font-black text-4xl sm:text-6xl lg:text-7xl text-slate-900 uppercase tracking-tight leading-[0.88] mb-4">
            AQUATIC NATURE<br />PRIVATE LIMITED
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-bold text-slate-600">
            <p className="max-w-2xl text-slate-700 leading-relaxed font-medium">
              Sustaining Nature, Empowering Tomorrow — Registered enterprise under Companies Act, 2013 (CIN U32909MP2023PTC065024).
            </p>
            <div className="shrink-0 px-4 py-2 rounded-full bg-slate-100 border border-slate-300 text-slate-900 font-black">
              Base Location: Madhya Pradesh, India
            </div>
          </div>
        </div>

        {/* 4-COLUMN ARCHITECTURAL NAVIGATION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
          
          {/* COL 1: COMPANY PROFILE */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Corporate Meta
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Premier institution delivering high-quality training, insightful research, and expert consultancy in agriculture, fisheries, and rural development.
            </p>
            <div className="pt-2 text-xs font-mono font-bold text-slate-800 space-y-1">
              <div>CIN: {company.cin}</div>
              <div>Inc Date: March 28, 2023</div>
            </div>
          </div>

          {/* COL 2: QUICK NAVIGATION */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Navigation
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs font-bold text-slate-600 hover:text-slate-950 transition-colors block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3: KEY PORTFOLIOS */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Key Portfolios
            </h3>
            <ul className="space-y-2 text-xs font-semibold text-slate-600">
              <li>Sustainable Fisheries & Aquaculture</li>
              <li>Aquarium Manufacturing & Services</li>
              <li>AQUACONS Consultancy Services</li>
              <li>Agriculture Input Supply</li>
              <li>Vocational Training Programs</li>
              <li>Monitoring & Evaluation (M&E)</li>
            </ul>
          </div>

          {/* COL 4: REGISTERED OFFICE */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Registered Office
            </h3>
            <div className="space-y-2 text-xs font-medium text-slate-700">
              <p className="leading-relaxed">
                {company.address.fullAddress}
              </p>
              <div className="pt-2 space-y-1 font-bold text-slate-900">
                <div>Email: {company.email}</div>
                <div>Phone: {company.phone} / {company.mobile}</div>
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT & LEGAL BAR */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-500">
          <div>
            © {new Date().getFullYear()} <span className="text-slate-900 font-black uppercase">AQUATIC Nature Private Limited</span>. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-slate-900 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
