import HeroSection from "@/components/home/HeroSection";
import GlanceSection from "@/components/home/GlanceSection";
import VisionMissionSection from "@/components/home/VisionMissionSection";
import ServicesSection from "@/components/home/ServicesSection";
import EcosystemPreviewSection from "@/components/home/EcosystemPreviewSection";
import ImpactHighlightsSection from "@/components/home/ImpactHighlightsSection";
import ProjectsPreviewSection from "@/components/home/ProjectsPreviewSection";
import NewsSection from "@/components/home/NewsSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <GlanceSection />
      <VisionMissionSection />
      <ServicesSection />
      <EcosystemPreviewSection />
      <ImpactHighlightsSection />
      <ProjectsPreviewSection />
      <NewsSection />
      <CTASection />
    </>
  );
}
