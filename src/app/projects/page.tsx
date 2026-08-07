import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import ProjectsList from "@/components/ProjectsList";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects & Key Achievements | AQUATIC Nature Private Limited",
  description: "Explore AQUATIC Nature's completed and ongoing projects in agriculture, fisheries, SRLM training, MGNREGA oversight, climate change impact, and sanitation monitoring.",
};

export default function ProjectsPage() {
  return (
    <main className="bg-white text-slate-900 min-h-screen">
      <PageHero
        title="Key Achievements & Major Programs"
        subtitle="Empirical ground-level results, field evaluations, capacity building, and collaborative interventions across 49 districts."
        breadcrumb="Projects & Impact"
      />

      {/* Intro Stats */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-2xl md:text-3xl font-extrabold text-sky-800">1,900+</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Direct Beneficiaries</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-2xl md:text-3xl font-extrabold text-emerald-800">500</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Fish Culturists Trained</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-2xl md:text-3xl font-extrabold text-amber-800">500+</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Kisan Seminar Farmers</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-2xl md:text-3xl font-extrabold text-purple-800">8</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">MGNREGA MP Districts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ProjectsList />
        </div>
      </section>

      <CTASection
        title="Need Technical Advisory or Impact Assessment?"
        subtitle="Partner with AQUATIC Nature Pvt. Ltd. for detailed project reports, baseline surveys, and ground-level monitoring."
        primaryLabel="Inquire Today"
        primaryHref="/contact"
        secondaryLabel="View Ecosystem"
        secondaryHref="/ecosystem"
      />
    </main>
  );
}
