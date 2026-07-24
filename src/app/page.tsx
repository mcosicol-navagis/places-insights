import HeroSection from "@/components/sections/HeroSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import SiteSelectionSection from "@/components/sections/SiteSelectionSection";
import PlaceTypesSection from "@/components/sections/PlaceTypesSection";
import SolutionsSection from "@/components/sections/SolutionsSection";
import ConvictionSection from "@/components/sections/ConvictionSection";
import ContactSection from "@/components/sections/ContactSection";
import ResourcesSection from "@/components/sections/ResourcesSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <SiteSelectionSection />
      <SolutionsSection />
      <PlaceTypesSection />
      <ConvictionSection />
      <ContactSection />
      <ResourcesSection />
      <Footer />
    </>
  );
}
