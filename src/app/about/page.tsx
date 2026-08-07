import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import { Icon } from "@/components/Icon";
import { company } from "@/data/company";
import { teamUnits } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us | AQUATIC Nature Private Limited",
  description: "Learn about AQUATIC Nature Private Limited — CIN U32909MP2023PTC065024. Premier institution for training, research, and consultancy in agriculture and rural development.",
};

export default function AboutPage() {
  return (
    <main className="bg-white text-slate-900 min-h-screen">
      <PageHero
        title="About AQUATIC Nature Pvt. Ltd."
        subtitle="A Journey of Accomplishments & Growth (Since 2023) — Premier Institution for Agriculture, Aquaculture & Rural Development."
        breadcrumb="About Us"
      />

      {/* Company Legal Identity & Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold mb-4">
                <Icon name="certificate" size={14} />
                Official Corporate Registration
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                Empowering Rural Enterprises & Agricultural Ecosystems
              </h2>
              <p className="text-slate-700 leading-relaxed mb-6">{company.about}</p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-500 font-bold uppercase mb-1">CIN Identifier</div>
                  <div className="text-sm font-bold text-sky-800 font-mono">{company.cin}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-500 font-bold uppercase mb-1">Incorporation Date</div>
                  <div className="text-sm font-bold text-emerald-800">{company.registrationDate}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-500 font-bold uppercase mb-1">Governing Framework</div>
                  <div className="text-sm font-bold text-slate-800">{company.registrationAct}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-500 font-bold uppercase mb-1">State & Base</div>
                  <div className="text-sm font-bold text-slate-800">{company.location}</div>
                </div>
              </div>
            </div>

            {/* Philosophy & Highlights Box */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 text-sky-800 flex items-center justify-center font-bold">
                  <Icon name="star" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Our Team Philosophy</h3>
                  <p className="text-xs text-sky-800 font-semibold">Driven by Sustainable Grassroots Growth</p>
                </div>
              </div>

              <blockquote className="text-slate-700 italic leading-relaxed text-sm md:text-base mb-6 border-l-4 border-sky-700 pl-4">
                "{company.philosophy}"
              </blockquote>

              <div className="pt-6 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Pan-India Presence:</span>
                  <span className="text-emerald-800">5 States & 49 Districts</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Direct Beneficiaries Reached:</span>
                  <span className="text-sky-800">1,900+ Farmers & Youth</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Aquaculture Impact:</span>
                  <span className="text-sky-900">500 Trained Fish Culturists</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Vision & Strategic Mission
            </h2>
            <p className="text-slate-600 text-base">
              Guiding our institutional objectives, technical capacity building, and policy advocacy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-sky-700 text-white rounded-2xl p-8 border border-sky-800">
              <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/20 text-white flex items-center justify-center mb-6">
                <Icon name="eye" size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-sky-50 leading-relaxed text-sm">{company.vision}</p>
            </div>

            <div className="bg-emerald-700 text-white rounded-2xl p-8 border border-emerald-800">
              <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/20 text-white flex items-center justify-center mb-6">
                <Icon name="flag" size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-emerald-50 leading-relaxed text-sm">{company.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Functional Units */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Our Organizational & Functional Team Units
            </h2>
            <p className="text-slate-600 text-base">
              A committed multidisciplinary team specializing in agriculture, fisheries, climate change, M&E, and digital literacy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamUnits.map((unit) => (
              <div key={unit.role} className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-sky-600 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 text-sky-800 flex items-center justify-center mb-4 font-bold">
                  <Icon name={unit.icon} size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{unit.role}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{unit.responsibility}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Partner with AQUATIC Nature?"
        subtitle="Connect with our regional office in Bhopal for consultancy, project monitoring, or training inquiries."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/ecosystem"
      />
    </main>
  );
}
