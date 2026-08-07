import HeroSection from "@/components/home/HeroSection";
import ImpactHighlightsSection from "@/components/home/ImpactHighlightsSection";
import VisionMissionSection from "@/components/home/VisionMissionSection";
import ServicesSection from "@/components/home/ServicesSection";
import CoverageMapSection from "@/components/home/CoverageMapSection";
import FishTrainingSection from "@/components/home/FishTrainingSection";
import ProjectsPreviewSection from "@/components/home/ProjectsPreviewSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main className="bg-white min-h-screen text-slate-900">
      <HeroSection />
      <ImpactHighlightsSection />
      <VisionMissionSection />
      <ServicesSection />
      <CoverageMapSection />
      <FishTrainingSection />
      <ProjectsPreviewSection />
      <CTASection />
    </main>
  );
}
